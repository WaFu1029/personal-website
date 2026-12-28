export type ProjectCategory = "work" | "fun";

export type Project = {
  slug: string;
  name: string;
  /** Which selection it falls under on the landing page. */
  category: ProjectCategory;
  /** Describes the media for anyone who can't see it. */
  alt: string;
  /** One line under the name on the grid. */
  blurb: string;
  /** Public URL, or null for the ones that only run locally. */
  url: string | null;
  /** How the link is written out. With no `url` it's plain text, so a local
   *  project can say so instead of showing nothing. */
  urlLabel: string | null;
  /** The in-depth writeup on the detail page. Null until written. */
  description: string | null;
  /** The design rationale, beside the style tile, a paragraph per entry. Kept
   *  apart from `description`, which is the page's meta description and wants
   *  one line rather than several paragraphs. Null until written. */
  rationale: string[] | null;
  /** A temporary entry: a tile on the landing page, blank until it has media,
   *  no detail page, and only on the dev server (see getProjects). Drop the
   *  flag once the project is written up, and it goes live. */
  placeholder?: true;
};

/** A stand-in for a project that is still to be written up. */
function placeholder(
  slug: string,
  name: string,
  category: ProjectCategory,
  alt = "",
): Project {
  return {
    slug,
    name,
    category,
    alt,
    blurb: "coming soon",
    url: null,
    urlLabel: null,
    description: null,
    rationale: null,
    placeholder: true,
  };
}

