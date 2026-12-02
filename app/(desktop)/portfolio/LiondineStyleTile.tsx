/**
 * The style tile for the Liondine Alerts entry — the specimen board that sits
 * beside the written rationale.
 *
 * Built from the Figma file (node 1:74) rather than exported as an image, so
 * the type is real text in the app's own face. Four quadrants: the type and the
 * "Get alerts" pill in both themes above, the accent ramp and a picked dish card
 * below.
 *
 * Where the canvas had the CSI tile's pressure readouts in that last quadrant,
 * this shows what the app's own selected state actually looks like — a picked
 * dish card, in both themes. It is the replica's markup and the real
 * `.liondine-dish` rules, not a redraw: the ring, the filled dot instead of the
 * `+`, and the servings list all come from the app's own CSS, so the tile can
 * never drift from the thing it documents.
 */

const SPECIMEN = "I really like ordering food";

/** The accent ramp, top to bottom. */
const ACCENTS = ["#f4001e", "#ff3500", "#00ac50", "#0081e7", "#713cd0"];

/** Diet tag colours, as the replica keys them. */
const TAGS: Record<string, string> = {
  V: "var(--ld-vegan)",
  VG: "var(--ld-vegetarian)",
  GF: "var(--ld-gf)",
};

/** The card is the replica's own White Rice pick, servings and all. */
const DISH = {
  name: "White Rice",
  halls: "Ferris Booth Commons, Hewitt +1",
  tags: ["V", "VG", "GF"],
  servings: [
    ["Tue, Dec 1", "Lunch 11am–4:59pm"],
    ["Wed, Dec 2", "Lunch 11am–4:59pm"],
  ],
  more: 4,
};

function Specimens() {
  return (
    <>
      <p className="liondine-tile-specimen liondine-tile-specimen-regular">
        {SPECIMEN}
      </p>
      <p className="liondine-tile-specimen liondine-tile-specimen-bold">
        {SPECIMEN}
      </p>
    </>
  );
}

function Panel() {
  return (
    <div className="liondine-tile-panel">
      <span className="liondine-tile-pill">Get alerts</span>
    </div>
  );
}

/** A picked dish card, in the theme it is given. */
function PickedDish({ theme }: { theme: "light" | "dark" }) {
  return (
    <div
      className="liondine liondine-tile-card"
      data-theme={theme}
      data-bare="true"
    >
      <div className="liondine-dish" data-picked="true">
        <span className="liondine-dish-body">
          <b>{DISH.name}</b>
          <small>{DISH.halls}</small>
          <span className="liondine-tags">
            {DISH.tags.map((tag) => (
              <span
                key={tag}
                className="liondine-tag"
                style={{ ["--d" as string]: TAGS[tag] }}
              >
                {tag}
              </span>
            ))}
          </span>
          <span className="liondine-servings">
            {DISH.servings.map(([day, meal]) => (
              <span key={`${day}${meal}`}>
                <i>{day}</i>
                <em>{meal}</em>
              </span>
            ))}
            <span className="liondine-more">+{DISH.more} more</span>
          </span>
        </span>
        <span className="liondine-plus" data-picked="true">
          <span className="liondine-dot" />
        </span>
      </div>
    </div>
  );
}

export default function LiondineStyleTile() {
  return (
    // Not a screen, so it doesn't take over the display on a click — see
    // ScreenZoom.
    <div className="liondine-tile" data-no-zoom>
      <div className="liondine-tile-inner">
        <div className="liondine-tile-quadrant liondine-tile-light">
          <Specimens />
          <Panel />
        </div>

        <div className="liondine-tile-quadrant liondine-tile-dark">
          <Specimens />
          <Panel />
        </div>

        <div className="liondine-tile-swatches">
          {ACCENTS.map((accent) => (
            <div key={accent} style={{ background: accent }} />
          ))}
        </div>

        <div className="liondine-tile-cards">
          <div className="liondine-tile-slot" style={{ background: "#171717" }}>
            <PickedDish theme="dark" />
          </div>
          <div className="liondine-tile-slot" style={{ background: "#fdfdfd" }}>
            <PickedDish theme="light" />
          </div>
        </div>
      </div>
    </div>
  );
}
