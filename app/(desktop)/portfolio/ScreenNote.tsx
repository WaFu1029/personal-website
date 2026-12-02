/**
 * The writing between screens in a project's stack — the gap where the design
 * rationale for the screen above it goes. Set in the site's own voice rather
 * than the replica's, so it reads as Warren talking about the work, not as
 * part of the app being shown.
 *
 * Three columns, with the writing in the first and the style tile across the
 * other two. The writing's width comes from its column rather than a `ch`
 * measure, so the two stay locked to the same thirds instead of drifting apart
 * as the page resizes.
 */
export default function ScreenNote({
  paragraphs,
  tile,
}: {
  /** The writing, a paragraph per entry. */
  paragraphs: string[];
  /** The project's style tile, across the right two-thirds. */
  tile?: React.ReactNode;
}) {
  return (
    // `items-start` so the writing and a taller tile share the same top line
    // rather than the shorter one centring against it.
    <div className="grid grid-cols-1 items-start gap-10 py-8 sm:grid-cols-3 sm:py-20">
      <div
        className="flex flex-col gap-3 text-xs font-normal leading-snug sm:gap-5 sm:text-xl"
        style={{ letterSpacing: "-0.07em" }}
      >
        {paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      {tile && <div className="sm:col-span-2">{tile}</div>}
    </div>
  );
}

/** Placeholder copy, until the real rationale is written. */
export const LOREM = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae.",
  "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est qui dolorem.",
  "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate.",
  "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.",
];
