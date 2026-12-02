import styles from "./csi-rocket-controls.module.css";

/**
 * The style tile for the CSI rocket controls entry — the specimen board that
 * sits beside the written rationale.
 *
 * Built from the Figma file (node 1:61) rather than exported as an image, so
 * the type is real text in the project's own face and the whole board stays
 * sharp at any column width. Four quadrants: the type in both themes above, the
 * accent ramp and two telemetry readouts below.
 *
 * Two places where the canvas is sloppy and the code is not: the dark and light
 * halves of the top row sit about 10px apart in their dot and label placement,
 * and the readouts' three lines differ by half a pixel between the two. Both
 * are treated as drift rather than intent, so each pair is laid out the same.
 */

const SPECIMEN = "I really like launching rockets";

/** The accent ramp, top to bottom. */
const ACCENTS = [
  "#f40221",
  "#ff6000",
  "#d7f32d",
  "#00da71",
  "#10e1ff",
  "#9359ff",
  "#ff329b",
];

function Specimens() {
  return (
    <>
      <p className={`${styles.tileSpecimen} ${styles.tileSpecimenMedium}`}>
        {SPECIMEN}
      </p>
      <p className={`${styles.tileSpecimen} ${styles.tileSpecimenBold}`}>
        {SPECIMEN}
      </p>
    </>
  );
}

function Panel() {
  return (
    <div className={styles.tilePanel}>
      <span className={styles.tileDot}>
        {/* eslint-disable-next-line @next/next/no-img-element -- the asset out
            of the design, used at its own size; next/image would wrap it in a
            sizing layer this tile already handles. */}
        <img
          src="/projects/csi-rocket-controls/tile-dot.svg"
          alt=""
          width={22.0971}
          height={22.0971}
          className={styles.tileDotImage}
        />
      </span>
      <p className={styles.tileBoom}>Boom</p>
    </div>
  );
}

function Readout({
  label,
  value,
  color,
  align,
  background,
}: {
  label: string;
  value: string;
  color: string;
  align: "start" | "end";
  background: string;
}) {
  return (
    <div
      className={`${styles.tileReadout} ${
        align === "start" ? styles.tileReadoutStart : styles.tileReadoutEnd
      }`}
      style={{ background }}
    >
      <p className={styles.tileReadoutLabel}>{label}</p>
      <p className={styles.tileReadoutValue} style={{ color }}>
        {value}
      </p>
      <p className={styles.tileReadoutUnit}>PSI</p>
    </div>
  );
}

export default function CsiStyleTile() {
  return (
    // Not a screen, so it doesn't take over the display the way the replicas
    // do on a click — see ScreenZoom.
    <div className={styles.styleTile} data-no-zoom>
      <div className={styles.styleTileInner}>
        <div className={`${styles.tileQuadrant} ${styles.tileLight}`}>
          <Specimens />
          <Panel />
        </div>

        <div className={`${styles.tileQuadrant} ${styles.tileDark}`}>
          <Specimens />
          <Panel />
        </div>

        <div className={styles.tileSwatches}>
          {ACCENTS.map((accent) => (
            <div key={accent} style={{ background: accent }} />
          ))}
        </div>

        <div className={styles.tileReadouts}>
          <Readout
            label="COPV1"
            value="4500"
            color="#ff329b"
            align="start"
            background="#111"
          />
          <Readout
            label="COPV2"
            value="4500"
            color="#9359ff"
            align="end"
            background="#fdfdfd"
          />
        </div>
      </div>
    </div>
  );
}
