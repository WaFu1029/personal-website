import type { Metadata } from "next";
import Link from "next/link";

import ReadingWritingHeading from "../../ReadingWritingHeading";
import SectionNav from "../../SectionNav";
import { credit, getReadingList } from "@/lib/reading";

export const metadata: Metadata = {
  title: "reading — Warren Fu",
  description: "What Warren Fu has been reading, and what he thought about it",
};

export default function Reading() {
  const items = getReadingList();

  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <SectionNav current="reading" />

      <div className="font-[family-name:var(--font-jakarta)] lowercase text-white">
        <ReadingWritingHeading current="reading" />

        <ul className="mt-10 flex flex-col gap-6 sm:mt-14 sm:gap-8">
          {items.map((item) => {
            // who // how many notes // the month it was read, which is the
            // Zotero subcollection it's filed under.
            const byline = [
              credit(item),
              `${item.annotationCount} ${item.annotationCount === 1 ? "note" : "notes"}`,
              item.shelf,
            ]
              .filter(Boolean)
              .join(" // ");

            return (
              <li key={item.slug} className="max-w-[46ch]">
                <Link href={`/reading/${item.slug}`} className="block">
                  <h2
                    className="font-semibold leading-tight sm:text-3xl"
                    style={{ fontSize: 'clamp(18px, 5vw, 30px)', letterSpacing: '-0.05em' }}
                  >
                    {item.title}
                  </h2>
                  <p
                    className="mt-1 text-[11px] font-normal text-white/65 sm:text-base"
                    style={{ letterSpacing: '-0.05em' }}
                  >
                    {byline}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
