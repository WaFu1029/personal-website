import Image from "next/image";
import { EB_Garamond, Rubik } from "next/font/google";

import WordmuseReplica from "./WordmuseReplica";
import socrates from "@/public/projects/wordmuse/socrates.jpg";

const rubik = Rubik({ variable: "--font-rubik", subsets: ["latin"] });
// style: italic matters — the wordmark's W is a real italic at 500, and
// without the face the browser synthesizes an oblique instead.
const garamond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

type Theme = "light" | "dark";

/** One app window: its own container-query root, so everything inside is em. */
function Frame({
  theme,
  grid,
  children,
}: {
  theme: Theme;
  grid?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`wms ${rubik.variable} ${garamond.variable}`} data-theme={theme} aria-hidden>
      <div className="wms-inner">
        {grid && <span className="wms-grid" />}
        {children}
      </div>
    </div>
  );
}

const NAV = ["Product", "Mission Statement", "Non-Profit", "About", "Policies"];

/**
 * The marketing nav: a bordered pill floating over the page. On the footer the
 * pill is dark over the light page — Warren confirmed that against the app.
 */
function Nav({ sun = true, dark = false }: { sun?: boolean; dark?: boolean }) {
  return (
    <div className="wms-navwrap">
      <nav className="wms-nav" data-dark={dark || undefined}>
        <span className="wms-logo">
          <span className="wms-logo-text">
          <i>W</i>ordmuse
          </span>
        </span>
        <span className="wms-navlinks">
          {NAV.map((label) => (
            <span key={label} className="wms-navlink">
              {label}
              <Caret />
            </span>
          ))}
        </span>
        <span className="wms-navright">
          <span className="wms-themebtn" data-boxed={sun}>
            {sun ? <Sun /> : <Moon />}
          </span>
          <span className="wms-signin">Sign in</span>
          <span className="wms-cta">Get Started</span>
        </span>
      </nav>
    </div>
  );
}

/* ── 1. landing hero ──────────────────────────────────────────────────── */

const POWERED_BY: { lead?: string; value: string; label: string; rule?: boolean }[] = [
  { value: "50,000", label: "essays" },
  { value: "25 years", label: "of professional experience", rule: true },
  { lead: "and", value: "400 pages", label: "of curriculum" },
];

// The hubs as they read in the real graph, with the product's own node fills.
const HUBS: { name: string; colour: string; x: number; y: number }[] = [
  { name: "Grit", colour: "#c9a7cf", x: 40, y: 4 },
  { name: "Conscientious", colour: "#8fb6b2", x: 62, y: 19 },
  { name: "Idealistic", colour: "#dcb986", x: 31, y: 29 },
  { name: "Empathy", colour: "#9aa8c9", x: 79, y: 34 },
  { name: "Loyal", colour: "#d8a7a1", x: 24, y: 40 },
  { name: "Disruptive", colour: "#e0b170", x: 65, y: 49 },
  { name: "Mentoring", colour: "#8aa8dd", x: 28, y: 54 },
  { name: "Pattern Recognition", colour: "#7fc6b4", x: 76, y: 69 },
  { name: "Extemporaneousness", colour: "#e3a79b", x: 33, y: 76 },
  { name: "multi-tracked", colour: "#c3a7df", x: 58, y: 81 },
];

const MEMORY_FILLS = ["#d8a7a1", "#dcb986", "#8fb6b2"];

