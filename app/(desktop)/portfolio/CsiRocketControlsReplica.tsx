import {
  CFC,
  CFH,
  COPV1,
  COPV2,
  LC1,
  LC2,
  OX1,
  OX2,
  T1,
  T2,
  T3,
  T4,
  T5,
} from "./csi-rocket-controls-data";
import styles from "./csi-rocket-controls.module.css";

export type Theme = "light" | "dark";
export type TabKey = "control" | "pid" | "sensors" | "data";

const TABS: { key: TabKey; label: string; hint: string }[] = [
  { key: "control", label: "CONTROL", hint: "⌥1" },
  { key: "pid", label: "P&ID", hint: "⌥2" },
  { key: "sensors", label: "SENSORS", hint: "⌥3" },
  { key: "data", label: "DATA DISPLAY", hint: "⌥4" },
];

/**
 * The series palette, straight off telemetryStore.ts. COPV and the oxtank
 * transducers are the only two that change with the theme (`themed()`), so
 * they come through CSS variables; the rest are fixed hexes.
 */
export const C = {
  copv: "var(--copv)",
  oxtank: "var(--oxtank)",
  gn2Internal: "#06ffa5",
  gn2External: "#1ce3ff",
  loxUpper: "#00f5ff",
  loxLower: "#4cc9f0",
  board: "#fb923c",
  load1: "#ff9e00",
  load2: "#ff6d00",
  capHeight: "#38bdf8",
  capCap: "#94a3b8",
};

/* ── shared chrome ─────────────────────────────────────────────────────── */

const Gear = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

function Switch({ on }: { on: boolean }) {
  return (
    <span className={`${styles.switch} ${on ? styles.switchOn : ""}`}>
      <span className={styles.switchKnob} />
    </span>
  );
}

/**
 * The gear's utilities menu. Order, colours and shortcut hints follow
 * ModeNav.tsx: FS health is the selected style, Restart is red, New session
 * is green, and the rest are switch rows on the card background.
 */
function UtilsMenu() {
  const switches: { label: string; hint?: string; on: boolean }[] = [
    { label: "Simulation mode", hint: "⌥S", on: true },
    { label: "Confirm recalibration?", on: true },
    { label: "Dark mode", hint: "⌥D", on: true },
    { label: "Full screen", hint: "⌥F", on: false },
    { label: "Old view", on: false },
  ];
  return (
    <div className={styles.menu}>
      <span className={`${styles.menuItem} ${styles.menuSelected}`}>
        FS health
      </span>
      <span className={`${styles.menuItem} ${styles.menuRed}`}>
        Restart
        <span className={styles.menuKey}>{"⌥R"}</span>
      </span>
      <span className={`${styles.menuItem} ${styles.menuGreen}`}>
        New session
        <span className={styles.menuKey}>{"⌥N"}</span>
      </span>
      {switches.map((s) => (
        <span
          key={s.label}
          className={`${styles.menuItem} ${styles.menuSwitchRow}`}
        >
          <span style={{ display: "flex", alignItems: "center", gap: "0.5em" }}>
            {s.label}
            {s.hint && <span className={styles.menuKeyDim}>{s.hint}</span>}
          </span>
          <Switch on={s.on} />
        </span>
      ))}
    </div>
  );
}

/**
 * Window chrome shared by every screen: the title bar with its connection
 * pills and the four mode tabs, then the body the mode fills.
 */
