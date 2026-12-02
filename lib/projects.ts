export type Project = {
  slug: string;
  name: string;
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
};

const projects: Project[] = [
  {
    slug: "csi-rocket-controls",
    name: "csi rocket controls",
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
  },
  {
    slug: "liondinealerts",
    name: "liondine alerts",
    alt:
      "Liondine Alerts: a dish search over Columbia dining halls, with Halal, " +
      "Vegan, Vegetarian and Gluten Free filters above a list of upcoming dishes.",
    blurb: "built because i was bored and wanted to track sushi bowls",
    url: "https://lionedinealerts.app",
    urlLabel: "liondinealerts.app",
    description: null,
  },
  {
    slug: "wordmuse",
    name: "wordmuse",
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
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
