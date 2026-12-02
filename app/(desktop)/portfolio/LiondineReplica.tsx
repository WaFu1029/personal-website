import { Geist } from "next/font/google";

// The real app's body face, so the replica reads as the thing itself. Scoped to
// this component, so it only loads on the routes that render it.
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

const TAGS: Record<string, string> = {
  H: "var(--ld-halal)",
  V: "var(--ld-vegan)",
  VG: "var(--ld-vegetarian)",
  GF: "var(--ld-gf)",
};

const DIET_COLOURS: [string, string][] = [
  ["Halal", "var(--ld-halal)"],
  ["Vegan", "var(--ld-vegan)"],
  ["Vegetarian", "var(--ld-vegetarian)"],
  ["Gluten Free", "var(--ld-gf)"],
];

type Dish = {
  name: string;
  halls: string;
  tags?: string[];
  /** Picked cards are ringed, show a dot instead of +, and list their servings. */
  servings?: [string, string][];
  more?: number;
};

type Pick = { name: string; halls: string; tags: string[] };
type Alert = { name: string; next: string; more?: number };

type Screen = {
  id: string;
  theme: "light" | "dark";
  /** The dish list, or the "Your alerts" page. */
  kind: "dishes" | "alerts";
  hall: string;
  hallActive?: boolean;
  /** Which diet filters are switched on. */
  on?: string[];
  dishes?: Dish[];
  /** Closed tray: a count and the names. Open: the list, over a dimmed page. */
  tray?: { count: number; names?: string; picks?: Pick[] };
  email?: string;
  alerts?: Alert[];
};

