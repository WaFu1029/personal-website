const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/**
 * "2026-12-01" and "2026-09" both render as month plus two-digit year —
 * "december 26", "september 26" — matching how the reading list labels things.
 * Full dates stay in the data so entries still sort by day.
 */
export function formatMonth(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${String(year).slice(-2)}`;
}
