import Image from "next/image";
import { EB_Garamond, Rubik } from "next/font/google";

import columbia from "@/public/projects/wordmuse/columbia-alma-mater.jpg";

// The real app's two faces: Rubik for the interface, EB Garamond for the
// wordmark, the school name and the major chips. Scoped to this component, so
// they only load on the portfolio routes.
const rubik = Rubik({ variable: "--font-rubik", subsets: ["latin"] });
// style: italic matters — the wordmark's W is a real italic at 500, and
// without the face the browser synthesizes an oblique instead.
const garamond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

/** The five phases down the sidebar. 1–3 are done, 4 and 5 are live. */
const PHASES: { n: string; phase: string; name: string; state: "done" | "open" }[] = [
  { n: "1", phase: "Phase 1", name: "10 Qualities", state: "done" },
  { n: "2", phase: "Phase 2", name: "Schools", state: "done" },
  { n: "3", phase: "Phase 3", name: "Essays", state: "done" },
  { n: "4", phase: "Phase 4", name: "Why School", state: "open" },
  { n: "5", phase: "Phase 5", name: "Application", state: "open" },
];

const FACTS: [string, string][] = [
  ["Location", "New York, NY"],
  ["School Size", "M (5,000–15,000)"],
  ["Acceptance", "3.9%"],
  ["Avg SAT", "1530"],
  ["Avg ACT", "35"],
  ["Application Type", "Common App"],
];

const ESSAYS: { prompt: string; limit: string; tag: string; state: "open" | "done" }[] = [
  {
    prompt:
      "Please describe a situation in which you have navigated through adversity and discuss how you changed as a result.",
    limit: "150 word limit",
    tag: "Adversity",
    state: "open",
  },
  {
    prompt:
      "Tell us about an aspect of your life so far or your lived experience that is important to you, and describe how it has shaped the way you would learn from and contribute to Columbia's multidimensional and collaborative environment.",
    limit: "150 word limit",
    tag: "Background",
    state: "done",
  },
  {
    prompt:
      "Please describe a time when you did not agree with someone and discuss how you engaged with them and what you took away from the interaction.",
    limit: "150 word limit",
    tag: "Difficult Conversation",
    state: "done",
  },
  {
    prompt:
      "Why are you interested in attending Columbia University? We encourage you to consider the aspect(s) that you find unique and compelling about Columbia.",
    limit: "150 word limit",
    tag: "Why School",
    state: "open",
  },
  {
    prompt:
      "What attracts you to your preferred areas of study at Columbia College or Columbia Engineering?",
    limit: "150 word limit",
    tag: "Why Major",
    state: "done",
  },
  {
    prompt:
      "List a selection of texts, resources and outlets that have contributed to your intellectual development outside of academic courses, including but not limited to books, journals, websites, podcasts, essays, plays, presentations, videos, museums and other content that you enjoy.",
    limit: "100 word limit",
    tag: "Other",
    state: "done",
  },
];

/**
 * A static facsimile of Wordmuse's school page — the app's sidebar beside
 * Columbia's overview: hero, admissions strip, application fields, personal
 * statement and supplemental prompts. Built from the real source
 * (`~/College-Essay-AI/Wordmuse`, whose `modules/marketing/AddSchoolDemo.tsx`
 * specifies this screen in explicit pixels, with the dark tokens out of its own
 * `app/globals.css`), down to the hero photograph, which is that repo's own
 * asset. DOM rather than a screenshot, so it stays crisp at any tile size.
 */