export function Shell({
  theme,
  tab,
  uptime,
  utilsOpen = false,
  children,
}: {
  theme: Theme;
  tab: TabKey;
  uptime: string;
  utilsOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${styles.root} ${theme === "dark" ? styles.dark : ""}`}
      aria-hidden
    >
      <div className={styles.inner}>
        <nav className={styles.nav}>
          <div className={styles.navLeft}>
            <span className={styles.brand}>
              <span className={styles.logoTile}>
                <span className={styles.logo} />
              </span>
              Rocket Control Center
            </span>
            <span className={`${styles.pill} ${styles.pillLead} ${styles.pillGreen}`}>
              <span className={styles.navDot} />
              CONNECTED
            </span>
            <span className={`${styles.pill} ${styles.pillBlue}`}>SIMULATION</span>
            <span className={`${styles.pill} ${styles.pillGray}`}>
              FS UPTIME: {uptime}
            </span>
          </div>

          <div className={styles.navRight}>
            {TABS.map((t) => (
              <span
                key={t.key}
                className={`${styles.tab} ${t.key === tab ? styles.tabOn : ""}`}
              >
                {t.label}
                <span className={styles.tabKey}>{t.hint}</span>
              </span>
            ))}
            <span className={styles.utils}>
              <span
                className={`${styles.gear} ${utilsOpen ? styles.gearOpen : ""}`}
              >
                <Gear />
              </span>
              {utilsOpen && <UtilsMenu />}
            </span>
          </div>
        </nav>

        {children}
      </div>
    </div>
  );
}

/* ── shared plot pieces ────────────────────────────────────────────────── */

export type Series = {
  data: number[];
  colour: string;
  width?: number;
  dash?: string;
  /**
   * Where the trace starts across the plot, 0-1. The P&ID graphs hold a
   * two-minute window but the page has only been up for part of it, so their
   * traces begin partway across — same as the real view after a reload.
   */
  start?: number;
};

/**
 * One plot. The viewBox is 100 by 100 and the aspect ratio is let go, so the
 * traces stretch to whatever the card gives them — same as the real charts,
 * which draw into a ResponsiveContainer. Strokes stay hairline-thin at any
 * size because they're exempted from the scaling.
 */
export function Plot({ series }: { series: Series[] }) {
  return (
    <svg
      className={styles.plot}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      {series.map((s, i) => {
        const x0 = (s.start ?? 0) * 100;
        const span = 100 - x0;
        return (
          <polyline
            key={i}
            fill="none"
            stroke={s.colour}
            strokeWidth={s.width ?? 1.4}
            strokeDasharray={s.dash}
            vectorEffect="non-scaling-stroke"
            points={s.data
              .map((y, j) => `${x0 + (j / (s.data.length - 1)) * span},${y}`)
              .join(" ")}
          />
        );
      })}
    </svg>
  );
}

/**
 * The real charts label every second in the window, so the ticks crowd
 * together and repeat once rounding collapses them. Reproduced rather than
 * tidied up: the crowding is what the axis actually looks like.
 */
export function xTicks(from: number, count: number): string[] {
  return Array.from({ length: count }, (_, i) =>
    String(Math.round(from * (1 - i / (count - 1)))),
  );
}

/** recharts' `iconType="line"`: a rule with a dot at its centre. */
function KeyIcon({ colour, dashed }: { colour: string; dashed?: boolean }) {
  return (
    <svg className={styles.seriesIcon} viewBox="0 0 16 8" aria-hidden>
      <line
        x1="0"
        y1="4"
        x2="16"
        y2="4"
        stroke={colour}
        strokeWidth="1.6"
        strokeDasharray={dashed ? "4 2" : undefined}
      />
      <circle cx="8" cy="4" r="2" fill={colour} />
    </svg>
  );
}

export const Expand = () => (
  <svg
    className={styles.expand}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden
  >
    <path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7" strokeLinecap="round" />
  </svg>
);

/* ── control screen ────────────────────────────────────────────────────── */

const RELAYS = ["GN2 Drain", "GN2 Fill", "LOX Fill", "LOX Disconnect", "Depress"];
const IGNITION = ["Press Pilot", "Run", "Igniter", "Igniter Backup"];
const ARM_SWITCHES = ["Calibration", "Operation", "Fire"];

/**
 * The launch state machine's stops, in order. Engine Prime and Fire aren't
 * reachable from Idle Standby, so the real UI greys those two out.
 */
const STATES = [
  { label: "Idle Standby", on: true },
  { label: "GN2 Standby" },
  { label: "GN2 Fill" },
  { label: "Engine Prime", off: true },
  { label: "Fire", off: true },
  { label: "Abort" },
];

/** A relay / ignition tile: status dot, name, and open-or-closed underneath. */
function Tile({ name }: { name: string }) {
  return (
    <div className={styles.tile}>
      <span className={styles.dot} />
      <span className={styles.tileName}>{name}</span>
      <span className={styles.tileState}>CLOSED</span>
    </div>
  );
}

type ChartProps = {
  title: string;
  unit: string;
  /** Top-to-bottom, as the axis prints them. */
  yTicks: string[];
  xFrom: number;
  xCount: number;
  series: Series[];
  keys?: { label: string; colour: string }[];
  children?: React.ReactNode;
  readout?: React.ReactNode;
};

function Chart({
  title,
  unit,
  yTicks,
  xFrom,
  xCount,
  series,
  keys,
  children,
  readout,
}: ChartProps) {
  return (
    <div className={styles.chartCard}>
      <div className={styles.chartHead}>
        <h3 className={styles.chartTitle}>{title}</h3>
        <span className={styles.chartMeta}>
          {unit}
          <Expand />
        </span>
      </div>

      <div className={styles.chartBody}>
        <div className={styles.plotArea}>
          {keys && (
            <div className={styles.seriesKeys}>
              {keys.map((k, i) => (
                <span
                  key={k.label}
                  className={styles.seriesKey}
                  style={{ color: k.colour }}
                >
                  <KeyIcon colour={k.colour} dashed={keys.length === 2 && i === 1} />
                  {k.label}
                </span>
              ))}
            </div>
          )}
          <div className={styles.plotCol}>
            <div className={styles.plotRow}>
              <div className={styles.yAxis}>
                {yTicks.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <Plot series={series} />
            </div>
            <div className={styles.xAxis}>
              {xTicks(xFrom, xCount).map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
            <div className={styles.axisCaption}>Time (s)</div>
          </div>
        </div>
        {readout}
      </div>

      {children}
    </div>
  );
}

/** The stacked value column beside the two pressure plots. */
function Readout({
  rows,
  colour,
  unit,
}: {
  rows: { label: string; value: string }[];
  colour: string;
  unit: string;
}) {
  return (
    <div className={styles.readout}>
      {rows.map((row, i) => (
        <div key={row.label} className={styles.readoutRow}>
          <div className={styles.readoutHead}>
            <svg className={styles.keyDash} viewBox="0 0 16 8" aria-hidden>
              <line
                x1="0"
                y1="4"
                x2="16"
                y2="4"
                stroke={colour}
                strokeWidth="2"
                strokeDasharray={i === 1 ? "4 2" : undefined}
              />
            </svg>
            <span className={styles.readoutLabel}>{row.label}</span>
          </div>
          <div className={styles.readoutValue} style={{ color: colour }}>
            {row.value}
          </div>
          <div className={styles.readoutUnit}>{unit}</div>
        </div>
      ))}
    </div>
  );
}

/** Readings differ between the two captures, so each frame carries its own. */
type ControlReadings = {
  uptime: string;
  copv: [string, string];
  oxtank: [string, string];
  temps: string[];
  loadCells: [string, string];
  capHeight: string;
  capCap: string;
};

export const CONTROL_LIGHT: ControlReadings = {
  uptime: "1086s",
  copv: ["3798", "3805"],
  oxtank: ["1", "-1"],
  temps: ["29.4", "20.0", "33.0", "31.0", "29.9"],
  loadCells: ["-4.3", "8.6"],
  capHeight: "99.5",
  capCap: "378.837",
};

export const CONTROL_DARK: ControlReadings = {
  uptime: "144s",
  copv: ["3800", "3804"],
  oxtank: ["0", "-1"],
  temps: ["29.5", "20.2", "32.7", "31.1", "29.9"],
  loadCells: ["-3.7", "8.5"],
  capHeight: "99.9",
  capCap: "379.336",
};

/**
 * The Control page: manual relays and firing control over the Live telemetry
 * grid. `utilsOpen` drops the gear's menu over the top right, as the real
 * page looks with it open.
 */
export function ControlScreen({
  theme = "light",
  utilsOpen = false,
  readings = CONTROL_LIGHT,
}: {
  theme?: Theme;
  utilsOpen?: boolean;
  readings?: ControlReadings;
}) {
  return (
    <Shell
      theme={theme}
      tab="control"
      uptime={readings.uptime}
      utilsOpen={utilsOpen}
    >
      <div className={styles.body}>
        <div className={styles.topRow}>
          <div className={`${styles.section} ${styles.relaySection}`}>
            <h2 className={styles.sectionTitle}>Manual relay control</h2>
            <div className={styles.relayGrid}>
              {RELAYS.map((name) => (
                <Tile key={name} name={name} />
              ))}
            </div>
          </div>

          <div className={`${styles.section} ${styles.firingSection}`}>
            <h2 className={styles.sectionTitle}>Firing control</h2>

            <div className={styles.firingBody}>
              {/* arm switches, with the station still SAFE */}
              <div className={styles.armCard}>
                <div className={styles.armHead}>
                  <span className={styles.armDot} />
                  <span className={styles.armLabel}>SAFE</span>
                </div>
                {ARM_SWITCHES.map((label) => (
                  <div key={label} className={styles.toggleRow}>
                    <span>{label}</span>
                    <Switch on={false} />
                  </div>
                ))}
              </div>

              <div className={styles.recalCard}>
                <div className={styles.recalTop}>
                  <span className={styles.recalBtn}>Recalibrate all</span>
                </div>
                <div className={styles.recalGroup}>
                  <span className={styles.recalBtn}>Recalibrate load cells</span>
                  <span className={styles.recalBtn}>Recalibrate transducers</span>
                </div>
              </div>

              <div className={styles.ignitionGrid}>
                {IGNITION.map((name) => (
                  <Tile key={name} name={name} />
                ))}
              </div>
            </div>

            <div className={styles.stateRow}>
              {STATES.map((state) => (
                <span
                  key={state.label}
                  className={`${styles.stateBtn} ${
                    state.on ? styles.stateOn : state.off ? styles.stateOff : ""
                  }`}
                >
                  {state.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={`${styles.section} ${styles.telemetry}`}>
          <div className={styles.telemetryHead}>
            <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
              Live telemetry
            </h2>
            <div className={styles.pulseGroup}>
              <span className={styles.pulseLabel}>Pulse fill</span>
              <span className={styles.pulseBtn}>1/4s</span>
              <span className={styles.pulseBtn}>1s</span>
              <span className={styles.pulseBtn}>5s</span>
            </div>
          </div>

          <div className={styles.chartGrid}>
            <Chart
              title="COPV Pressure"
              unit="PSI"
              yTicks={["4000", "3000", "2000", "1000", "0"]}
              xFrom={-19}
              xCount={25}
              keys={[
                { label: "COPV 1", colour: C.copv },
                { label: "COPV 2", colour: C.copv },
              ]}
              series={[
                { data: COPV1, colour: C.copv },
                { data: COPV2, colour: C.copv, dash: "6 3" },
              ]}
              readout={
                <Readout
                  colour={C.copv}
                  unit="PSI"
                  rows={[
                    { label: "COPV 1", value: readings.copv[0] },
                    { label: "COPV 2", value: readings.copv[1] },
                  ]}
                />
              }
            />

            <Chart
              title="Oxtank Pressure"
              unit="PSI"
              yTicks={["1.5", "0.8", "0", "-0.8", "-1.5"]}
              xFrom={-19}
              xCount={25}
              keys={[
                { label: "Oxtank 1", colour: C.oxtank },
                { label: "Oxtank 2", colour: C.oxtank },
              ]}
              series={[
                { data: OX1, colour: C.oxtank },
                { data: OX2, colour: C.oxtank, dash: "6 3" },
              ]}
              readout={
                <Readout
                  colour={C.oxtank}
                  unit="PSI"
                  rows={[
                    { label: "Oxtank 1", value: readings.oxtank[0] },
                    { label: "Oxtank 2", value: readings.oxtank[1] },
                  ]}
                />
              }
            />

            <Chart
              title="Temperature"
              unit="&deg;C"
              yTicks={["36", "27", "18", "9", "0"]}
              xFrom={-20}
              xCount={29}
              keys={[
                { label: "GN2 Internal", colour: C.gn2Internal },
                { label: "GN2 External", colour: C.gn2External },
                { label: "LOX Upper", colour: C.loxUpper },
                { label: "LOX Lower", colour: C.loxLower },
                { label: "Board Temp", colour: C.board },
              ]}
              series={[
                { data: T1, colour: C.gn2Internal },
                { data: T2, colour: C.gn2External },
                { data: T3, colour: C.loxUpper },
                { data: T4, colour: C.loxLower },
                { data: T5, colour: C.board },
              ]}
            >
              <div className={styles.legend}>
                {[C.gn2Internal, C.gn2External, C.loxUpper, C.loxLower, C.board].map(
                  (colour, i) => (
                    <span key={colour} className={styles.legendItem}>
                      <span
                        className={styles.swatch}
                        style={{ background: colour }}
                      />
                      {readings.temps[i]}
                    </span>
                  ),
                )}
              </div>
            </Chart>

            <Chart
              title="Load Cells"
              unit="lbs"
              yTicks={["10", "5", "0", "-5", "-10"]}
              xFrom={-19}
              xCount={29}
              keys={[
                { label: "Load Cell 1", colour: C.load1 },
                { label: "Load Cell 2", colour: C.load2 },
              ]}
              series={[
                { data: LC1, colour: C.load1 },
                { data: LC2, colour: C.load2 },
              ]}
            >
              <div className={styles.legend}>
                <span className={styles.legendItem}>
                  <span className={styles.swatch} style={{ background: C.load1 }} />
                  <span className={styles.legendKey}>Load Cell 1:</span>{" "}
                  {readings.loadCells[0]}
                  <span className={styles.legendKey}>lbs</span>
                </span>
                <span className={styles.legendItem}>
                  <span className={styles.swatch} style={{ background: C.load2 }} />
                  <span className={styles.legendKey}>Load Cell 2:</span>{" "}
                  {readings.loadCells[1]}
                  <span className={styles.legendKey}>lbs</span>
                </span>
              </div>
            </Chart>

            <Chart
              title="Cap Fill Height"
              unit="%"
              yTicks={["100", "75", "50", "25", "0"]}
              xFrom={-19}
              xCount={33}
              series={[{ data: CFH, colour: C.capHeight }]}
            >
              <div className={styles.legend}>
                <span className={styles.legendItem}>
                  <span
                    className={styles.swatch}
                    style={{ background: C.capHeight }}
                  />
                  <span className={styles.legendKey}>Cap fill height:</span>{" "}
                  {readings.capHeight}
                  <span className={styles.legendKey}>%</span>
                </span>
              </div>
            </Chart>

            <Chart
              title="Cap Fill Capacitance"
              unit="pF"
              yTicks={["380", "285", "190", "95", "0"]}
              xFrom={-20}
              xCount={33}
              series={[{ data: CFC, colour: C.capCap, width: 1.1, dash: "5 3" }]}
            >
              <div className={styles.legend}>
                <span className={styles.legendItem}>
                  <span className={styles.swatch} style={{ background: C.capCap }} />
                  <span className={styles.legendKey}>Cap Fill Capacitance:</span>{" "}
                  {readings.capCap}
                  <span className={styles.legendKey}>pF</span>
                </span>
              </div>
            </Chart>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/**
 * A static facsimile of the CSI Rockets launch control center, connected to
 * the fake firing station and sitting in Idle Standby. Built from the real
 * app's own palette, metrics and typeface; it's DOM rather than a screenshot,
 * so it renders crisply at any tile size and never shows compression.
 */
export default function CsiRocketControlsReplica() {
  return <ControlScreen theme="light" readings={CONTROL_LIGHT} />;
}
