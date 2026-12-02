import type { Metadata } from "next";

import SectionNav from "../../SectionNav";
import { formatMonth } from "@/lib/date";
import { getStories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "funny stories — Warren Fu",
  description: "Funny stories by Warren Fu",
};

export default function FunnyStories() {
  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <SectionNav current="funny-stories" />

      <div className="font-[family-name:var(--font-jakarta)] lowercase text-white">
        <h1 className="font-bold leading-none" style={{ fontSize: 'clamp(36px, 9.5vw, 90px)', letterSpacing: '-0.04em' }}>
          funny stories
        </h1>

        <p className="mt-6 max-w-[34ch] text-xs font-normal leading-snug sm:max-w-[48ch] sm:text-xl" style={{ letterSpacing: '-0.07em' }}>
          these are stories from my life that i think show traits significant to my character.
        </p>

        {/* Three equal columns. Narrow screens can't carry a paragraph at a
            third of 375px, so the columns only exist from sm up — below that
            each story stacks and the shared headers would label nothing. */}
        <div className="mt-10 hidden w-full grid-cols-3 gap-x-4 sm:mt-14 sm:grid sm:gap-x-6">
          {["when", "what", "why"].map((header) => (
            <span
              key={header}
              className="font-semibold leading-tight sm:text-3xl"
              style={{ fontSize: 'clamp(18px, 5vw, 30px)', letterSpacing: '-0.05em' }}
            >
              {header}
            </span>
          ))}
        </div>

        <div className="mt-6 flex w-full flex-col gap-10 sm:mt-6 sm:gap-14">
          {getStories().map((story) => (
            <article
              key={story.slug}
              className="grid w-full grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-3 sm:gap-x-6"
            >
              <p
                className="font-semibold leading-tight sm:font-normal sm:text-xl"
                style={{ fontSize: 'clamp(18px, 5vw, 20px)', letterSpacing: '-0.05em' }}
              >
                {formatMonth(story.date)}
              </p>
              {/* normal-case so his own capitalisation survives the page's
                  lowercase voice. */}
              <p
                className="text-xs font-normal normal-case leading-snug sm:text-xl"
                style={{ letterSpacing: '-0.07em' }}
              >
                {story.what}
              </p>
              {story.why && (
                <p
                  className="text-xs font-normal normal-case leading-snug sm:text-xl"
                  style={{ letterSpacing: '-0.07em' }}
                >
                  {story.why}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
