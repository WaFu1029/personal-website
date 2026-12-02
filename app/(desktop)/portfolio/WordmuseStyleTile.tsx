import { EB_Garamond, Rubik } from "next/font/google";

const rubik = Rubik({ variable: "--font-rubik", subsets: ["latin"] });
// style: italic matters — the wordmark's W is a real italic at 500, and without
// the face the browser synthesizes an oblique instead.
const garamond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

/**
 * The style tile for the Wordmuse entry — the specimen board that sits beside
 * the written rationale.
 *
 * Built from the Figma file (node 2:30) rather than exported as an image. Four
 * quadrants: the type and the editor's status control in both themes above, the
 * brand blue with its two accents, and the wordmark in both themes below.
 *
 * Where the canvas still carried the Liondine tile's "Get alerts" pill, this
 * shows the editor's own In Progress dropdown instead — the real
 * `.wms-ed-status` markup and rules, so the blue dot, the weight of the label
 * and the caret all come from the app. The canvas also drew the wordmark as a
 * flattened vector; here it is live text in EB Garamond at the brand blue, which
 * is how the app sets it.
 */

const SPECIMEN = "I really like writing essays";

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Caret() {
  return (
    <svg {...svg} className="wms-i wms-i-caret" strokeWidth={2}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Specimens() {
  return (
    <>
      <p className="wordmuse-tile-specimen wordmuse-tile-specimen-regular">
        {SPECIMEN}
      </p>
      <p className="wordmuse-tile-specimen wordmuse-tile-specimen-semibold">
        {SPECIMEN}
      </p>
    </>
  );
}

/** The editor's status control, in the theme it is given. */
function Status({ theme }: { theme: "light" | "dark" }) {
  return (
    <div className="wordmuse-tile-panel">
      <span
        className={`wms wordmuse-tile-status ${rubik.variable}`}
        data-theme={theme}
        data-bare="true"
      >
        <span className="wms-ed-status">
          <span className="wms-ed-dot" />
          <b>In Progress</b>
          <Caret />
        </span>
      </span>
    </div>
  );
}

function Wordmark({ theme }: { theme: "light" | "dark" }) {
  return (
    <div
      className="wordmuse-tile-mark"
      style={{ background: theme === "dark" ? "#171717" : "#fcfcfb" }}
    >
      <span className="wordmuse-tile-mark-text">Wordmuse</span>
    </div>
  );
}

export default function WordmuseStyleTile() {
  return (
    // Not a screen, so it doesn't take over the display on a click — see
    // ScreenZoom.
    <div
      className={`wordmuse-tile ${rubik.variable} ${garamond.variable}`}
      data-no-zoom
    >
      <div className="wordmuse-tile-inner">
        <div className="wordmuse-tile-quadrant wordmuse-tile-light">
          <Specimens />
          <Status theme="light" />
        </div>

        <div className="wordmuse-tile-quadrant wordmuse-tile-dark">
          <Specimens />
          <Status theme="dark" />
        </div>

        <div className="wordmuse-tile-brand">
          <div className="wordmuse-tile-brand-field">
            {/* Positions are relative to the field, so the canvas's 217.07 and
                308.04 come in by its own 38.41 inset. */}
            <span
              className="wordmuse-tile-accent"
              style={{
                background: "#ff0028",
                left: "calc(178.66 * var(--tu))",
                width: "calc(90.97 * var(--tu))",
              }}
            />
            <span
              className="wordmuse-tile-accent"
              style={{
                background: "#00d88c",
                left: "calc(269.63 * var(--tu))",
                width: "calc(87.69 * var(--tu))",
              }}
            />
          </div>
        </div>

        <div className="wordmuse-tile-marks">
          <Wordmark theme="dark" />
          <Wordmark theme="light" />
        </div>
      </div>
    </div>
  );
}
