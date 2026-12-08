import Link from "next/link";

// The three top-level sections. The landing page is the portfolio itself, so
// it is not one of them; a section page shows the other two — still in this
// order — and then "back" to the landing page.
const SECTIONS = [
  { key: "funny-stories", href: "/funny-stories", label: "funny stories" },
  { key: "reading", href: "/reading", label: "reading & writing" },
  { key: "about-me", href: "/about-me", label: "about me" },
] as const;

export type SectionKey = (typeof SECTIONS)[number]["key"];

export default function SectionNav({ current }: { current?: SectionKey }) {
  const others = SECTIONS.filter((section) => section.key !== current);

  return (
    // Hidden below sm: the sections these point at are desktop-only, so on a
    // phone there is nothing to link to (see app/DesktopOnly.tsx).
    <nav
      className="z-10 hidden self-end gap-x-4 sm:absolute sm:top-10 sm:right-10 sm:flex sm:gap-x-6 font-[family-name:var(--font-jakarta)] lowercase text-white text-xs sm:text-xl"
      style={{ letterSpacing: '-0.07em' }}
    >
      {others.map((section) => (
        <Link key={section.key} href={section.href}>
          {section.label}
        </Link>
      ))}
      {current && <Link href="/">back</Link>}
    </nav>
  );
}
