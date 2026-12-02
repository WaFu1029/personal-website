import Link from "next/link";

// The title is the toggle: the half you're on is solid white, the other is
// dimmed until you hover it. The tagline underneath fades in step — both
// sentences always show, so the shape of the section stays legible either way.
const TABS = [
  {
    key: "reading",
    href: "/reading",
    label: "reading",
    tagline: "things i've read.",
  },
  {
    key: "writing",
    href: "/writing",
    label: "writing",
    tagline: "things i've written.",
  },
] as const;

export type ToggleKey = (typeof TABS)[number]["key"];

export default function ReadingWritingHeading({ current }: { current: ToggleKey }) {
  return (
    <>
      <h1
        className="font-bold leading-none"
        style={{ fontSize: 'clamp(36px, 9.5vw, 90px)', letterSpacing: '-0.04em' }}
      >
        {TABS.map((tab, i) => {
          const selected = tab.key === current;

          return (
            <span key={tab.key}>
              {i > 0 && <span className="text-white"> &amp; </span>}
              <Link
                href={tab.href}
                aria-current={selected ? "page" : undefined}
                className={
                  selected
                    ? "text-white"
                    : "text-white/35 transition-colors hover:text-white"
                }
              >
                {tab.label}
              </Link>
            </span>
          );
        })}
      </h1>

      <p
        className="mt-6 max-w-[34ch] text-xs font-normal leading-snug sm:max-w-[48ch] sm:text-xl"
        style={{ letterSpacing: '-0.07em' }}
      >
        {TABS.map((tab, i) => (
          <span
            key={tab.key}
            className={`transition-colors ${
              tab.key === current ? "text-white" : "text-white/35"
            }`}
          >
            {i > 0 && " "}
            {tab.tagline}
          </span>
        ))}
      </p>
    </>
  );
}
