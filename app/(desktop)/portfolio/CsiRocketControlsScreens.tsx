import {
  COPV_BAND_1,
  COPV_BAND_2,
  LOX_LEVEL_BAND,
  OXTANK_BAND_1,
  OXTANK_BAND_2,
  OXTANK_FOCUS,
  ptSeries,
  tcSeries,
  toPlot,
} from "./csi-rocket-controls-data";
import CsiRocketControlsReplica, {
  C,
  ControlScreen,
  CONTROL_DARK,
  Expand,
  Plot,
  Shell,
  type Series,
} from "./CsiRocketControlsReplica";
import styles from "./csi-rocket-controls.module.css";

/* ════════════════════════════════════════════════════════════════════════
   P&ID
   ════════════════════════════════════════════════════════════════════════ */

/* Geometry transcribed from PidMode.tsx, including its base viewBox. */
const PID_BOX = "-24 -44 1128 828";

/** Plumbing runs, in the order the real diagram draws them. */
const PIPES = [
  "M300 220 V280",
  "M300 320 V360",
  "M300 250 H140 V318",
  "M140 342 V420 H112",
  "M300 660 V678",
  "M300 250 H780",
  "M780 250 V140 H848",
  "M872 140 H960 V170",
  "M780 250 V318",
  "M300 600 H460 V560 H780 V422",
];

/** Gauge stubs, drawn with the pipes so symbols sit on top of them. */
const STUBS: [number, number, number, number][] = [
  [360, 150, 480, 150],
  [360, 480, 480, 480],
  [100, 250, 140, 250],
];

