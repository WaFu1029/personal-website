// Exports annotated items from the local Zotero library into data/reading.json.
//
// Run it yourself when you want the site to pick up new highlights:
//   node scripts/export-zotero.mjs
//
// Only the "Reading List" collection and its subcollections are exported —
// everything else in the library (coursework, drafts, anything you haven't
// filed there) stays off the site. Items tagged `private` are skipped too.
//
// Zotero keeps zotero.sqlite locked while it is running, so this copies the
// database (plus its -wal, which holds the most recent edits) somewhere
// temporary and reads the copy. Nothing is written back to Zotero.

import { DatabaseSync } from "node:sqlite";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ZOTERO_DIR = join(homedir(), "Zotero");
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "reading.json");
const COLLECTION = "Reading List";
const PRIVATE_TAG = "private";

// Scraped titles drag the site and byline along with them ("… - by Elad Gil -
// Elad Blog"). Trailing segments matching any of these get trimmed off.
const PUBLICATION_SUFFIXES = [
  "The New York Times",
  "Elad Blog",
];

// Authorship that isn't anywhere in the Zotero record and can't be derived from
// the title either — filled in by hand. Keyed by slug.
const AUTHOR_OVERRIDES = {
  "how-to-do-great-work": ["Paul Graham"],
};

const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Splits a scraped title on " - " / " | " and drops the trailing chrome:
 * a "by So-and-so" byline, the publication, the host, or a known site name.
 * Returns the trimmed title plus any author the byline gave up.
 */
function cleanTitle(rawTitle, { publication, url }) {
  const segments = rawTitle.split(/\s+[-–—|]\s+/);
  if (segments.length === 1) return { title: rawTitle.trim(), author: null };

  const host = (() => {
    try {
      return url ? new URL(url).hostname.replace(/^www\./, "") : null;
    } catch {
      return null;
    }
  })();

  const chrome = [publication, host, ...PUBLICATION_SUFFIXES]
    .filter(Boolean)
    .map(normalize);

  let author = null;
  // Walk back from the end; stop at the first segment that is real title text.
  while (segments.length > 1) {
    const last = segments[segments.length - 1].trim();
    const byline = /^by\s+(.+)$/i.exec(last);

    if (byline) {
      author = byline[1].trim();
    } else if (
      !chrome.some((c) => c === normalize(last) || c.includes(normalize(last))) &&
      !/\b(blog|substack|newsletter)$/i.test(last)
    ) {
      break;
    }
    segments.pop();
  }

  return { title: segments.join(" - ").trim() || rawTitle.trim(), author };
}

const HIGHLIGHT = 1;
const NOTE = 2;

