import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatMonth } from "@/lib/date";
import { getWriting, getWritingEntry } from "@/lib/writing";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getWriting().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWritingEntry(slug);
  if (!entry) return {};

  return {
    title: `${entry.title} — Warren Fu`,
    description: `${entry.title}, written by Warren Fu`,
  };
}

export default async function WritingEntryPage({ params }: Params) {
  const { slug } = await params;
  const entry = getWritingEntry(slug);
  if (!entry) notFound();

  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <Link
        href="/writing"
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
          {entry.title}
        </h1>

        <p
          className="mt-4 text-[11px] font-normal lowercase text-white/65 sm:text-base"
          style={{ letterSpacing: '-0.05em' }}
        >
          {formatMonth(entry.date)}
        </p>

        {/* One line per line, as written — and normal-case so his own
            capitalisation survives. */}
        <div
          className="mt-10 flex max-w-[46ch] flex-col gap-1 text-xs font-normal leading-snug sm:mt-14 sm:gap-2 sm:text-xl"
          style={{ letterSpacing: '-0.07em' }}
        >
          {entry.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </main>
  );
}