function Tank({
  x,
  y,
  w,
  h,
  level,
  fillCss,
  onFill,
  title,
  lines,
  hatched = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  /** 0-1; ignored when `hatched`. */
  level: number;
  fillCss: string;
  /** Text colour over the fill. */
  onFill: string;
  title: string[];
  lines: string[];
  hatched?: boolean;
}) {
  const r = Math.min(w * 0.3, 36);
  const narrow = w < 100;
  const fillH = h * level;
  const id = `${x}-${y}`;
  // Every label on these tanks falls inside the fill (the COPV sits at 84%,
  // the LOX tank at 100%), so the real component's two-pass clip — normal
  // text above the liquid line, contrast text below it — collapses to one
  // colour here. The GN2 bottle has no fill and keeps the normal colours.
  const textFill = hatched ? "var(--text)" : onFill;
  const dimFill = hatched ? "var(--text-dim)" : onFill;
  return (
    <g>
      <defs>
        <clipPath id={`clip-${id}`}>
          <rect x={x} y={y} width={w} height={h} rx={r} ry={r} />
        </clipPath>
        <pattern
          id={`hatch-${id}`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            stroke="var(--border)"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={r} ry={r} fill="var(--bg-2)" />
      {hatched ? (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill={`url(#hatch-${id})`}
          clipPath={`url(#clip-${id})`}
        />
      ) : (
        <g clipPath={`url(#clip-${id})`}>
          <rect
            x={x}
            y={y + h - fillH}
            width={w}
            height={fillH}
            fill={fillCss}
          />
        </g>
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={r}
        ry={r}
        fill="none"
        stroke="var(--text)"
        strokeWidth="2"
      />
      {title.map((t, i) => (
        <text
          key={t}
          x={x + w / 2}
          y={y + Math.max(r, 30) + 4 + i * 16}
          textAnchor="middle"
          fontSize={narrow ? 12 : 13}
          fill={textFill}
        >
          {t}
        </text>
      ))}
      {lines.map((t, i) => (
        <text
          key={t + i}
          x={x + w / 2}
          y={y + h / 2 + 4 + i * 22}
          textAnchor="middle"
          fontSize={i === 0 ? (narrow ? 13 : 18) : 12}
          fontWeight={i === 0 ? 400 : 500}
          fill={i === 0 ? textFill : dimFill}
          fillOpacity={!hatched && i > 0 ? 0.85 : undefined}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {t}
        </text>
      ))}
    </g>
  );
}

/** Two-triangle bowtie, red when closed. */
function Valve({
  x,
  y,
  label,
  vertical = false,
  below = false,
}: {
  x: number;
  y: number;
  label: string;
  vertical?: boolean;
  below?: boolean;
}) {
  const s = 12;
  const colour = "#f03e3e"; // closed
  const d = vertical
    ? `M${x - s},${y - s} L${x + s},${y - s} L${x},${y} Z M${x - s},${y + s} L${x + s},${y + s} L${x},${y} Z`
    : `M${x - s},${y - s} L${x - s},${y + s} L${x},${y} Z M${x + s},${y - s} L${x + s},${y + s} L${x},${y} Z`;
  return (
    <g>
      {/* solid backing hides the pipe inside the valve */}
      <path d={d} fill="var(--pid-bg)" />
      <path
        d={d}
        fill={colour}
        fillOpacity={0.15}
        stroke={colour}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text
        x={below ? x : x + s + 8}
        y={below ? y + s + 16 : y + 4}
        textAnchor={below ? "middle" : "start"}
        fontSize="12"
        fill="var(--text)"
      >
        {label}
        <tspan fill="var(--text-dim)"> · closed</tspan>
      </text>
    </g>
  );
}

/** Pressure transducer bubble. `colour` is set only in the Graphs view. */
function Gauge({
  x,
  y,
  label,
  value,
  unit = "psi",
  colour,
}: {
  x: number;
  y: number;
  label: string;
  value: string;
  unit?: string;
  colour?: string;
}) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={30}
        fill="var(--bg-2)"
        stroke={colour ?? "var(--text)"}
        strokeWidth={colour ? 2.5 : 2}
      />
      <text
        x={x}
        y={y - 6}
        textAnchor="middle"
        fontSize="10"
        fill="var(--text-dim)"
      >
        {label}
      </text>
      <text
        x={x}
        y={y + 12}
        textAnchor="middle"
        fontSize="13"
        fill={colour ?? "var(--text)"}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {value}
      </text>
      <text
        x={x}
        y={y + 44}
        textAnchor="middle"
        fontSize="10"
        fill="var(--text-dim)"
      >
        {unit}
      </text>
    </g>
  );
}

/**
 * The live diagram. In the Graphs view the gauges and the LOX tank take the
 * colour of their line in the graphs beside them; in Tables they're drawn in
 * the plain theme colours.
 */
function PidDiagram({ colored }: { colored: boolean }) {
  const gaugeColour = (v: string) => (colored ? v : undefined);
  return (
    <svg viewBox={PID_BOX} aria-hidden>
      {/* regions */}
      <rect
        x="20"
        y="20"
        width="560"
        height="720"
        rx="40"
        fill="none"
        stroke="var(--solid)"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <text
        x="300"
        y="-6"
        textAnchor="middle"
        fontSize="14"
        fontWeight="500"
        fill="var(--text)"
      >
        Vehicle
      </text>
      <rect
        x="720"
        y="20"
        width="340"
        height="420"
        rx="40"
        fill="none"
        stroke="var(--solid)"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <text
        x="890"
        y="-6"
        textAnchor="middle"
        fontSize="14"
        fontWeight="500"
        fill="var(--text)"
      >
        Ground support equipment
      </text>

      {/* plumbing */}
      {PIPES.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--text)" strokeWidth="2" />
      ))}
      {STUBS.map(([x1, y1, x2, y2]) => (
        <line
          key={`${x1}-${y1}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="var(--text)"
          strokeWidth="2"
        />
      ))}

      {/* tanks */}
      <Tank
        x={240}
        y={50}
        w={120}
        h={170}
        level={3801 / 4500}
        fillCss="var(--tank-fill)"
        onFill="var(--tank-text)"
        title={["Nitrogen COPV"]}
        lines={["3801 psi", "84% of rated"]}
      />
      <Tank
        x={240}
        y={360}
        w={120}
        h={300}
        level={1}
        fillCss={colored ? "var(--pid-lox)" : "var(--tank-fill)"}
        onFill={colored ? "var(--lox-tank-text)" : "var(--tank-text)"}
        title={["Liquid oxygen", "tank"]}
        lines={["100% full", "0 psi (max 450)"]}
      />
      <Tank
        x={925}
        y={170}
        w={70}
        h={200}
        level={0}
        hatched
        fillCss="#9ca3af"
        onFill="var(--text)"
        title={["GN2", "supply"]}
        lines={["no sensor"]}
      />

      {/* electronic regulator */}
      <rect
        x="280"
        y="280"
        width="40"
        height="40"
        rx="6"
        fill="var(--bg-2)"
        stroke="var(--text)"
        strokeWidth="2"
      />
      <text
        x="300"
        y="305"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="var(--text)"
      >
        M
      </text>
      <text x="330" y="304" fontSize="12" fill="var(--text)">
        E-Reg
        <tspan fill="var(--text-dim)"> · closed</tspan>
      </text>

      {/* valves */}
      <Valve x={140} y={330} label="Press Pilot" vertical />
      <Valve x={100} y={420} label="Depress" below />
      <Valve x={300} y={690} label="Run" vertical />
      <Valve x={860} y={140} label="GN2 Fill" below />
      <Valve x={780} y={330} label="Drain" vertical />
      <Valve x={780} y={410} label="LOX Disconnect" vertical />
      <Valve x={650} y={560} label="LOX Fill" below />

      {/* transducers: two on the COPV, two on the oxtank, one pilot */}
      <Gauge
        x={430}
        y={150}
        label="COPV 1"
        value="3799"
        colour={gaugeColour("var(--pid-copv1)")}
      />
      <Gauge
        x={510}
        y={150}
        label="COPV 2"
        value={colored ? "3802" : "3803"}
        colour={gaugeColour("var(--pid-copv2)")}
      />
      <Gauge
        x={430}
        y={480}
        label="Oxtank 1"
        value={colored ? "0" : "1"}
        colour={gaugeColour("var(--pid-oxtank1)")}
      />
      <Gauge
        x={510}
        y={480}
        label="Oxtank 2"
        value={colored ? "-1" : "0"}
        colour={gaugeColour("var(--pid-oxtank2)")}
      />
      <Gauge
        x={70}
        y={250}
        label="Pilot"
        value="--"
        unit="sensor off"
        colour={gaugeColour("var(--pid-pilot)")}
      />
    </svg>
  );
}

const READING_ROWS: [string, string, string?][] = [
  ["COPV 1", "3799", "psi"],
  ["COPV 2", "3803", "psi"],
  ["Oxtank 1", "1", "psi"],
  ["Oxtank 2", "0", "psi"],
  ["Pilot", "Sensor off"],
  ["LOX level", "100", "%"],
  ["E-Reg", "Closed"],
  ["Station state", "STANDBY"],
];

const VALVE_ROWS = [
  "Press Pilot",
  "Depress",
  "Run",
  "GN2 Fill",
  "GN2 Drain",
  "LOX Fill",
  "LOX Disconnect",
  "Igniter",
  "Igniter Backup",
];

/** Left column of the Tables view: live values and valve states. */
function PidTables() {
  return (
    <div className={styles.pidTables}>
      <div className={styles.pidTable}>
        <h2 className={styles.pidTableTitle}>Readings</h2>
        <div className={styles.pidRows}>
          {READING_ROWS.map(([label, value, unit]) => (
            <div key={label} className={styles.pidRow}>
              <span className={styles.pidRowLabel}>{label}</span>
              <span className={styles.pidRowValue}>
                {value}
                {unit && <span className={styles.pidRowUnit}>{unit}</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.pidTable}>
        <h2 className={styles.pidTableTitle}>Valves</h2>
        <div className={styles.pidRows}>
          {VALVE_ROWS.map((label) => (
            <div key={label} className={styles.pidRow}>
              <span className={styles.pidRowLabel}>{label}</span>
              <span className={styles.pidValvePill}>Closed</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** One of the four stacked graphs in the P&ID Graphs view. */
function PidGraph({
  title,
  unit,
  keys,
  yTicks,
  series,
  empty,
}: {
  title: string;
  unit: string;
  keys: { label: string; value: string; colour: string; off?: boolean }[];
  yTicks?: string[];
  series?: Series[];
  empty?: string;
}) {
  return (
    <div className={styles.pidGraph}>
      <div className={styles.pidGraphHead}>
        <h3 className={styles.pidGraphTitle}>{title}</h3>
        <div className={styles.pidGraphKeys}>
          {keys.map((k) => (
            <span key={k.label} className={styles.pidGraphKey}>
              <span
                className={styles.pidKeyDash}
                style={{ background: k.colour }}
              />
              <span className={styles.pidKeyLabel}>{k.label}</span>
              <span className={styles.pidKeyValue} style={{ color: k.colour }}>
                {k.value}
              </span>
              {!k.off && <span className={styles.pidKeyLabel}>{unit}</span>}
            </span>
          ))}
        </div>
      </div>
      {empty ? (
        <div className={styles.pidGraphEmpty}>{empty}</div>
      ) : (
        <div className={styles.plotCol}>
          <div className={styles.plotRow}>
            <div className={styles.yAxis}>
              {yTicks!.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <Plot series={series!} />
          </div>
          <div className={styles.xAxis}>
            {["-120s", "-90s", "-60s", "-30s", "0s"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * The page has only been up for about half a minute, so every graph's
 * 2-minute window is empty until its last third — the real view looks the
 * same after a reload. Padding with nulls isn't possible in a plain
 * polyline, so the trace simply starts partway across.
 */
function fromRight(values: number[], frac: number): Series["data"] {
  const keep = Math.round(values.length * frac);
  return values.slice(values.length - keep);
}

const LEAD = 0.33;

function PidGraphs() {
  const copv1 = toPlot(fromRight(COPV_BAND_1, LEAD), 3795, 3810);
  const copv2 = toPlot(fromRight(COPV_BAND_2, LEAD), 3795, 3810);
  const ox1 = toPlot(fromRight(OXTANK_BAND_1, LEAD), -1.5, 3);
  const ox2 = toPlot(fromRight(OXTANK_BAND_2, LEAD), -1.5, 3);
  const lox = toPlot(fromRight(LOX_LEVEL_BAND, LEAD), 0, 100);
  return (
    <div className={styles.pidGraphs}>
      <PidGraph
        title="COPV"
        unit="psi"
        keys={[
          { label: "COPV 1", value: "3804", colour: "var(--pid-copv1)" },
          { label: "COPV 2", value: "3796", colour: "var(--pid-copv2)" },
        ]}
        yTicks={["3810", "3805", "3800", "3795"]}
        series={[
          { data: copv1, colour: "var(--pid-copv1)", width: 1.4, start: 1 - LEAD },
          { data: copv2, colour: "var(--pid-copv2)", width: 1.4, start: 1 - LEAD },
        ]}
      />
      <PidGraph
        title="Oxtank"
        unit="psi"
        keys={[
          { label: "Oxtank 1", value: "0", colour: "var(--pid-oxtank1)" },
          { label: "Oxtank 2", value: "1", colour: "var(--pid-oxtank2)" },
        ]}
        yTicks={["3", "1.5", "0", "-1.5"]}
        series={[
          { data: ox1, colour: "var(--pid-oxtank1)", width: 1.4, start: 1 - LEAD },
          { data: ox2, colour: "var(--pid-oxtank2)", width: 1.4, start: 1 - LEAD },
        ]}
      />
      <PidGraph
        title="Pilot"
        unit="psi"
        keys={[
          { label: "Pilot", value: "off", colour: "var(--pid-pilot)", off: true },
        ]}
        empty="Sensor off: not read by firmware yet"
      />
      <PidGraph
        title="LOX level"
        unit="%"
        keys={[{ label: "Level", value: "100", colour: "var(--pid-lox)" }]}
        yTicks={["100", "35", "0"]}
        series={[{ data: lox, colour: "var(--pid-lox)", width: 1.4, start: 1 - LEAD }]}
      />
    </div>
  );
}

/** The P&ID page, in either of its two layouts. */
export function PidScreen({
  theme,
  view,
  uptime,
}: {
  theme: "light" | "dark";
  view: "graphs" | "tables";
  uptime: string;
}) {
  const graphs = view === "graphs";
  return (
    <Shell theme={theme} tab="pid" uptime={uptime}>
      <div
        className={`${styles.pidBody} ${graphs ? styles.pidBodyGraphs : styles.pidBodyTables}`}
      >
        {graphs ? <PidGraphs /> : <PidTables />}
        <div className={styles.pidPanel}>
          <div className={styles.pidPanelHead}>
            <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
              P&amp;ID
            </h2>
            <div className={styles.segmented}>
              <span
                className={`${styles.segItem} ${graphs ? styles.segItemOn : ""}`}
              >
                Graphs
              </span>
              <span
                className={`${styles.segItem} ${graphs ? "" : styles.segItemOn}`}
              >
                Tables
              </span>
            </div>
          </div>
          <div className={styles.pidCanvas}>
            <PidDiagram colored={graphs} />
            <div className={styles.pidZoom}>
              <span>&minus;</span>
              <span>100%</span>
              <span>+</span>
              <span>&#8635; Reset view</span>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Sensors
   ════════════════════════════════════════════════════════════════════════ */

/** channelColor() in stores/sensorStore.ts. */
const CHANNEL_COLORS = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#84cc16",
  "#06b6d4",
  "#e11d48",
  "#a855f7",
  "#eab308",
  "#22c55e",
  "#0ea5e9",
];

const T_END = 186;
const WINDOW_S = 30;
const SAMPLES = 150;

/** PT 1-10 are present; PT 11-16 read "empty" (MOCK_PT_PRESENT). */
const PT_PRESENT = 10;
/** TC 5-6 are open, so they read "empty" (MOCK_TC_OPEN = 0b110000). */
const TC_PRESENT = 4;
/** Channels the operator has clicked open, in the order the graphs sit. */
const PT_GRAPHS = [3, 4, 8, 7, 6, 2];

const ptData = (ch: number) => ptSeries(ch - 1, SAMPLES, T_END, WINDOW_S);
const tcData = (ch: number) => tcSeries(ch - 1, SAMPLES, T_END, WINDOW_S);

/** Round a series' range out to tidy ticks, the way the axis does. */
function ticksFor(values: number[], step: number): string[] {
  const lo = Math.floor(Math.min(...values) / step) * step;
  const hi = Math.ceil(Math.max(...values) / step) * step;
  const out: string[] = [];
  for (let v = hi; v >= lo - 1e-9; v -= step) out.push(String(Math.round(v)));
  return out;
}

function SensorGraph({ ch }: { ch: number }) {
  const data = ptData(ch);
  const latest = data[data.length - 1];
  const ticks = ticksFor(data, 30);
  const lo = Number(ticks[ticks.length - 1]);
  const hi = Number(ticks[0]);
  return (
    <div className={styles.sensorGraph}>
      <div className={styles.sensorGraphHead}>
        <span
          className={styles.chipDot}
          style={{ background: CHANNEL_COLORS[ch - 1] }}
        />
        <span className={styles.sensorGraphName}>PT {ch}</span>
        <span className={styles.sensorGraphValue}>
          {Math.round(latest)}
          <span className={styles.sensorGraphUnit}>psi</span>
        </span>
        <span className={styles.sensorGraphIcons}>
          <Expand />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      <div className={styles.plotCol}>
        <div className={styles.plotRow}>
          <div className={styles.yAxis}>
            {ticks.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Plot
            series={[
              {
                data: toPlot(data, lo, hi),
                colour: CHANNEL_COLORS[ch - 1],
                width: 1.4,
              },
            ]}
          />
        </div>
        <div className={styles.xAxis}>
          {["30s", "16s", "8s", "0s"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChannelChip({
  kind,
  ch,
  on,
  present,
}: {
  kind: "pt" | "tc";
  ch: number;
  on: boolean;
  present: boolean;
}) {
  const data = present ? (kind === "pt" ? ptData(ch) : tcData(ch)) : null;
  const value = data
    ? kind === "pt"
      ? String(Math.round(data[data.length - 1]))
      : data[data.length - 1].toFixed(1)
    : "empty";
  return (
    <span
      className={`${styles.chip} ${on ? styles.chipOn : ""} ${
        present || on ? "" : styles.chipEmpty
      }`}
    >
      <span
        className={`${styles.chipDot} ${present ? "" : styles.chipDotEmpty}`}
        style={present ? { background: CHANNEL_COLORS[ch - 1] } : undefined}
      />
      <span className={styles.chipName}>
        {kind === "pt" ? "PT" : "TC"} {ch}
      </span>
      <span className={styles.chipValue}>{value}</span>
    </span>
  );
}

/** Total view: every live thermocouple on one graph. */
function TotalGraph() {
  const series = Array.from({ length: TC_PRESENT }, (_, i) => tcData(i + 1));
  const all = series.flat();
  const ticks = ticksFor(all, 6);
  const lo = Number(ticks[ticks.length - 1]);
  const hi = Number(ticks[0]);
  return (
    <div className={styles.totalGraph}>
      <div className={styles.totalLegend}>
        {series.map((d, i) => (
          <span key={i} className={styles.totalLegendItem}>
            <span
              className={styles.chipDot}
              style={{ background: CHANNEL_COLORS[i] }}
            />
            TC {i + 1} {d[d.length - 1].toFixed(1)} °C
            <span className={styles.legendKey}>×</span>
          </span>
        ))}
        <span style={{ marginLeft: "auto", color: "var(--text-dim)" }}>
          <Expand />
        </span>
      </div>
      <div className={styles.plotCol}>
        <div className={styles.plotRow}>
          <div className={styles.yAxis}>
            {ticks.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Plot
            series={series.map((d, i) => ({
              data: toPlot(d, lo, hi),
              colour: CHANNEL_COLORS[i],
              width: 1.4,
            }))}
          />
        </div>
        <div className={styles.xAxis}>
          {["30s", "16s", "8s", "0s"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The Sensors page: 16 PT channels and 6 TC channels, with their graphs. */
export function SensorsScreen({
  theme = "light",
  uptime = "186s",
}: {
  theme?: "light" | "dark";
  uptime?: string;
}) {
  return (
    <Shell theme={theme} tab="sensors" uptime={uptime}>
      <div className={styles.sensorsBody}>
        {/* pressure transducers, one graph per open channel */}
        <div className={styles.sensorPanel}>
          <div className={styles.sensorHead}>
            <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
              Pressure transducers
            </h2>
            <div className={styles.sensorTools}>
              <span className={styles.sensorBtn}>Clear all</span>
              <span className={styles.sensorBtn}>Reorder</span>
              <span className={styles.sensorSeg}>
                <span className={`${styles.sensorSegItem} ${styles.segItemOn}`}>
                  Separate
                </span>
                <span className={styles.sensorSegItem}>Total</span>
              </span>
            </div>
          </div>
          <div className={`${styles.chipGrid} ${styles.chipGridPt}`}>
            {Array.from({ length: 16 }, (_, i) => (
              <ChannelChip
                key={i}
                kind="pt"
                ch={i + 1}
                present={i + 1 <= PT_PRESENT}
                on={PT_GRAPHS.includes(i + 1)}
              />
            ))}
          </div>
          <div className={styles.sensorGraphGrid}>
            {PT_GRAPHS.map((ch) => (
              <SensorGraph key={ch} ch={ch} />
            ))}
          </div>
        </div>

        {/* thermocouples, all on one graph */}
        <div className={styles.sensorPanel}>
          <div className={styles.sensorHead}>
            <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
              Thermocouples
            </h2>
            <div className={styles.sensorTools}>
              <span className={styles.sensorBtn}>Clear all</span>
              <span className={`${styles.sensorBtn} ${styles.sensorBtnOff}`}>
                Reorder
              </span>
              <span className={styles.sensorSeg}>
                <span className={styles.sensorSegItem}>Separate</span>
                <span className={`${styles.sensorSegItem} ${styles.segItemOn}`}>
                  Total
                </span>
              </span>
            </div>
          </div>
          <div className={`${styles.chipGrid} ${styles.chipGridTc}`}>
            {Array.from({ length: 6 }, (_, i) => (
              <ChannelChip
                key={i}
                kind="tc"
                ch={i + 1}
                present={i + 1 <= TC_PRESENT}
                on={i + 1 <= TC_PRESENT}
              />
            ))}
          </div>
          <TotalGraph />
        </div>
      </div>
    </Shell>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Data display — Focus
   ════════════════════════════════════════════════════════════════════════ */

/** SIGNAL_METADATA, in the order the rail lists it. */
const SIGNALS: { label: string; value: string; unit: string; colour: string }[] = [
  { label: "COPV 1", value: "3797.13", unit: "PSI", colour: C.copv },
  { label: "COPV 2", value: "3795.41", unit: "PSI", colour: C.copv },
  { label: "Oxtank 1", value: "0.04", unit: "PSI", colour: C.oxtank },
  { label: "Oxtank 2", value: "1.17", unit: "PSI", colour: C.oxtank },
  { label: "Pilot Pressure", value: "Sensor off", unit: "", colour: "#7209b7" },
  { label: "Injector 1", value: "-1.21", unit: "PSI", colour: "#fb5607" },
  { label: "Injector 2", value: "-0.53", unit: "PSI", colour: "#ffbe0b" },
  { label: "Upper CC", value: "-0.06", unit: "PSI", colour: "#ff006e" },
  { label: "GN2 Internal", value: "29.37", unit: "°C", colour: "#06ffa5" },
  { label: "GN2 External", value: "", unit: "", colour: "#1ce3ff" },
];

const FOCUS_STATS: [string, string, string][] = [
  ["Current", "1.17", "PSI"],
  ["Min", "-1.5", "PSI"],
  ["Avg", "0.0", "PSI"],
  ["Max", "1.5", "PSI"],
];

/** The focused plot's x axis labels every second across its window. */
const FOCUS_TICKS = Array.from({ length: 34 }, (_, i) => `-${67 - i * 2}s`);

/** Data display, on the Focus layout with Oxtank 2 selected. */
export function FocusScreen({
  theme = "dark",
  uptime = "194s",
}: {
  theme?: "light" | "dark";
  uptime?: string;
}) {
  return (
    <Shell theme={theme} tab="data" uptime={uptime}>
      <div className={styles.focusBody}>
        <div className={styles.focusRail}>
          <h2 className={styles.focusRailTitle}>Signals</h2>
          <div className={styles.focusSearch}>
            <div className={styles.focusSearchInput}>Search signals</div>
            <span className={styles.focusSearchKey}>⌘K</span>
          </div>
          <div className={styles.focusList}>
            {SIGNALS.map((s) => {
              const on = s.label === "Oxtank 2";
              const off = s.value === "Sensor off";
              return (
                <div
                  key={s.label}
                  className={`${styles.focusItem} ${on ? styles.focusItemOn : ""}`}
                >
                  <div className={styles.focusItemHead}>
                    <span
                      className={styles.chipDot}
                      style={{ background: s.colour }}
                    />
                    <span className={styles.focusItemName}>{s.label}</span>
                  </div>
                  <div
                    className={`${styles.focusItemValue} ${off ? styles.focusItemOff : ""}`}
                  >
                    {s.value}
                    {s.unit && <span className={styles.focusItemUnit}>{s.unit}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.focusMain}>
          <div className={styles.focusMainHead}>
            <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
              Oxtank 2
            </h2>
            <div className={styles.segmented}>
              <span className={styles.segItem}>Cards</span>
              <span className={styles.segItem}>Graphs</span>
              <span className={`${styles.segItem} ${styles.segItemOn}`}>Focus</span>
            </div>
          </div>

          <div className={styles.focusStats}>
            {FOCUS_STATS.map(([label, value, unit]) => (
              <div key={label} className={styles.focusStat}>
                <div className={styles.focusStatLabel}>{label}</div>
                <div className={styles.focusStatValue}>
                  {value}
                  <span className={styles.focusStatUnit}>{unit}</span>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.focusPlotCard}>
            <div className={styles.focusPlotHead}>
              <div className={styles.focusPlotTitle}>
                <span
                  className={styles.focusPlotDot}
                  style={{ background: C.oxtank }}
                />
                <span className={styles.focusPlotName}>Oxtank 2 (PSI)</span>
              </div>
              <div className={styles.focusPlotTools}>
                <span className={styles.rangeBtn}>
                  2m
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className={styles.pauseBtn}>PAUSE</span>
              </div>
            </div>

            <div className={styles.plotCol}>
              <div className={styles.plotRow}>
                <div className={styles.yAxis}>
                  {["1.5", "0.75", "0", "-0.75", "-1.5"].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Plot
                  series={[
                    {
                      data: toPlot(OXTANK_FOCUS, -1.5, 1.5),
                      colour: C.oxtank,
                      width: 1.1,
                    },
                  ]}
                />
              </div>
              <div className={styles.xAxis}>
                {FOCUS_TICKS.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className={styles.focusFoot}>
              <span>Points: 616</span>
              <span>Latest: -0.05 PSI</span>
              <span>Min: -1.50 PSI</span>
              <span>Max: 1.49 PSI</span>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ════════════════════════════════════════════════════════════════════════ */

/**
 * Every screen worth showing, in the order the detail page fans them out.
 * The grid tile stays on the single Control screen so the row reads cleanly.
 */
export function CsiRocketControlsStack({ note }: { note?: React.ReactNode }) {
  return (
    <div className={styles.stack}>
      <CsiRocketControlsReplica />
      {/* Warren's write-up, under the opening screen. */}
      {note}
      <ControlScreen theme="dark" utilsOpen readings={CONTROL_DARK} />
      <PidScreen theme="dark" view="tables" uptime="153s" />
      <PidScreen theme="light" view="graphs" uptime="161s" />
      <SensorsScreen theme="light" uptime="186s" />
      <FocusScreen theme="dark" uptime="194s" />
    </div>
  );
}
