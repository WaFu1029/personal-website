/** GitHub's contribution calendar is GraphQL-only — there is no REST endpoint
 *  for it — so this needs a token. A read-only classic PAT with no scopes is
 *  enough for a public profile. Set GITHUB_TOKEN in .env.local and in the
 *  Vercel project. Without it everything here returns null and the grid is
 *  simply left out, rather than breaking the page. */

export const GITHUB_LOGIN = "WaFu1029";

/** GitHub's five buckets, least to most active. */
export type Level = 0 | 1 | 2 | 3 | 4;

export type Day = {
  /** ISO date, e.g. "2026-03-14". */
  date: string;
  count: number;
  level: Level;
};

export type Contributions = {
  total: number;
  /** Columns, oldest first; each holds that week's days, Sunday first. A
   *  partial first or last week is padded by GitHub itself. */
  weeks: Day[][];
};

const LEVELS: Record<string, Level> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

type ApiDay = {
  date: string;
  contributionCount: number;
  contributionLevel: string;
};

type ApiResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: { contributionDays: ApiDay[] }[];
        };
      };
    };
  };
  errors?: { message: string }[];
};

/** The last year of contributions, or null if the token is missing or GitHub
 *  doesn't answer. Cached for a day: the graph only changes once a day anyway,
 *  and this way a build or a visitor doesn't hit the API every time. */
export async function getContributions(
  login: string = GITHUB_LOGIN,
): Promise<Contributions | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  let res: Response;
  try {
    res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
      next: { revalidate: 86400 },
      // Without a deadline a stalled connection stalls the render with it:
      // fetch has no default timeout, so the page would wait on GitHub for as
      // long as the socket stays open. Five seconds, then do without the grid.
      signal: AbortSignal.timeout(5000),
    });
  } catch (err) {
    console.error("[github] contribution fetch failed", err);
    return null;
  }

  if (!res.ok) {
    console.error(`[github] contributions returned ${res.status}`);
    return null;
  }

  const json = (await res.json()) as ApiResponse;
  if (json.errors?.length) {
    console.error("[github] graphql errors", json.errors.map((e) => e.message));
    return null;
  }

  const calendar =
    json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) return null;

  return {
    total: calendar.totalContributions,
    weeks: calendar.weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVELS[day.contributionLevel] ?? 0,
      })),
    ),
  };
}
