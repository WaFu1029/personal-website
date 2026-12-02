/**
 * The writing between screens in a project's stack — the gap where the design
 * rationale for the screen above it goes. Set in the site's own voice rather
 * than the replica's, so it reads as Warren talking about the work, not as
 * part of the app being shown.
 *
 * Three columns, with the writing in the first: the right two-thirds are left
 * open for a style tile. The width comes from the column rather than a `ch`
 * measure, so when the tile lands beside it the two stay locked to the same
 * thirds instead of drifting apart as the page resizes.
 */
export default function ScreenNote({ children }: { children: React.ReactNode }) {
  return (
    // Not centred in the gap: the writing starts near the screen it is about
    // and the open space falls below it. `items-start` so a taller style tile
    // beside it later pulls neither column off that top line.
    <div className="grid grid-cols-1 items-start gap-10 pt-10 pb-20 sm:grid-cols-3 sm:pt-24 sm:pb-72">
      <p
        className="text-xs font-normal leading-snug sm:text-xl"
        style={{ letterSpacing: "-0.07em" }}
      >
        {children}
      </p>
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