// Spoke labels, verbatim from the graph. Each hub takes a slice in order.
const SPOKES = [
  "the dream someone painted for me",
  "what we built through staying",
  "filling glasses, keeping watch",
  "Papa-san's middle way",
  "love as the real contingency",
  "duty and desire in collision",
  "building my own way",
  "stake over sermon",
  "learning to sit with the people",
  "reading my body like a map",
  "chasing a lost peace",
  "freedom and growth feeding each ot…",
  "guardrails that let me risk",
  "finding my own way to the sacred",
  "tracing pain back to its roots",
  "reconsidering what goodness means",
  "reading the need beneath the actio…",
  "the hunger to be loved underneath…",
  "the gap between who my dad was and…",
  "absorbing other people's pain unti…",
  "the commune as a blueprint for liv…",
  "protecting my dad despite the dist…",
  "seeing the ones nobody else sees,…",
  "building tools to protect myself f…",
  "small acts as votes",
  "the warning not heard",
  "being shown up for",
  "Papa-san's lesson—conscientious co…",
  "refusing shortcuts, taken for money",
  "loyalty that holds boundaries",
  "speaking to the child within",
  "the six-year-old on his shoulders",
  "long-standing loyalty",
  "closing the escape hatch",
  "watching the commune dissolve",
  "being trusted with the hardest let…",
  "facing the harm I've caused",
  "work as responsibility, not transa…",
  "mentorship as unflinching presence",
  "holding myself with the same gentl…",
  "meeting my son where he is",
  "seeing past the surface to what ot…",
  "finding myself in the room",
  "interrogating the stories I tell m…",
  "down to the ones nobody else sees",
  "fighting cliché in how I write",
  "turning a problem into a deal",
  "people who earned my trust",
  "generosity from my dad",
  "reading people beneath the surface",
  "choosing truth as a value",
  "seeing patterns others miss",
  "learning who to trust with the tru…",
  "staying alert—the geometry of safe…",
  "the slickness—moving smooth throug…",
  "the cost of splitting attention",
  "trusting the knowing below thinkin…",
  "holding grit and spontaneity toget…",
  "building discipline from inside",
  "making stories a timeline for my k…",
  "teaching through poetry, not just…",
  "building tools to help without bur…",
  "releasing the armor that saved me",
  "improvising when plans fall apart",
  "learning calm from pain",
  "building refuges where survival is…",
  "the learner is more alive than the…",
  "abandoned, then choosing who to be…",
];

/**
 * The Chaim mind map. The real one is force-directed over a few hundred nodes,
 * so this is a deterministic stand-in: the same hubs, labels and node fills
 * laid out on fixed spokes rather than simulated. It reads as the graph without
 * claiming to be the same frame of it.
 */
