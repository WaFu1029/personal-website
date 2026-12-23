import type { Metadata } from "next";
import Link from "next/link";

import InlineText from "../../InlineText";
import ReadingWritingHeading from "../../ReadingWritingHeading";
import SectionNav from "../../SectionNav";
import { formatMonth } from "@/lib/date";
import { getWriting } from "@/lib/writing";

export const metadata: Metadata = {
  title: "writing — Warren Fu",
  description: "Writing by Warren Fu",
};

export default function Writing() {
  const entries = getWriting();

  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <SectionNav current="reading" />

      <div className="font-[family-name:var(--font-jakarta)] lowercase text-white">
        <ReadingWritingHeading current="writing" />

        <ul className="mt-10 flex flex-col gap-6 sm:mt-14 sm:gap-8">
          {entries.map((entry) => (
            <li key={entry.slug} className="max-w-[46ch]">
              <Link href={`/writing/${entry.slug}`} className="block">
                <h2
                  className="font-semibold leading-tight sm:text-3xl"
                  style={{ fontSize: 'clamp(18px, 5vw, 30px)', letterSpacing: '-0.05em' }}
                >
                  <InlineText text={entry.title} />
                </h2>
                <p
                  className="mt-1 text-[11px] font-normal text-white/65 sm:text-base"
                  style={{ letterSpacing: '-0.05em' }}
                >
                  {formatMonth(entry.date)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
