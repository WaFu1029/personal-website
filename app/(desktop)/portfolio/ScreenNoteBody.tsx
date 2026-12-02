"use client";

import { useState } from "react";

/**
 * The rationale's text, cut off after its opening paragraph until asked for.
 *
 * Collapsed by default so the column ends near the tile beside it instead of
 * running on past the bottom of the screen. The cut is by paragraph rather than
 * by a line clamp: a clamp would need the whole thing to be one block, and the
 * paragraphs are the writing's own joints.
 *
 * "read more" is underlined, permanently, the way PapercutButton marks a link in
 * running text — no hover underline anywhere in this codebase.
 */
export default function ScreenNoteBody({
  paragraphs,
}: {
  paragraphs: string[];
}) {
  const [open, setOpen] = useState(false);
  const shown = open ? paragraphs : paragraphs.slice(0, 1);

  return (
    <div
      className="flex flex-col gap-3 text-xs font-normal leading-snug sm:gap-5 sm:text-xl"
      style={{ letterSpacing: "-0.07em" }}
    >
      {shown.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}

      {paragraphs.length > 1 && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="cursor-pointer self-start underline underline-offset-2"
        >
          {open ? "read less" : "read more"}
        </button>
      )}
    </div>
  );
}
