import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectShowcase, projectTile } from "../media";
import ScreenNote, { LOREM } from "../ScreenNote";
import { getProject, getProjects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects()
    .filter((project) => !project.placeholder)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.placeholder) return {};

  return {
    title: `${project.name} — Warren Fu`,
    description: project.description ?? `${project.name}, a project by Warren Fu`,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.placeholder) notFound();

  return (
    <main className="allow-scroll relative min-h-screen flex-1 p-6 sm:p-10 flex flex-col">
      <Link
        href="/"
        className="absolute top-6 right-6 sm:top-10 sm:right-10 font-[family-name:var(--font-jakarta)] lowercase text-white text-xs sm:text-xl"
        style={{ letterSpacing: '-0.07em' }}
      >
        back
      </Link>

      <div className="font-[family-name:var(--font-jakarta)] lowercase text-white">
        <h1
          className="max-w-[26ch] font-bold leading-none"
          style={{ fontSize: 'clamp(28px, 7vw, 64px)', letterSpacing: '-0.04em' }}
        >
          {project.name}
        </h1>

        {/* No measure on this one: it is a single line that reads as one
            breath, blurb // link, so it takes the width it needs. */}
        <p
          className="mt-4 text-xs font-normal leading-snug text-white/65 sm:text-xl"
          style={{ letterSpacing: '-0.05em' }}
        >
          {project.blurb}
          {project.url ? (
            <>
              {" // "}
              <a href={project.url} target="_blank" rel="noreferrer">
                {project.urlLabel ?? project.url}
              </a>
            </>
          ) : (
            project.urlLabel && <>{" // "}{project.urlLabel}</>
          )}
        </p>

        {project.description && (
          <p
            className="mt-8 max-w-[60ch] text-xs font-normal leading-snug sm:mt-10 sm:text-xl"
            style={{ letterSpacing: '-0.07em' }}
          >
            {project.description}
          </p>
        )}

        <div className="mt-10 w-full sm:mt-14">
          <ProjectShowcase
            slug={project.slug}
            alt={project.alt}
            note={
              <ScreenNote
                tile={projectTile(project.slug)}
                paragraphs={
                  project.rationale ?? [project.description ?? LOREM[0]]
                }
              />
            }
          />
        </div>
      </div>
    </main>
  );
}
