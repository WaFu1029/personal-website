import { getContributions, GITHUB_LOGIN, type Level } from "@/lib/github";

/** White at four weights on the site blue, instead of GitHub's green. Level 0
 *  is a faint well so empty days still read as a grid. */
const FILL: Record<Level, string> = {
  0: "rgba(255,255,255,0.16)",
  1: "rgba(255,255,255,0.4)",
  2: "rgba(255,255,255,0.6)",
  3: "rgba(255,255,255,0.8)",
  4: "rgba(255,255,255,1)",
};

const MONTHS = [
  "jan", "feb", "mar", "apr", "may", "jun",
  "jul", "aug", "sep", "oct", "nov", "dec",
];

export default async function GithubActivity() {
  const data = await getContributions();

  // No token, or GitHub didn't answer — leave the column empty rather than
  // showing a broken frame.
  if (!data) return null;

  // A month label over the first column that starts a new month, so the labels
  // land where the month actually begins.
  const labels = data.weeks.map((week, i) => {
    const first = week[0];
    if (!first) return null;
    const month = new Date(first.date).getUTCMonth();
    const prev = data.weeks[i - 1]?.[0];
    const prevMonth = prev ? new Date(prev.date).getUTCMonth() : -1;
    return month === prevMonth ? null : MONTHS[month];
  });

  return (
    <div
      className="font-[family-name:var(--font-jakarta)] lowercase text-white"
      style={{ letterSpacing: '-0.07em' }}
    >
      <p className="text-xs font-normal leading-snug sm:text-xl">
        {data.total} contributions in the last year
      </p>

      {/* The grid sets its own column width and lets the squares size off it,
          so the whole year fits the column at any width instead of scrolling. */}
      <div className="mt-3 sm:mt-4">
        {/* minmax(0, …) matters: a plain 1fr takes an automatic min of the
            widest cell's content, so the month labels would set a floor under
            every one of the 53 columns and blow the grid past the page. */}
        <div
          className="grid min-w-0 gap-[2px] sm:gap-[3px]"
          style={{
            gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))`,
          }}
        >
          {labels.map((label, i) => (
            <span
              key={`label-${i}`}
              className="whitespace-nowrap text-[6px] text-white/55 sm:text-[9px]"
              style={{ gridRow: 1, gridColumn: i + 1 }}
            >
              {label}
            </span>
          ))}

          {data.weeks.map((week, weekIndex) =>
            week.map((day) => (
              <span
                key={day.date}
                title={`${day.count} on ${day.date}`}
                className="aspect-square w-full rounded-[1px]"
                style={{
                  background: FILL[day.level],
                  gridColumn: weekIndex + 1,
                  // Row 1 is the month labels, and getUTCDay gives 0 for
                  // Sunday, which is the row GitHub puts it on.
                  gridRow: new Date(day.date).getUTCDay() + 2,
                }}
              />
            )),
          )}
        </div>
      </div>

      <p className="mt-3 text-xs font-normal leading-snug sm:mt-4 sm:text-xl">
        <a
          href={`https://github.com/${GITHUB_LOGIN}`}
          target="_blank"
          rel="noreferrer"
        >
          github.com/{GITHUB_LOGIN}
        </a>
      </p>
    </div>
  );
}
