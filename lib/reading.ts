import readingData from "@/data/reading.json";

export type Annotation = {
  kind: "highlight" | "note" | "other";
  text: string | null;
  comment: string | null;
  color: string | null;
  page: string | null;
  sortIndex: string;
};

export type ReadingItem = {
  slug: string;
  title: string;
  itemType: string;
  authors: string[];
  url: string | null;
  /** Subcollection it was filed under, e.g. "November 26". */
  shelf: string | null;
  date: string | null;
  publication: string | null;
  tags: string[];
  annotationCount: number;
  annotations: Annotation[];
};

// Shape is guaranteed by scripts/export-zotero.mjs, which writes this file.
const { items, generatedAt } = readingData as {
  generatedAt: string;
  items: ReadingItem[];
};

export const lastExported = generatedAt;

export function getReadingList(): ReadingItem[] {
  return items;
}

export function getReadingItem(slug: string): ReadingItem | undefined {
  return items.find((item) => item.slug === slug);
}

/** "Paul Graham", "Kung and Abrams", "Khozam et al." — or null when unknown. */
export function formatAuthors(authors: string[]): string | null {
  if (authors.length === 0) return null;
  if (authors.length === 1) return authors[0];
  if (authors.length === 2) return `${authors[0]} and ${authors[1]}`;
  return `${authors[0]} et al.`;
}

/** The host, as a reader would recognise it: "nytimes.com", not "www.nytimes.com". */
export function sourceName(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/**
 * Who to credit: the most specific identifier available, and only that one.
 * A named author beats the publication, which beats the bare domain — knowing
 * it's Dave Patterson makes "laude institute" redundant.
 */
export function credit(item: ReadingItem): string | null {
  return (
    formatAuthors(item.authors) ??
    item.publication ??
    sourceName(item.url)?.replace(/\.[a-z.]+$/, "") ??
    null
  );
}