function openLibrary() {
  const source = join(ZOTERO_DIR, "zotero.sqlite");
  if (!existsSync(source)) {
    throw new Error(`No Zotero library at ${source}`);
  }

  // Copy the db and its write-ahead log so we see annotations made this session.
  const scratch = mkdtempSync(join(tmpdir(), "zotero-export-"));
  const copy = join(scratch, "zotero.sqlite");
  copyFileSync(source, copy);
  for (const suffix of ["-wal", "-shm"]) {
    if (existsSync(source + suffix)) copyFileSync(source + suffix, copy + suffix);
  }

  return new DatabaseSync(copy, { readOnly: true });
}

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/['’"“”]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

// Zotero stores each field in itemData -> itemDataValues, keyed by field name.
const FIELD_SQL = `
  SELECT f.fieldName AS name, v.value AS value
  FROM itemData d
  JOIN itemDataValues v ON d.valueID = v.valueID
  JOIN fields f ON d.fieldID = f.fieldID
  WHERE d.itemID = ?
`;

const CREATOR_SQL = `
  SELECT c.firstName AS firstName, c.lastName AS lastName
  FROM itemCreators ic
  JOIN creators c ON ic.creatorID = c.creatorID
  WHERE ic.itemID = ?
  ORDER BY ic.orderIndex
`;

const TAG_SQL = `
  SELECT t.name AS name
  FROM itemTags it
  JOIN tags t ON it.tagID = t.tagID
  WHERE it.itemID = ?
`;

// Annotations hang off attachments. An attachment usually hangs off a
// bibliographic item, but a PDF dropped straight into Zotero has no parent and
// carries its own title — so group by "parent item, else the attachment itself".
const ANNOTATION_SQL = `
  SELECT a.type AS type, a.text AS text, a.comment AS comment,
         a.color AS color, a.pageLabel AS pageLabel, a.sortIndex AS sortIndex
  FROM itemAnnotations a
  JOIN itemAttachments att ON a.parentItemID = att.itemID
  WHERE COALESCE(att.parentItemID, att.itemID) = ?
  ORDER BY a.sortIndex
`;

// Walk down from the named collection so subcollections ("November 26" and
// friends) come along, then keep only annotated items filed somewhere in there.
const ANNOTATED_ITEMS_SQL = `
  WITH RECURSIVE tree(id) AS (
    SELECT collectionID FROM collections WHERE collectionName = ?
    UNION ALL
    SELECT c.collectionID FROM collections c JOIN tree t ON c.parentCollectionID = t.id
  )
  SELECT DISTINCT COALESCE(att.parentItemID, att.itemID) AS itemID,
                  it.typeName AS itemType
  FROM itemAnnotations a
  JOIN itemAttachments att ON a.parentItemID = att.itemID
  JOIN items p ON COALESCE(att.parentItemID, att.itemID) = p.itemID
  JOIN itemTypes it ON p.itemTypeID = it.itemTypeID
  JOIN collectionItems ci ON ci.itemID = p.itemID
  WHERE ci.collectionID IN (SELECT id FROM tree)
`;

// Which subcollection an item sits in — "november 26" reads as when it was read,
// which is better than nothing for the pieces carrying no publication date.
const SHELF_SQL = `
  WITH RECURSIVE tree(id) AS (
    SELECT collectionID FROM collections WHERE collectionName = ?
    UNION ALL
    SELECT c.collectionID FROM collections c JOIN tree t ON c.parentCollectionID = t.id
  )
  SELECT c.collectionName AS name
  FROM collectionItems ci
  JOIN collections c ON ci.collectionID = c.collectionID
  WHERE ci.itemID = ? AND ci.collectionID IN (SELECT id FROM tree)
    AND c.collectionName != ?
  LIMIT 1
`;

const COLLECTION_EXISTS_SQL = `SELECT 1 FROM collections WHERE collectionName = ? LIMIT 1`;

// Zotero dates look like "2017-12-01 2017-12-01" or "2023-09-00 09/2023";
// the leading SQL-ish part is the one worth keeping, and a 00 day/month is
// Zotero's way of saying "unknown", so trim back to what was actually known.
function cleanDate(raw) {
  if (!raw) return null;
  const [stamp] = raw.split(" ");
  const match = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(stamp);
  if (!match) return raw.trim() || null;
  const [, year, month, day] = match;
  if (month && month !== "00" && day && day !== "00") return `${year}-${month}-${day}`;
  if (month && month !== "00") return `${year}-${month}`;
  return year;
}

function formatCreators(rows) {
  return rows
    .map(({ firstName, lastName }) => [firstName, lastName].filter(Boolean).join(" ").trim())
    .filter(Boolean);
}

const db = openLibrary();

if (!db.prepare(COLLECTION_EXISTS_SQL).get(COLLECTION)) {
  db.close();
  throw new Error(
    `No collection named "${COLLECTION}" in your Zotero library. ` +
      `Create it (or change COLLECTION at the top of this script) and re-run.`,
  );
}

const items = [];
const skipped = [];
const missingMetadata = [];
const slugsSeen = new Map();

for (const { itemID, itemType } of db.prepare(ANNOTATED_ITEMS_SQL).all(COLLECTION)) {
  const fields = Object.fromEntries(
    db.prepare(FIELD_SQL).all(itemID).map(({ name, value }) => [name, value]),
  );
  const tags = db.prepare(TAG_SQL).all(itemID).map(({ name }) => name);
  const rawTitle = fields.title?.trim();

  if (!rawTitle) {
    skipped.push({ itemID, reason: "no title" });
    continue;
  }
  if (tags.some((tag) => tag.toLowerCase() === PRIVATE_TAG)) {
    skipped.push({ itemID, title: rawTitle, reason: `tagged ${PRIVATE_TAG}` });
    continue;
  }

  const publication = fields.publicationTitle?.trim() || fields.websiteTitle?.trim() || null;
  const { title, author: titleAuthor } = cleanTitle(rawTitle, {
    publication,
    url: fields.url?.trim() || null,
  });

  const annotations = db
    .prepare(ANNOTATION_SQL)
    .all(itemID)
    .map(({ type, text, comment, color, pageLabel, sortIndex }) => ({
      kind: type === HIGHLIGHT ? "highlight" : type === NOTE ? "note" : "other",
      text: text?.trim() || null,
      comment: comment?.trim() || null,
      color: color || null,
      page: pageLabel?.trim() || null,
      sortIndex,
    }))
    // A highlight with neither text nor a thought on it has nothing to show.
    .filter((a) => a.text || a.comment);

  if (annotations.length === 0) {
    skipped.push({ itemID, title, reason: "no readable annotations" });
    continue;
  }

  // Two items could reasonably share a title; keep the URLs distinct.
  let slug = slugify(title);
  const collisions = slugsSeen.get(slug) ?? 0;
  slugsSeen.set(slug, collisions + 1);
  if (collisions > 0) slug = `${slug}-${collisions + 1}`;

  // Zotero's own creators first, then the byline the title gave up, then the
  // hand-written override — whichever we actually have.
  const credited = formatCreators(db.prepare(CREATOR_SQL).all(itemID));
  const authors =
    credited.length > 0
      ? credited
      : (AUTHOR_OVERRIDES[slug] ?? (titleAuthor ? [titleAuthor] : []));

  const url = fields.url?.trim() || null;
  if (!url || authors.length === 0) {
    missingMetadata.push({
      title,
      missing: [!url && "url", authors.length === 0 && "author"].filter(Boolean),
    });
  }

  items.push({
    slug,
    title,
    itemType,
    authors,
    url,
    shelf: db.prepare(SHELF_SQL).get(COLLECTION, itemID, COLLECTION)?.name ?? null,
    date: cleanDate(fields.date),
    publication,
    tags: tags.filter((tag) => tag.toLowerCase() !== PRIVATE_TAG),
    annotationCount: annotations.length,
    annotations,
  });
}

db.close();

// Most-annotated first; it is a decent proxy for what was worth reading.
items.sort((a, b) => b.annotationCount - a.annotationCount || a.title.localeCompare(b.title));

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(
  OUT,
  `${JSON.stringify({ generatedAt: new Date().toISOString(), items }, null, 2)}\n`,
);

const total = items.reduce((n, item) => n + item.annotationCount, 0);
console.log(
  `Wrote ${items.length} items / ${total} annotations from "${COLLECTION}" to data/reading.json`,
);

if (missingMetadata.length > 0) {
  console.log("\nThin metadata (fill these in Zotero and re-run):");
  for (const { title, missing } of missingMetadata) {
    console.log(`  - ${title} — no ${missing.join(", no ")}`);
  }
}
if (skipped.length > 0) {
  console.log("\nSkipped:");
  for (const { title, itemID, reason } of skipped) {
    console.log(`  - ${title ?? `item ${itemID}`} (${reason})`);
  }
}
