"use client";

import { useState } from "react";

import type { ProjectCategory } from "@/lib/projects";

const FILTERS = ["all", "work", "fun"] as const satisfies readonly (
  | "all"
  | ProjectCategory
)[];

type Filter = (typeof FILTERS)[number];

/**
 * The selection bar over the projects, and the column it filters.
 *
 * The rows arrive already rendered by the page, so the replicas stay server
 * components. Rows that don't match are hidden rather than unmounted.
 */
export default function ProjectFilter({
  rows,
}: {
  rows: { slug: string; category: ProjectCategory; row: React.ReactNode }[];
}) {
  const [current, setCurrent] = useState<Filter>("all");

  return (
    // At least a window tall, so a short selection can't shrink the page
    // under the scroll position and move the bar away from the pointer.
    <div className="mt-24 min-h-screen w-full sm:mt-32">
      <div
        role="group"
        aria-label="filter projects"
        className="flex gap-x-4 text-xs font-normal leading-snug sm:gap-x-6 sm:text-xl"
        style={{ letterSpacing: '-0.07em' }}
      >
        {FILTERS.map((filter) => {
          const selected = filter === current;

          return (
            // Same treatment as the reading & writing title: the unselected
            // ones hold their space and snap in on hover. A touch screen has
            // no hover to find them with, so there they sit dimmed instead.
            <button
              key={filter}
              type="button"
              aria-pressed={selected}
              onClick={() => setCurrent(filter)}
              className={`lowercase ${
                selected
                  ? "text-white"
                  : "text-transparent hover:text-white focus-visible:text-white [@media(hover:none)]:text-white/65"
              }`}
              style={{ letterSpacing: 'inherit', wordSpacing: 'inherit' }}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* One column of media down the left, captions down the right — the
          media edge lines up all the way down. */}
      <div className="mt-4 flex w-full flex-col gap-12 sm:mt-6 sm:gap-20">
        {rows.map(({ slug, category, row }) => (
          <div key={slug} hidden={current !== "all" && category !== current}>
            {row}
          </div>
        ))}
      </div>
    </div>
  );
}
