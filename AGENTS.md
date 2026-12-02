<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design conventions

## No underline hover states

Links do not grow an underline on hover. No `hover:underline`, no
`group-hover:underline`, anywhere. This is deliberate, not an oversight — do not
add one back as a "missing" affordance, and do not reach for it when a new list
or nav needs to read as clickable.

Where a link needs to signal state, use the treatments already in the codebase:

- **Selected vs. unselected** — full white against `text-transparent`, so the
  unselected half is invisible until hovered while still holding its space. It
  snaps in on hover rather than fading, so no `transition-colors` on it (see
  `app/ReadingWritingHeading.tsx`).
- **Index rows** (reading list, writing list) — no hover treatment at all. The
  heading's size and weight carry it.

A permanent underline is a different thing and is allowed where it marks
something as a link in running text — `PapercutButton`'s "linkin park", the
"read the original" links on a reading item. Those are static, not hover states.