const SCREENS: Screen[] = [
  {
    id: "light",
    theme: "light",
    kind: "dishes",
    hall: "All dining halls",
    on: ["Vegan", "Gluten Free"],
    dishes: [
      {
        name: "White Rice",
        halls: "Ferris Booth Commons, Hewitt +1",
        tags: ["V", "VG", "GF"],
        servings: [
          ["Tue, Dec 1", "Lunch 11am–4:59pm"],
          ["Wed, Dec 2", "Lunch 11am–4:59pm"],
        ],
        more: 4,
      },
      { name: "Vegetable Medley", halls: "Ferris Booth Commons, John Jay Dining Hall", tags: ["V", "VG", "GF"] },
      { name: "Lemon Herb Tofu", halls: "Ferris Booth Commons", tags: ["H", "V", "VG", "GF"] },
      {
        name: "Marinara",
        halls: "John Jay Dining Hall",
        tags: ["H", "V", "VG", "GF"],
        servings: [
          ["Tue, Dec 1", "Lunch 11am–4:59pm"],
          ["Tue, Dec 1", "Dinner 5–9pm"],
          ["Wed, Dec 2", "Lunch 11am–4:59pm"],
          ["Wed, Dec 2", "Dinner 5–9pm"],
        ],
        more: 2,
      },
      { name: "Broccoli", halls: "Faculty House 2nd Floor, Ferris Booth Commons +2", tags: ["V", "VG", "GF"] },
      { name: "Mediterranean Yellow Rice", halls: "Ferris Booth Commons", tags: ["H", "V", "VG", "GF"] },
      { name: "Just Egg", halls: "Ferris Booth Commons", tags: ["V", "VG"] },
      { name: "Tofu Scramble", halls: "John Jay Dining Hall", tags: ["V", "VG", "GF"] },
    ],
    tray: { count: 2, names: "White Rice, Marinara" },
  },
  {
    id: "dark-tray",
    theme: "dark",
    kind: "dishes",
    hall: "JJ's Place",
    hallActive: true,
    on: ["Vegetarian"],
    dishes: [
      { name: "Beyond Burger", halls: "JJ's Place", tags: ["H", "V", "VG"] },
      { name: "Very Berry Pancakes", halls: "JJ's Place", tags: ["H", "V", "VG"] },
      { name: "Beyond Meat Taco", halls: "JJ's Place", tags: ["H", "V", "VG"] },
      { name: "Curried Chickpeas over Rice", halls: "JJ's Place", tags: ["H", "V", "VG", "GF"] },
      { name: "Samosas", halls: "JJ's Place", tags: ["H", "V", "VG"] },
      {
        name: "Vegan Chik Fill a",
        halls: "JJ's Place",
        tags: ["H", "V", "VG"],
        servings: [
          ["Wed, Dec 2", "Lunch 12–4:59pm"],
          ["Wed, Dec 2", "Dinner 5–11:59pm"],
        ],
      },
    ],
    tray: {
      count: 5,
      picks: [
        { name: "Vegan Chik Fill a", halls: "JJ's Place", tags: ["H", "V", "VG"] },
        { name: "Thai Spaghetti with Vegan Meatballs", halls: "JJ's Place", tags: ["H", "V", "VG"] },
        { name: "Curried Chickpeas over Rice", halls: "JJ's Place", tags: ["H", "V", "VG", "GF"] },
        { name: "Beyond Meat Taco", halls: "JJ's Place", tags: ["H", "V", "VG"] },
        { name: "Samosas", halls: "JJ's Place", tags: ["H", "V", "VG"] },
      ],
    },
  },
  {
    id: "dark-hall",
    theme: "dark",
    kind: "dishes",
    hall: "John Jay Dining Hall",
    hallActive: true,
    dishes: [
      { name: "Pancakes", halls: "JJ's Place, John Jay Dining Hall", tags: ["VG"] },
      { name: "Egg White Scramble", halls: "Ferris Booth Commons, John Jay Dining Hall", tags: ["H", "VG", "GF"] },
      { name: "Scrambled Eggs", halls: "Ferris Booth Commons, John Jay Dining Hall" },
      { name: "Pasta", halls: "Ferris Booth Commons, John Jay Dining Hall" },
      { name: "Vegan Sausage", halls: "Ferris Booth Commons, John Jay Dining Hall", tags: ["H", "V", "VG"] },
      { name: "Vegetable Medley", halls: "Ferris Booth Commons, John Jay Dining Hall", tags: ["V", "VG", "GF"] },
      { name: "Green Beans", halls: "Ferris Booth Commons, John Jay Dining Hall", tags: ["V", "VG"] },
      { name: "Chicken Sausage", halls: "Ferris Booth Commons, John Jay Dining Hall" },
      { name: "Bao Buns", halls: "John Jay Dining Hall" },
      { name: "Garlic Rolls", halls: "John Jay Dining Hall", tags: ["VG"] },
    ],
  },
  {
    id: "alerts",
    theme: "light",
    kind: "alerts",
    hall: "All dining halls",
    email: "wf2313@columbia.edu",
    alerts: [
      { name: "Chicken Wings", next: "Next: Chili Chicken Wings at The Fac Shack, Tue, Dec 1, Lunch (11:00am–4:59pm)", more: 10 },
      { name: "Boneless Wings", next: "Next: Boneless Wings at JJ's Place, Tue, Dec 1, Lunch (12:00pm–4:59pm)", more: 5 },
      { name: "Sushi Bowls", next: "Next: Sushi Bowls at Ferris Booth Commons, Fri, Dec 4, Lunch (11:00am–4:59pm)" },
      { name: "Toasted half Cuban sandwich & cup of soup", next: "Next: Toasted half Cuban sandwich & cup of soup at Chef Don's Pizza Pi featuring Blue Java, Tue, Dec 1, Lunch (11:00am–4:59pm)", more: 7 },
      { name: "Chicken Alfredo", next: "Next: Chicken Fettuccini Alfredo Bowl at JJ's Place, Wed, Dec 2, Lunch (12:00pm–4:59pm)" },
    ],
  },
];

const Chevron = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
  </svg>
);

const Tags = ({ tags }: { tags: string[] }) => (
  <span className="liondine-tags">
    {tags.map((tag) => (
      <span key={tag} className="liondine-tag" style={{ ["--d" as string]: TAGS[tag] }}>
        {tag}
      </span>
    ))}
  </span>
);

const Filters = ({ screen }: { screen: Screen }) => (
  <>
    <div className="liondine-search">
      {screen.kind === "alerts" ? "Search your dishes" : "Search dishes, e.g. tomato bisque"}
    </div>
    <div className="liondine-row">
      <span className="liondine-hall" data-active={screen.hallActive}>
        {screen.hall}
        <Chevron />
      </span>
      <span className="liondine-when">
        <span>Coming up</span>
        <span>Past</span>
      </span>
    </div>
    <div className="liondine-diets">
      {DIET_COLOURS.map(([label, colour]) => (
        <span
          key={label}
          className="liondine-diet"
          data-on={screen.on?.includes(label) ?? false}
          style={{ ["--d" as string]: colour }}
        >
          {label}
        </span>
      ))}
    </div>
  </>
);

