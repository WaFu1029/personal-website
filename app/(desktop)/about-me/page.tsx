import type { Metadata } from "next";

import AsciiCube from "../../AsciiCube";
import PapercutButton from "../../PapercutButton";
import SectionNav from "../../SectionNav";

export const metadata: Metadata = {
  title: "about me — Warren Fu",
  description: "About Warren Fu",
};

/**
 * The biography, which used to be the home page.
 *
 * The four blocks and the Möbius strip moved here whole when the projects took
 * over the landing page. The page's own title does the work the first block's
 * "about me" heading used to, so that one heading is gone and its lines sit
 * directly under the title; school, work and the drink keep theirs.
 */
const sections = [
  {
    title: "school",
    lines: [
      ["i'm a freshman at", "columbia university", "in new york city,"],
      ["majoring in math."],
    ],
  },
  {
    title: "work",
    lines: [["pareto fellow", "sperm racing", "mskcc", "live, by po-shen loh"]],
  },
  {
    title: "favorite drink",
    lines: [["diet coke"]],
  },
];

/** The opening block, which the page title already names. */
const likes = [
  ["i like building", "math", "biology", "design"],
  [
    "jjk",
    "aot",
    <PapercutButton key="lp" />,
    "heaven pierce her",
    "hades I and II",
    "and dancing.",
  ],
];

export default function AboutMe() {
  return (
    // Tighter on the left than the other pages and lower from the top: the
    // text owns the left edge, and the drop gives the column air it would
    // otherwise only have below it. The right keeps its 40px so nothing runs
    // into the nav sitting up there.
    //
    // No `allow-scroll`: this page is short enough to sit in the window, and
    // the column below is sized to stay that way however short the window is.
    <main className="relative min-h-screen flex-1 p-6 sm:pt-16 sm:pr-10 sm:pb-10 sm:pl-6 flex flex-col items-stretch gap-8 md:flex-row md:justify-between">
      <SectionNav current="about-me" />

      <div className="about-col font-[family-name:var(--font-jakarta)] lowercase text-white md:shrink-0">
        <h1 className="about-mark font-bold leading-none" style={{ letterSpacing: '-0.04em' }}>
          about me
        </h1>

        <div
          className="about-stack mt-6 flex flex-col gap-8"
          style={{ letterSpacing: '-0.1em' }}
        >
          <div className="about-lines flex flex-col gap-1 text-xs font-normal sm:text-xl" style={{ letterSpacing: '-0.07em' }}>
            {likes.map((line, i) => (
              <div key={i} className="flex flex-wrap gap-x-6">
                {line.map((item, j) => (
                  <span key={j}>{item}</span>
                ))}
              </div>
            ))}
          </div>

          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="about-heading text-lg font-semibold sm:text-3xl">
                {section.title}
              </h2>
              <div
                className="about-lines mt-2 flex flex-col gap-1 text-xs font-normal sm:mt-3 sm:text-xl"
                style={{ letterSpacing: '-0.07em' }}
              >
                {section.lines.map((line, i) => (
                  <div key={i} className="flex flex-wrap gap-x-6">
                    {line.map((item, j) => (
                      <span key={j}>{item}</span>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <AsciiCube />
    </main>
  );
}