function MindMap() {
  const hubs = HUBS.map((hub, hi) => {
    const spokes = SPOKES.slice(hi * 6, hi * 6 + 6).map((label, si) => {
      // deterministic scatter: golden-angle fan around the hub
      const a = (hi * 2.399 + si * 1.047) % (Math.PI * 2);
      const r = 5 + ((hi * 7 + si * 13) % 5);
      const clamp = (v: number, lo: number, hi2: number) => Math.min(hi2, Math.max(lo, v));
      return {
        label,
        x: clamp(hub.x + Math.cos(a) * r * 1.35, 4, 96),
        y: clamp(hub.y + Math.sin(a) * r, 3, 97),
        fill: MEMORY_FILLS[(hi + si) % MEMORY_FILLS.length],
      };
    });
    return { ...hub, spokes };
  });

  return (
    <div className="wms-map">
      <svg className="wms-map-edges" viewBox="0 0 100 100" preserveAspectRatio="none">
        {hubs.map((hub) => (
          <g key={hub.name}>
            <line x1="50" y1="50" x2={hub.x} y2={hub.y} />
            {hub.spokes.map((s) => (
              <line key={s.label} x1={hub.x} y1={hub.y} x2={s.x} y2={s.y} />
            ))}
          </g>
        ))}
      </svg>

      <span className="wms-node wms-node-root" style={{ left: "50%", top: "50%" }}>
        <b />
        <em>Chaim</em>
      </span>

      {hubs.map((hub) => (
        <span key={hub.name}>
          <span className="wms-node wms-node-hub" style={{ left: `${hub.x}%`, top: `${hub.y}%` }}>
            <b style={{ background: hub.colour }} />
            <em>{hub.name}</em>
          </span>
          {hub.spokes.map((s) => (
            <span
              key={s.label}
              className="wms-node wms-node-leaf"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              <b style={{ background: s.fill }} />
              <em>{s.label}</em>
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

export function LandingScreen() {
  return (
    <Frame theme="dark" grid>
      <Nav />
      <MindMap />
      <div className="wms-hero">
        <h1 className="wms-hero-title">
          <i>You</i> are the application
        </h1>
        <p className="wms-hero-copy">
          Wordmuse, a conscientious mentor, will empower you to write one-of-a-kind{" "}
          <strong>college essays</strong> that move the reader by conveying the depth of your
          heart, mind, and character. However, it will not write{" "}
          <span className="wms-dotted">a single word</span> for you.
        </p>
        <div className="wms-hero-btns">
          <span className="wms-btn-primary">Get Started</span>
          <span className="wms-btn-ghost">Try demo</span>
        </div>

      </div>

      <div className="wms-statsblock">
        <p className="wms-powered">Powered by</p>
        <ul className="wms-stats">
          {POWERED_BY.map((m) => (
            <li key={m.value}>
              {m.lead && <span className="wms-stat-lead">{m.lead}</span>}
              <span className="wms-stat-value">{m.value}</span>
              <span className={`wms-stat-label${m.rule ? " wms-dotted" : ""}`}>{m.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/* ── 2. marketing footer ──────────────────────────────────────────────── */

const RESOURCES = [
  "Contact",
  "Our “Why”",
  "Features",
  "Pricing",
  "The 20 Theses",
  "Our Team",
  "Non-Profit",
];
const LEGAL = ["Privacy", "Terms", "Acceptable Use", "Trust Center"];

export function FooterScreen() {
  return (
    <Frame theme="light">
      <Nav sun={false} dark />
      <div className="wms-faq">
        <span>Can I use this if I can&rsquo;t afford it?</span>
        <span className="wms-plus">+</span>
      </div>

      <div className="wms-footcols">
        <div className="wms-footcol wms-footcol-wide">
          <p>You are the application.</p>
          <p>&copy; 2026 Wordmuse</p>
        </div>
        <div className="wms-footcol">
          <p className="wms-foothead">Resources</p>
          {RESOURCES.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <div className="wms-footcol">
          <p className="wms-foothead">Legal</p>
          {LEGAL.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      </div>

      {/* The wordmark runs off the bottom of the window, as it does in the app. */}
      <div className="wms-wordmark">
        <span className="wms-wordmark-text">Wordmuse</span>
        <span className="wms-wordmark-tag">You are the application.</span>
      </div>
    </Frame>
  );
}

/* ── 3. about, with the painting ──────────────────────────────────────── */

const ABOUT_PARAS = [
  "the rigors, confusion, and challenges of college and life.",
  "This AI agent is designed to be an avatar of me, to express empathy and clarity, to avoid judgment, and to shine a light or act as a mirror so that students can see themselves more clearly, just as Socrates did for the citizens of Athens. The entire curriculum is a series of questions that first ask about students’ external identity: their relationships, habits, hobbies, behaviors, appearance, family, friends, and mentors. And the second half of the curriculum, the one that usually brings out the best responses for college application essays, deals with students’ internal identity: their hopes, fears, memories, and emotions.",
  "Some students identify with their external selves and the roles they play in life, while others identify with their memories. This is a flexible, non-linear curriculum. I don’t expect students to go from A to Z; rather, they answer questions about internal and external identity, and the question tree changes based on their responses. If I ask someone what their favorite memory is and they talk about a sport they play and the role they play, I would naturally ask more questions about their external identity. But if someone starts talking about how empathic they feel and how they act as an agent of arbitration during disputes in class or among friends, their fears, their hopes, their dreams, their love, their losses, then naturally, I’m going to ask more questions that pertain to their internal identity. This is not meant to be a linear course, but rather one where the AI has the flexibility and expertise to adjust based on students’ responses, just as ChatGPT or any other large language model would.",
  "The curriculum asks questions, and I provide a response to almost every one. Say I ask what a student is proud of. I give them space to respond. Then, I provide my answer. If I were to ask a student what they are ashamed of, I would then let them see my answer. I hide nothing. One reason I structure the curriculum this way is to build rapport. I hope that students can trust that I’m willing to be vulnerable, truthful, and authentic, qualities that I suggest they manifest in their writing and in their relationship with themselves through this process. A second reason why I structure the curriculum as question-response is so that students can learn from my responses, not copy them, but can say, oh, this type of response could",
  "potentially yield a powerful essay. At the end of each of my responses, I explain how such a response could turn into a stellar essay. I want them to generate their answers first, and once they’ve done so, they can reflect on my answers to see how my answers could turn into an excellent essay. Then, they can return to their answers and make changes or make additions so that their response could potentially turn into a very strong essay. I do this throughout the entire curriculum.",
  "I have found the more honest I am, the more truthful I am, the more upfront I am, the more students are willing to open their minds and open their hearts and to access memories and emotions, incidents and events that define their being. Another reason that I answer is to show that it’s okay, and actually preferred, to talk about areas where students are weak, pitfalls, and failures, because those generally build good character, or they have the potential to do so.",
];

export function AboutScreen() {
  return (
    <Frame theme="light" grid>
      <Nav sun={false} />
      <div className="wms-about">
        <div className="wms-about-prose">
          <p className="wms-about-cut">
            they cannot game life. They cannot game the college application process. And they
            cannot game
          </p>
          {ABOUT_PARAS.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <figure className="wms-figure">
          <Image src={socrates} alt="" sizes="(min-width: 1024px) 30vw, 100vw" placeholder="blur" />
          <figcaption>
            <p>Jacques-Louis David, The Death of Socrates, 1787.</p>
            <p>
              Socrates&rsquo; thought being the foundation of Wordmuse, we have built this tool,
              yes, to assist students in applying to university; but also to probe at and cultivate
              their character. Perhaps ironically, this mission grows more important as artificial
              intelligence becomes more capable and further entrenched in our society. We toe a
              fine line with our product.
            </p>
          </figcaption>
        </figure>
      </div>
    </Frame>
  );
}

/* ── 4. sign in ───────────────────────────────────────────────────────── */

export function SignInScreen() {
  return (
    <Frame theme="light">
      <div className="wms-auth">
        <div className="wms-auth-col">
          <span className="wms-auth-back">
            <ArrowLeft />
            Back
          </span>

          <div className="wms-auth-card">
            <span className="wms-logo wms-logo-lg">
              <span className="wms-logo-text">
                <i>W</i>ordmuse
              </span>
            </span>
            <p className="wms-auth-tag">You are the application.</p>

            <div className="wms-field">Email</div>
            <div className="wms-field">
              Password
              <Eye />
            </div>
            <p className="wms-auth-forgot">Forgot password?</p>

            <span className="wms-auth-submit">Sign in</span>

            <div className="wms-auth-or">
              <span />
              or
              <span />
            </div>

            <span className="wms-auth-google">
              <GoogleG />
              Continue with Google
            </span>

            <p className="wms-auth-foot">
              Don&rsquo;t have an account? <u>Create one.</u>
            </p>
          </div>
        </div>
        {/* brand panel: the app tiles its own monogram at 160px */}
        <div className="wms-auth-panel" />
      </div>
    </Frame>
  );
}

/* ── 5. essay editor ──────────────────────────────────────────────────── */

const EDITOR_META: [string, React.ReactNode, React.ReactNode][] = [
  ["School", <Cap key="i" />, "Columbia University"],
  ["Archetype", <LayoutIcon key="i" />, "Adversity"],
  ["Due date", <Calendar key="i" />, "Jan 1, 2027"],
  [
    "Draft",
    <History key="i" />,
    <span key="v" className="wms-ed-draft">
      <b>Draft 4</b>
      <span className="wms-ed-master">from master</span>
      <Caret />
      <Trash />
    </span>,
  ],
  [
    "Status",
    <Target key="i" />,
    <span key="v" className="wms-ed-status">
      <span className="wms-ed-dot" />
      <b>In Progress</b>
      <Caret />
    </span>,
  ],
  [
    "Prompt",
    <Lines key="i" />,
    "Please describe a situation in which you have navigated through adversity and discuss how you changed as a result.",
  ],
  ["Master copy", <LinkIcon key="i" />, <span key="v" className="wms-ed-apply">Apply from master…</span>],
];

const EDITOR_BODY = [
  "When I began a summer research project applying machine learning to robotics, I expected a steep learning curve; I couldn’t have imagined how disorienting it would be to confront problems with no clear resolution. Working with my mentor, I set out to predict the joint angles of a 6-axis robot when given 3D coordinates. I had experience with robotics; machine learning was different. My progress was fragile.",
  "My first models failed quietly. Feedforward networks underfit. Recurrent neural networks captured sequences but drifted over time. LSTMs improved stability but introduced complexity I didn’t yet understand. With a dataset of 15,000 points, each iteration demanded hours of debugging, retraining, and reevaluation. I learned to stop chasing “working” code and instead interrogate why a model failed. I analyzed loss curves, visualized prediction",
];

export function EditorScreen() {
  return (
    <Frame theme="dark">
      <div className="wms-ed">
        <span className="wms-ed-back">
          <ArrowLeft />
        </span>

        <div className="wms-ed-bar">
          <span className="wms-ed-saved">
            <Check />
            Saved
          </span>
          <span className="wms-ed-chip">
            <Eye />
            Shared
          </span>
          <span className="wms-ed-chip">
            <Book />
            Guide
          </span>
          <span className="wms-ed-chip">
            <Gauge />
            Evaluate
          </span>
          <span className="wms-ed-chip">
            <Scissors />
            Trim words
          </span>
        </div>

        <div className="wms-ed-col">
          <h1 className="wms-ed-title">Columbia University</h1>

          <div className="wms-ed-meta">
            {EDITOR_META.map(([label, icon, value]) => (
              <div key={label} className="wms-ed-row">
                <span className="wms-ed-label">
                  {icon}
                  {label}
                </span>
                <span className="wms-ed-value">{value}</span>
              </div>
            ))}
          </div>

          <div className="wms-ed-toolbar">
            <span className="wms-ed-tool wms-ed-b">B</span>
            <span className="wms-ed-tool wms-ed-i">I</span>
            <span className="wms-ed-tool wms-ed-u">U</span>
            <span className="wms-ed-mic">
              <Mic />
            </span>
            <span className="wms-ed-sep" />
            <span className="wms-ed-select">
              Rubik
              <Caret />
            </span>
            <span className="wms-ed-select wms-ed-select-sm">
              <Caret />
            </span>
            <span className="wms-ed-select">
              Defaul
              <Caret />
            </span>
            <span className="wms-ed-sep" />
            <span className="wms-ed-count">
              <b>222 words</b>
              <Info />
              <span className="wms-ed-max">/ 150 words</span>
            </span>
            <span className="wms-ed-zen">
              <Expand />
              Zen
            </span>
          </div>

          <div className="wms-ed-body">
            {EDITOR_BODY.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>

        {/* The tools rail, collapsed to its label as in the screenshot. */}
        <div className="wms-ed-rail">
          <Caret />
          <span className="wms-ed-railtext">Tools</span>
        </div>
      </div>
    </Frame>
  );
}

/* ── the stack ────────────────────────────────────────────────────────── */

export function WordmuseStack({ note }: { note?: React.ReactNode }) {
  const screens = [
    WordmuseReplica,
    EditorScreen,
    FooterScreen,
    LandingScreen,
    AboutScreen,
    SignInScreen,
  ];

  return (
    <div className="flex w-full flex-col gap-4">
      {screens.map((Screen, i) => (
        <div key={Screen.name} className="flex flex-col">
          <Screen />
          {/* The rationale sits once, under the opening screen. */}
          {i === 0 && note}
        </div>
      ))}
    </div>
  );
}

/* ── icons ────────────────────────────────────────────────────────────── */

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
function Sun() {
  return (
    <svg {...svg} className="wms-i">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </svg>
  );
}
function Moon() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}
function ArrowLeft() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}
function Eye() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function Check() {
  return (
    <svg {...svg} className="wms-i" strokeWidth={2.5}>
      <path d="M5 12.5 10 17.5 19 7" />
    </svg>
  );
}
function Book() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M12 6.5C10.5 5 8 4.5 4 4.5v13C8 17.5 10.5 18 12 19.5 13.5 18 16 17.5 20 17.5v-13c-4 0-6.5.5-8 2Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}
function Gauge() {
  return (
    <svg {...svg} className="wms-i">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12l4-4" />
    </svg>
  );
}
function Scissors() {
  return (
    <svg {...svg} className="wms-i">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8 7.5 20 18M8 16.5 20 6" />
    </svg>
  );
}
function Cap() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M12 5 2 9.5 12 14l10-4.5L12 5Z" />
      <path d="M6 11.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5" />
    </svg>
  );
}
function LayoutIcon() {
  return (
    <svg {...svg} className="wms-i">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M9 10v10" />
    </svg>
  );
}
function Calendar() {
  return (
    <svg {...svg} className="wms-i">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}
function History() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3 9" />
      <path d="M3 4v5h5M12 8v4.5l3 1.7" />
    </svg>
  );
}
function Target() {
  return (
    <svg {...svg} className="wms-i">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
function Lines() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M4 7h16M4 12h10M4 17h13" />
    </svg>
  );
}
function LinkIcon() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 1 0-5.7-5.7L11.5 6.3" />
      <path d="M14 10.5a4 4 0 0 0-5.7 0L5.5 13.3a4 4 0 1 0 5.7 5.7l1.3-1.3" />
    </svg>
  );
}
function Trash() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12h9.4l.8-12M10 11v5M14 11v5" />
    </svg>
  );
}
function Mic() {
  return (
    <svg {...svg} className="wms-i">
      <rect x="9.5" y="3" width="5" height="10" rx="2.5" />
      <path d="M6 11a6 6 0 0 0 12 0M12 17v4" />
    </svg>
  );
}
function Info() {
  return (
    <svg {...svg} className="wms-i">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <circle cx="12" cy="7.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
function Expand() {
  return (
    <svg {...svg} className="wms-i">
      <path d="M9 4H4v5M15 20h5v-5M4 4l6 6M20 20l-6-6" />
    </svg>
  );
}
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="wms-i wms-i-google" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.6 30.2.5 24 .5 14.6.5 6.5 5.9 2.6 13.7l7.8 6.1C12.3 13.9 17.6 9.5 24 9.5Z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-2.8-.4-4H24v8.1h12.9c-.3 2.1-1.7 5.3-4.9 7.4l7.6 5.9c4.5-4.2 6.9-10.3 6.9-17.4Z" />
      <path fill="#FBBC05" d="M10.4 28.2a14 14 0 0 1 0-8.9l-7.8-6.1a23.6 23.6 0 0 0 0 21.1l7.8-6.1Z" />
      <path fill="#34A853" d="M24 47.5c6.2 0 11.5-2 15.3-5.6l-7.6-5.9c-2 1.4-4.8 2.4-7.7 2.4-6.4 0-11.7-4.4-13.6-10.3l-7.8 6.1C6.5 42.1 14.6 47.5 24 47.5Z" />
    </svg>
  );
}
