import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import GithubActivity from "./(desktop)/portfolio/GithubActivity";
import { ProjectMedia } from "./(desktop)/portfolio/media";
import ProjectFilter from "./ProjectFilter";
import SectionNav from "./SectionNav";
import Socials from "./Socials";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Warren Fu",
  description: "Warren Fu — projects, design work, and writing",
};

/**
 * The landing page: the name, and then the work.
 *
 * The projects used to live behind /portfolio and the four "about me" blocks
 * sat here instead. They traded places — the work is what the page is for, so
 * it leads, and the biography moved out to /about-me. The signature stays at
 * the top of both the way a letterhead does.
 *
 * This page scrolls, unlike the one it replaces. The old home fit a locked
 * window by design; a page that carries every project cannot, so it opts into
 * the scroll that globals.css otherwise takes away on desktop.
 */
export default function Home() {
  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <SectionNav />

      <div className="font-[family-name:var(--font-jakarta)] lowercase text-white">
        <h1
          className="font-display leading-none tracking-wide"
          style={{ fontSize: 'clamp(100px, 25vw, 150px)', letterSpacing: '0.03em' }}
        >
          傅<span className="ml-[0.3em]">健宸</span>
        </h1>

        <div
          className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1"
          style={{ marginLeft: '0.2em' }}
        >
          <p
            className="font-bold tracking-tight"
            style={{ fontSize: 'clamp(30px, 9vw, 50px)', letterSpacing: '-0.06em' }}
          >
            warren fu.
          </p>
          <Socials />
        </div>

        {/* No heading over the work: the name above is the only title this
            page needs, and the projects introduce themselves. */}
        {/* Interests on the left, the contribution grid on the right. The
            graph needs the wider half to stay legible at a year's width, so
            it takes the larger track. Stacks on a phone, text first. */}
        <div className="mt-24 grid w-full grid-cols-1 items-start gap-8 sm:mt-32 sm:grid-cols-[1fr_1.4fr] sm:gap-12">
          <div
            className="font-[family-name:var(--font-jakarta)] lowercase text-white"
            style={{ letterSpacing: '-0.07em' }}
          >
            {/* Header and gap match the grid's own heading on the right, so
                the list and the squares start on the same line. */}
            <p className="text-xs font-normal leading-snug sm:text-xl">
              themes across my projects include:
            </p>
            <p className="mt-3 max-w-[34ch] text-xs font-normal leading-snug sm:mt-4 sm:max-w-[48ch] sm:text-xl">
              solving personal problems with software, information storage and
              representation, accessibility; ui/ux, typography, color theory,
              buttons, hover states, ascii, the color blue, chinese characters,
              keyboard shortcuts
            </p>
          </div>

          {/* Behind a boundary so one slow answer from GitHub costs this
              column and not the whole page: without it the page waits on the
              API before a single byte goes out. Nothing is shown in its place
              — the grid simply arrives when it arrives. */}
          <Suspense fallback={null}>
            <GithubActivity />
          </Suspense>
        </div>

        {/* The selection bar, then a row per project. Not a half-and-half
            split: the media takes about 65% so the replicas read at a usable
            size, and the caption only needs its 48ch measure. On a phone they
            just stack, media first. */}
        <ProjectFilter
          rows={getProjects().map((project) => ({
            slug: project.slug,
            category: project.category,
            row: (
              <div
                className="grid w-full grid-cols-1 items-center gap-4 sm:grid-cols-[1.85fr_1fr] sm:gap-10"
              >
                {project.placeholder ? (
                  // Same frame as the replicas, so the row holds its shape
                  // even with nothing in it. No link: there's no page yet.
                  <div className="aspect-[1.6] w-full bg-white/10">
                    <ProjectMedia slug={project.slug} alt={project.alt} />
                  </div>
                ) : (
                  <Link href={`/portfolio/${project.slug}`} className="block">
                    <ProjectMedia slug={project.slug} alt={project.alt} />
                  </Link>
                )}
                <div>
                  {/* Name, blurb and link all sit at the page intro's size. */}
                  <p
                    className="max-w-[34ch] text-xs font-normal leading-snug sm:max-w-[48ch] sm:text-xl"
                    style={{ letterSpacing: '-0.07em' }}
                  >
                    {project.name}
                  </p>
                  {/* A full blank line between the name and the rest, sized off
                      the text's own line-height so it scales with it. */}
                  <p
                    className="max-w-[34ch] text-xs font-normal leading-snug sm:max-w-[48ch] sm:text-xl"
                    style={{ letterSpacing: '-0.07em', marginTop: '2.375em' }}
                  >
                    {project.blurb}
                  </p>
                  {(project.url || project.urlLabel) && (
                    <p
                      className="mt-1 text-xs font-normal leading-snug sm:text-xl"
                      style={{ letterSpacing: '-0.07em' }}
                    >
                      {project.url ? (
                        <a href={project.url} target="_blank" rel="noreferrer">
                          {project.urlLabel ?? project.url}
                        </a>
                      ) : (
                        project.urlLabel
                      )}
                    </p>
                  )}
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </main>
  );
}