export default function WordmuseReplica() {
  return (
    <div className={`wordmuse ${rubik.variable} ${garamond.variable}`} aria-hidden>
      <div className="wordmuse-inner">
        <aside className="wm-side">
          <div className="wm-side-head">
            <span className="wm-logo">
          <span className="wm-logo-text">
              {/* italic W kerned -0.115em into the o, as in the app's LogoStamp */}
              <i>W</i>ordmuse
          </span>
            </span>
            <span className="wm-side-icons">
              <Shield />
              <Sun />
              <Logout />
            </span>
          </div>

          <div className="wm-search-block">
            <div className="wm-search">
              <Search />
              <span className="wm-search-label">Search</span>
              <span className="wm-kbd">⌘K</span>
            </div>
            <p className="wm-hint">
              Switch sections with <span>⌘⇧←</span> <span>⌘⇧→</span>
            </p>
          </div>

          <div className="wm-nav">
            <div className="wm-sec-head">
              <span>Discover</span>
              <Chevron />
            </div>
            <div className="wm-rows">
              <div className="wm-row">
                <span className="wm-row-label">Dashboard</span>
                <span className="wm-kbd">⌥0</span>
              </div>
              <div className="wm-row">
                <span className="wm-row-label">Topics</span>
                <span className="wm-kbd">⌥T</span>
              </div>

              {/* Phase markers on a connector rail: squares for phases, 6px
                  dots for school rows. */}
              <div className="wm-phases">
                {PHASES.map((p, i) => (
                  <div key={p.n} className="wm-phase">
                    {i > 0 && <span className="wm-rail wm-rail-top" />}
                    {i < PHASES.length - 1 && <span className="wm-rail wm-rail-bottom" />}
                    <span className="wm-marker" data-state={p.state}>
                      {p.state === "done" ? <Check /> : p.n}
                    </span>
                    <span className="wm-phase-text">
                      <span className="wm-phase-label">{p.phase}</span>
                      <span className="wm-phase-name">{p.name}</span>
                    </span>
                    <span className="wm-kbd wm-kbd-phase">⌥{p.n}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="wm-sec-head wm-sec-schools">
              <span>Schools</span>
              <Chevron />
            </div>
            <div className="wm-rows">
              <div className="wm-row">
                <span className="wm-row-label">School Overview</span>
                <span className="wm-kbd">⌥S</span>
              </div>
              <div className="wm-row">
                <span className="wm-row-label">Add school</span>
                <span className="wm-kbd">⌥A</span>
              </div>
            </div>
            <div className="wm-group">RD</div>
            <div className="wm-row" data-on>
              <span className="wm-school-dot" />
              <span className="wm-row-label">Columbia University</span>
            </div>
          </div>

          <div className="wm-side-foot">
            <span className="wm-avatar">WF</span>
            <span className="wm-side-name">Warren Fu</span>
            <span className="wm-kbd">⌥P</span>
          </div>
        </aside>

        <main className="wm-page">
          <div className="wm-hero">
            <Image
              src={columbia}
              alt=""
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="wm-hero-img"
              placeholder="blur"
            />

            <div className="wm-plate">
              <h1 className="wm-school">Columbia University</h1>
              <div className="wm-fact">
                <span className="wm-swatches">
                  <span style={{ background: "#9BCBEB" }} />
                  <span style={{ background: "#FFFFFF" }} />
                </span>
                <p>Awards the Pulitzer Prizes; America&rsquo;s first atom was split in its basement</p>
              </div>
            </div>

            <div className="wm-strip">
              {FACTS.map(([label, value]) => (
                <div key={label} className="wm-stat">
                  <span className="wm-stat-label">{label}</span>
                  <span className="wm-stat-value">{value}</span>
                </div>
              ))}
            </div>

            {/* Photo credit, collapsed to a single ⓘ — attribution is mandatory. */}
            <span className="wm-credit">i</span>
          </div>

          <div className="wm-fields">
            <div className="wm-field">
              <span className="wm-label">Intended Major(s)</span>
              <div className="wm-box">
                <span className="wm-major">Computer Science &amp; IT</span>
                <span className="wm-major">Biological &amp; Life Sciences</span>
              </div>
            </div>
            <div className="wm-field">
              <span className="wm-label">Application Plan</span>
              <div className="wm-box wm-box-split">
                Regular Decision
                <Chevron />
              </div>
            </div>
            <div className="wm-field">
              <span className="wm-label">Deadline</span>
              <div className="wm-box wm-box-deadline">Jan 1, 2027</div>
            </div>
            <div className="wm-field">
              <span className="wm-label">Progress</span>
              <span className="wm-progress">
                <span className="wm-dot" />
                In Progress
              </span>
            </div>
          </div>

          <div className="wm-section">
            <span className="wm-label">Personal Statement</span>
            <div className="wm-listrow">
              <span className="wm-dot wm-dot-open" />
              <span className="wm-listrow-text">Personal Statement (650 words)</span>
            </div>
          </div>

          <div className="wm-section">
            <span className="wm-label">Supplementals</span>
            <div className="wm-chips">
              <span className="wm-count-chip" data-kind="none">
                <span className="wm-dot wm-dot-none" />
                Not Started<b>0</b>
              </span>
              <span className="wm-count-chip" data-kind="open">
                <span className="wm-dot wm-dot-open" />
                In Progress<b>2</b>
              </span>
              <span className="wm-count-chip" data-kind="done">
                <span className="wm-dot wm-dot-done" />
                Finished<b>4</b>
              </span>

              <span className="wm-actions">
                <span className="wm-action">
                  <Cap />
                  Why School / Major
                </span>
                <span className="wm-action">
                  <FileUp />
                  Import from PDF
                </span>
                <span className="wm-action">
                  <Gauge />
                  6/6 required essays ready
                </span>
              </span>
            </div>

            <div className="wm-essays">
              {ESSAYS.map((essay) => (
                <div key={essay.tag} className="wm-essay">
                  <Grip />
                  <span className={`wm-dot wm-dot-${essay.state}`} />
                  <span className="wm-essay-body">
                    <p>{essay.prompt}</p>
                    <span className="wm-essay-meta">
                      {essay.limit}
                      <span className="wm-tag">{essay.tag}</span>
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ── icons, stroked at the app's 1.5–1.75px-at-16px weights ───────────── */

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Chevron() {
  return (
    <svg {...svg} className="wm-i wm-i-chevron" strokeWidth={2}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

function Check() {
  return (
    <svg {...svg} className="wm-i wm-i-check" strokeWidth={2.5}>
      <path d="M5 12.5 10 17.5 19 7" />
    </svg>
  );
}

function Search() {
  return (
    <svg {...svg} className="wm-i">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function Shield() {
  return (
    <svg {...svg} className="wm-i">
      <path d="M12 3.5 5 6v5.5c0 4 3 7.3 7 8.9 4-1.6 7-4.9 7-8.9V6l-7-2.5Z" />
    </svg>
  );
}

function Sun() {
  return (
    <svg {...svg} className="wm-i">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </svg>
  );
}

function Logout() {
  return (
    <svg {...svg} className="wm-i">
      <path d="M9 4.5H6A1.5 1.5 0 0 0 4.5 6v12A1.5 1.5 0 0 0 6 19.5h3" />
      <path d="M14 8.5 17.5 12 14 15.5M17.5 12H9" />
    </svg>
  );
}

function Cap() {
  return (
    <svg {...svg} className="wm-i" strokeWidth={1.75}>
      <path d="M12 5 2 9.5 12 14l10-4.5L12 5Z" />
      <path d="M6 11.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5" />
    </svg>
  );
}

function FileUp() {
  return (
    <svg {...svg} className="wm-i" strokeWidth={1.75}>
      <path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5L14 3Z" />
      <path d="M13.5 3v5h5M12 17v-5M9.5 14.5 12 12l2.5 2.5" />
    </svg>
  );
}

function Gauge() {
  return (
    <svg {...svg} className="wm-i" strokeWidth={1.75}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12l4-4" />
    </svg>
  );
}

function Grip() {
  return (
    <svg {...svg} className="wm-i wm-i-grip" strokeWidth={0} fill="currentColor">
      <circle cx="9" cy="6" r="1.4" />
      <circle cx="15" cy="6" r="1.4" />
      <circle cx="9" cy="12" r="1.4" />
      <circle cx="15" cy="12" r="1.4" />
      <circle cx="9" cy="18" r="1.4" />
      <circle cx="15" cy="18" r="1.4" />
    </svg>
  );
}
