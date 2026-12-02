export type WritingEntry = {
  slug: string;
  title: string;
  /** ISO date, so sorting stays honest regardless of how it's displayed. */
  date: string;
  /** One string per line — poems break where the poet broke them. */
  lines: string[];
};

// Newest first.
const entries: WritingEntry[] = [
  {
    slug: "apple-seed",
    title: "apple seed",
    date: "2026-12-01",
    lines: [
      "death barely escaped",
      "palms swallowing sharp blue glass",
      "i am born again",
    ],
  },
];

export function getWriting(): WritingEntry[] {
  return [...entries].sort((a, b) => b.date.localeCompare(a.date));
}

export function getWritingEntry(slug: string): WritingEntry | undefined {
  return entries.find((entry) => entry.slug === slug);
}