// Newest first. The order here is the order on the page.
const projects: Project[] = [
  placeholder(
    "mudbard",
    "m\u00fcdbard",
    "fun",
    "M\u00fcdbard: a moodboard on a dark dotted canvas. Images sit in named " +
      "groups \u2014 Logos, Glass and structure, Motion and gradient, Product, " +
      "Palette, Orange \u2014 with looser clusters of blue logos, posters and " +
      "web pages between them, each tagged above its corner, and a toolbar " +
      "along the bottom.",
  ),
  placeholder(
    "mantis-redesign",
    "mantis redesign",
    "fun",
    "The Mantis home page, redesigned: \u201cPredictive models of human " +
      "beings\u201d in a white serif on blue, above a field of pink dots where " +
      "two yellow dot-matrix figures, a mantis and a person, walk.",
  ),
  placeholder(
    "webby-catalogue",
    "webby catalogue",
    "fun",
    "Webby Catalogue: a list of 114 websites with a sidebar of tags. The " +
      "entry for Alchemy is open, showing the site's home page beside a " +
      "description, its six main colours and its two typefaces.",
  ),
  {
    slug: "csi-rocket-controls",
    name: "csi rocket controls",
    category: "work",
    alt:
      "Six screens of the CSI Rockets launch control center, connected to a " +
      "firing station in simulation mode. Control: five manual relays sit " +
      "closed, a firing panel holds the arm switches, still SAFE, the " +
      "recalibration buttons and four ignition relays, the launch state " +
      "machine is parked on Idle Standby, and six live telemetry charts fill " +
      "the lower half \u2014 the COPVs holding near 3800 psi, both oxtank " +
      "transducers filling a band of noise, five temperature probes, two load " +
      "cells and cap fill parked at 100 percent. The same page in dark mode " +
      "with the gear menu open over FS health, Restart, New session and " +
      "toggles for simulation mode, dark mode and full screen. Two P&ID " +
      "screens: a piping diagram of the nitrogen COPV, the liquid oxygen tank " +
      "and the ground support equipment, every valve red and closed, shown " +
      "once beside a table of readings and valve states and once beside " +
      "stacked graphs. A sensors page of sixteen pressure transducer channels " +
      "and six thermocouples, ten and four of them live. And a data display " +
      "focused on Oxtank 2, its two-minute trace swinging between plus and " +
      "minus 1.5 psi.",
    blurb:
      "the very interface that columbia space initiative uses to launch their rocket",
    url: null,
    urlLabel: "runs locally, no url",
    description: null,
    rationale: [
      "central to this project was the classic tension between form and function. my design philosophies with respect to both converged on the need for simplicity. firing a rocket is dangerous work. you don\u2019t have a ton of time to go searching for stuff. my job was to make the enormous amount of information taken from our sensors easily and instantly accessible.",
      "there were multiple tactics i employed to this end. you may notice that most of the type has medium weight; i used as little bold fonts as possible. while this may seem counterproductive to making clear ui, if everything is bold, nothing is. bold weight was reserved for short pieces of text, like numbers. if anything was longer than 5\u20136 characters, it was immediately disqualified.",
      "i also segmented the ui with gray containers (in light mode), and grouped the buttons by their usage in a firing\u2019s timeline. keyboard shortcuts were included so that engineers can quickly switch between the interface\u2019s pages. nothing in this system is drag-and-drop; everything is toggled instantly. my favorite aspect of this design is that there is almost no scrolling anywhere. it is so compact that engineers don\u2019t have to waste valuable firing time on their trackpad.",
      "by far the most enjoyable part of this process was receiving feedback from our engineers and integrating it into this system. i believe that this ui is better than our previous one, and hope they do as well. two significant additions present in this version are the dynamic P&ID display (artifact 3) and simulation mode (artifact 2). simulation mode was calibrated on previous static fire and cold flow data.",
    ],
  },
  {
    slug: "liondinealerts",
    name: "liondine alerts",
    category: "fun",
    alt:
      "Liondine Alerts: a dish search over Columbia dining halls, with Halal, " +
      "Vegan, Vegetarian and Gluten Free filters above a list of upcoming dishes.",
    blurb: "built because i was bored and wanted to track sushi bowls",
    url: "https://lionedinealerts.app",
    urlLabel: "liondinealerts.app",
    description: null,
    rationale: [
      "this project emerged simply because i wanted to know when ferris, one of our dining halls here at columbia, was serving their sushi bowls. it ended up being a little more ambitious than that initial scope. this project runs a cron job that scrapes columbiadining and liondine each day at 7 am; since columbiadining posts its meals a few days in advance, liondine alerts can predict with reasonable accuracy when something will be served. users can track certain meals they like and the system will send them an email an hour in advance of its availability.",
      "i think the biggest obstacle with this project was that it is intended for mobile use. this is just because things typically spread fastest through cell phones, not laptops. having to design around a much smaller space was difficult. not only this, but everything has to be bigger on a cell phone, too. spacing is constrained twice over. this influenced my decision to, for example, make the \u201cselected\u201d menu to originate from the bottom of the screen, as opposed to from the top. fitting the search bar, dining hall dropdown, dietary restrictions, and serving status all in a compact bar at the top required ingenuity.",
      "this is also the first project where a significant amount of cs-major thinking (which i don\u2019t necessarily have a ton of yet, working on it) was required. the cron jobs were just one aspect of this project; i also had to figure out how to securely send emails when i didn\u2019t yet have a domain, and learned that caching items in a list actually makes things load faster (no way) when you navigate away and back.",
      "most importantly, though, and as stated earlier, this project emerged out of personal necessity, which makes it the first of its kind. i\u2019m particularly proud of it for this reason, not only because it\u2019s mine, but because it\u2019s legitimately useful.",
    ],
  },
  {
    slug: "wordmuse",
    name: "wordmuse",
    category: "work",
    alt:
      "Wordmuse: a college-essay workspace, on Columbia University's page. The " +
      "sidebar tracks five application phases, the first three done; the page " +
      "itself opens on a photo of the Alma Mater statue with the admissions " +
      "numbers across it, then the student's majors, Regular Decision plan and " +
      "Jan 1 deadline, their personal statement, and six supplemental prompts " +
      "with four already finished.",
    blurb:
      "ai-powered college essay workspace that helps students brainstorm and " +
      "evaluate while retaining ownership",
    url: "https://wordmuse.ai",
    urlLabel: "wordmuse.ai",
    description: null,
    rationale: [
      "i flew to south korea the summer before my freshman year of college to work on this project. i would argue its the first significant project that i worked on. you can see this in the novice aspects of the design. regardless, i\u2019m proud of my work here for how it forced me to think about ux and accessibility.",
      "of course, even this could have been improved, given that the ui is rather cluttered. but i remember having to think significantly about making things easy for the user. a recurring theme\u2014and challenge\u2014when making this application was the fact that writing college essays is a sequential process. you brainstorm, you draft, you receive feedback, you implement that feedback\u2014all of this, repeatedly, until you\u2019ve landed at a polished final product. we would have done well to hard-gate each stage of the writing process, if it were not for the fact that users could be joining halfway through the writing process. i had to design \u201csoft walls\u201d or \u201chard encouragements\u201d to incentivize users to walk through the process, if they had not.",
      "another significant issue that came up was (user) memory management. this was perhaps the most interesting problem i had to tackle. wordmuse is first an interviewer, talking with the user and coaxing out any memories that might be meaningfully used for essays. as wordmuse talks with the user, it takes notes; these notes are not only meant to sit in our supabase, but to both be recalled by wordmuse in further conversations, and to remain accessible, in some way, to the user. there were many drafts memory representation systems that i went through before eventually landing on an obsidian-style node map. not only is this an effective and informative way of organizing memories, but also a visually impressive one that could even inspire users to work harder.",
      "i\u2019m not entirely satisfied with this product, though. i mentioned this before, but the design is certainly lacking in some areas. the unnecessary borders, the distracting grid background on the landing page, the suspiciously vibe-coded serif font (even though i chose the font intentionally)\u2014there are many things i would change about this product if i could have another go. nevertheless, i\u2019m grateful and happy that i have grown enough to even say this in the first place.",
    ],
  },
];

/** The projects to list. Temporary entries only show on the dev server, so they
 *  can be worked on in place without going live before they're written up. */
export function getProjects(): Project[] {
  if (process.env.NODE_ENV === "development") return projects;
  return projects.filter((project) => !project.placeholder);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
