import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { credit, formatAuthors, getReadingItem, getReadingList, sourceName } from "@/lib/reading";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getReadingList().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getReadingItem(slug);
  if (!item) return {};

  const byline = formatAuthors(item.authors);
  return {
    title: `${item.title} — Warren Fu`,
    description: byline
      ? `Warren Fu's notes on ${item.title}, by ${byline}`
      : `Warren Fu's notes on ${item.title}`,
  };
}

export default async function ReadingItemPage({ params }: Params) {
  const { slug } = await params;
  const item = getReadingItem(slug);
  if (!item) notFound();

  const byline = [credit(item), item.date ?? item.shelf]
    .filter(Boolean)
    .join(" // ");

  // Page labels only earn their place once there is more than one page to tell
  // apart — a web article's "p. 1" on every note is just noise.
  const showPages =
    new Set(item.annotations.map((a) => a.page).filter(Boolean)).size > 1;

  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <Link
        href="/reading"
        className="absolute top-6 right-6 sm:top-10 sm:right-10 font-[family-name:var(--font-jakarta)] lowercase text-white text-xs sm:text-xl"
        style={{ letterSpacing: '-0.07em' }}
      >
        back
      </Link>

      <div className="font-[family-name:var(--font-jakarta)] text-white">
        <h1
          className="max-w-[26ch] font-bold leading-none lowercase"
          style={{ fontSize: 'clamp(28px, 7vw, 64px)', letterSpacing: '-0.04em' }}
        >
          {item.title}
        </h1>

        <p
          className="mt-4 text-[11px] font-normal lowercase text-white/65 sm:text-base"
          style={{ letterSpacing: '-0.05em' }}
        >
          {byline}
          {byline && item.url && " // "}
          {item.url && (
            <a href={item.url} target="_blank" rel="noreferrer" className="underline">
              read the original
            </a>
          )}
        </p>

        <ol className="mt-10 flex max-w-[60ch] flex-col gap-8 sm:mt-14 sm:gap-10">
          {item.annotations.map((annotation, i) => (
            <li key={i}>
              {/* Their words, kept verbatim — a quotation shouldn't be restyled
                  into the site's lowercase voice. The rule sits at the same
                  opacity as the text it marks, not Zotero's highlighter
                  colour. */}
              {annotation.text && (
                <blockquote
                  className="border-l-2 border-white/75 pl-3 text-xs font-normal leading-relaxed text-white/75 sm:pl-4 sm:text-lg"
                  style={{ letterSpacing: '-0.03em' }}
                >
                  {annotation.text}
                </blockquote>
              )}

              {/* His, in the site's own voice. */}
              {annotation.comment && (
                <p
                  className={`text-xs font-normal lowercase leading-snug sm:text-xl ${
                    annotation.text ? "mt-3 sm:mt-4" : ""
                  }`}
                  style={{ letterSpacing: '-0.07em' }}
                >
                  {annotation.comment}
                </p>
              )}

              {showPages && annotation.page && (
                <p
                  className="mt-2 text-[10px] font-normal lowercase text-white/40 sm:text-xs"
                  style={{ letterSpacing: '-0.05em' }}
                >
                  p. {annotation.page}
                </p>
              )}
            </li>
          ))}
        </ol>

        {item.url && (
          <p className="mt-12 text-[11px] font-normal lowercase text-white/65 sm:mt-16 sm:text-base" style={{ letterSpacing: '-0.05em' }}>
            full piece at{" "}
            <a href={item.url} target="_blank" rel="noreferrer" className="underline">
              {sourceName(item.url)}
            </a>
          </p>
        )}
      </div>
    </main>
  );
}
