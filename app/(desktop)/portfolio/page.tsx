import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import SectionNav from "../../SectionNav";
import GithubActivity from "./GithubActivity";
import { ProjectMedia } from "./media";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "portfolio — Warren Fu",
  description: "Design work by Warren Fu",
};

export default function Portfolio() {
  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <SectionNav current="portfolio" />

      <div className="font-[family-name:var(--font-jakarta)] lowercase text-white">
        <h1 className="font-bold leading-none" style={{ fontSize: 'clamp(36px, 9.5vw, 90px)', letterSpacing: '-0.04em' }}>
          {/* the r's arm collides with the t at this tracking; kern that pair only */}
          po<span style={{ letterSpacing: '0.005em' }}>r</span>tfolio
        </h1>

        <p className="mt-6 max-w-[34ch] text-xs font-normal leading-snug sm:max-w-[48ch] sm:text-xl" style={{ letterSpacing: '-0.07em' }}>
          or really, projects. not all of these are serious.
        </p>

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

        {/* One column of media down the left, captions down the right — the
            media edge lines up all the way down. Not a half-and-half split:
            the media takes about 65% so the replicas read at a usable size,
            and the caption only needs its 48ch measure. On a phone they just
            stack, media first. */}
        <div className="mt-24 flex w-full flex-col gap-12 sm:mt-32 sm:gap-20">
          {getProjects().map((project) => (
            <div
              key={project.slug}
              className="grid w-full grid-cols-1 items-center gap-4 sm:grid-cols-[1.85fr_1fr] sm:gap-10"
            >
              <Link href={`/portfolio/${project.slug}`} className="block">
                <ProjectMedia slug={project.slug} alt={project.alt} />
              </Link>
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
          ))}
        </div>
      </div>
    </main>
  );
}