function ScreenBody({ screen }: { screen: Screen }) {
  if (screen.kind === "alerts") {
    return (
      <>
        <div className="liondine-card">
          <div className="liondine-top">
            <span className="liondine-back">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M10 4L6 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to dishes
            </span>
            <span className="liondine-icons">
              <span className="liondine-icon">?</span>
              <span className="liondine-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </div>
          <p className="liondine-plain-title">Your alerts</p>
          <p className="liondine-sub">
            Emails go to <span style={{ textDecoration: "underline" }}>{screen.email}</span>.
          </p>
        </div>

        <div className="liondine-panel">
          <Filters screen={screen} />
          <div className="liondine-alert-list">
            {screen.alerts?.map((alert) => (
              <div key={alert.name} className="liondine-alert">
                <div className="liondine-alert-top">
                  <span>
                    <b>{alert.name}</b>
                    <small>{alert.next}</small>
                    {alert.more && (
                      <small>
                        +{alert.more} more <Chevron />
                      </small>
                    )}
                  </span>
                  <span className="liondine-remove">Remove</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="liondine-card">
        <div className="liondine-top">
          <span className="liondine-title">Liondine Alerts</span>
          <span className="liondine-icons">
            <span className="liondine-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7" strokeLinecap="round" />
                <circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="liondine-icon">
              {screen.theme === "dark" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="liondine-icon">W</span>
          </span>
        </div>
        <p className="liondine-sub">
          Track your favorite dishes, and you&rsquo;ll get an email when they&rsquo;re served.
        </p>
      </div>

      <div className="liondine-panel">
        <Filters screen={screen} />
        <div className="liondine-section">
          <h3>Coming up</h3>
          <div className="liondine-grid">
            {screen.dishes?.map((dish) => (
              <div key={dish.name} className="liondine-dish" data-picked={!!dish.servings}>
                <span className="liondine-dish-body">
                  <b>{dish.name}</b>
                  <small>{dish.halls}</small>
                  {dish.tags && <Tags tags={dish.tags} />}
                  {dish.servings && (
                    <span className="liondine-servings">
                      {dish.servings.map(([day, meal]) => (
                        <span key={`${day}${meal}`}>
                          <i>{day}</i>
                          <em>{meal}</em>
                        </span>
                      ))}
                      {dish.more && <span className="liondine-more">+{dish.more} more</span>}
                    </span>
                  )}
                </span>
                <span className="liondine-plus" data-picked={!!dish.servings}>
                  {dish.servings ? <span className="liondine-dot" /> : "+"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function LiondineScreen({ screen }: { screen: Screen }) {
  const open = !!screen.tray?.picks;

  return (
    <div className={`liondine ${geist.variable}`} data-theme={screen.theme} aria-hidden>
      <div
        className="liondine-inner"
        style={{ fontFamily: "var(--font-geist), system-ui, sans-serif" }}
      >
        <ScreenBody screen={screen} />
      </div>

      {open && <span className="liondine-dim" />}

      {screen.tray && (
        <div className="liondine-tray">
          {screen.tray.picks && (
            <div className="liondine-tray-list">
              {screen.tray.picks.map((pick) => (
                <div key={pick.name} className="liondine-tray-item">
                  <span>
                    <b>{pick.name}</b>
                    <small>
                      {pick.halls} <Tags tags={pick.tags} />
                    </small>
                  </span>
                  <span className="liondine-x">
                    <Cross />
                  </span>
                </div>
              ))}
            </div>
          )}
          <div className="liondine-tray-foot">
            <span className="liondine-tray-label">
              <b>{screen.tray.count}</b> picked
              {screen.tray.names && <span className="liondine-tray-names">: {screen.tray.names}</span>}
              <span className="liondine-tray-caret" data-open={open}>
                <Chevron />
              </span>
            </span>
            <span className="liondine-cta">Get alerts</span>
          </div>
        </div>
      )}
    </div>
  );
}

/** Just the light dish list — what the grid tile shows. */
export default function LiondineReplica() {
  return <LiondineScreen screen={SCREENS[0]} />;
}

/** Every screen, two to a row. */
export function LiondineStack({ note }: { note?: React.ReactNode }) {
  return (
    <div className="liondine-stack">
      {SCREENS.map((screen, i) => (
        <div key={screen.id} className="flex flex-col">
          <LiondineScreen screen={screen} />
          {/* The write-up sits once, under the opening screen. */}
          {i === 0 && note}
        </div>
      ))}
    </div>
  );
}
