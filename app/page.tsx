import AsciiCube from "./AsciiCube";
import PapercutButton from "./PapercutButton";
import SectionNav from "./SectionNav";
import Socials from "./Socials";

const sections = [
  {
    title: "about me",
    lines: [
      [
        "i like building",
        "math",
        "biology",
        "design",
      ],
      [
        "jjk",
        "aot",
        <PapercutButton key="lp" />,
        "heaven pierce her",
        "hades I and II",
        "and dancing.",
      ],
    ],
  },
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

export default function Home() {
  return (
    <main className="relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col items-stretch gap-8 md:flex-row md:justify-between">
      <SectionNav />
      <div className="home-col font-[family-name:var(--font-jakarta)] lowercase text-white md:shrink-0">
        <h1 className="home-mark font-display leading-none tracking-wide" style={{ letterSpacing: '0.03em' }}>
            傅<span className="ml-[0.3em]">健宸</span>
        </h1>
        <div className="home-namerow mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1" style={{ marginLeft: '0.2em' }}>
          <p className="home-name font-bold tracking-tight" style={{ letterSpacing: '-0.06em' }}>
            warren fu.
          </p>
          <Socials />
        </div>

        <div className="home-stack mt-10 flex flex-col gap-8" style={{ letterSpacing: '-0.1em', marginLeft: '0.5em' }}>
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="home-heading text-lg font-semibold sm:text-3xl">{section.title}</h2>
              <div className="home-lines mt-2 flex flex-col gap-1 text-xs font-normal sm:mt-3 sm:text-xl" style={{ letterSpacing: '-0.07em' }}>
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
