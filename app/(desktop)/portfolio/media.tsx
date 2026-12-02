import CsiRocketControlsReplica from "./CsiRocketControlsReplica";
import { CsiRocketControlsStack } from "./CsiRocketControlsScreens";
import CsiStyleTile from "./CsiStyleTile";
import LiondineReplica, { LiondineStack } from "./LiondineReplica";
import LiondineStyleTile from "./LiondineStyleTile";
import ScreenZoom from "./ScreenZoom";
import WordmuseReplica from "./WordmuseReplica";
import { WordmuseStack } from "./WordmuseScreens";
import WordmuseStyleTile from "./WordmuseStyleTile";

// Each project's media, keyed by slug. These are replicas built from the real
// codebases rather than screenshots — DOM scales without going soft.
const MEDIA: Record<string, () => React.ReactNode> = {
  liondinealerts: LiondineReplica,
  wordmuse: WordmuseReplica,
  "csi-rocket-controls": CsiRocketControlsReplica,
};

// Some projects have several screens worth showing. The detail page fans them
// out; the grid tile stays a single screen so the row reads cleanly.
type StackProps = { note?: React.ReactNode };

const STACKS: Record<string, (props: StackProps) => React.ReactNode> = {
  liondinealerts: LiondineStack,
  "csi-rocket-controls": CsiRocketControlsStack,
  wordmuse: WordmuseStack,
};

// A project's style tile, beside its write-up. Each is built from that
// project's own design file, so they have nothing in common but the slot.
const TILES: Record<string, () => React.ReactNode> = {
  "csi-rocket-controls": CsiStyleTile,
  liondinealerts: LiondineStyleTile,
  wordmuse: WordmuseStyleTile,
};

/** The project's style tile, or nothing where there isn't one yet. */
export function projectTile(slug: string): React.ReactNode {
  const Tile = TILES[slug];
  return Tile ? <Tile /> : null;
}

export function ProjectMedia({ slug, alt }: { slug: string; alt: string }) {
  const Media = MEDIA[slug];
  if (!Media) return null;

  return (
    <div role="img" aria-label={alt} className="w-full overflow-hidden">
      <Media />
    </div>
  );
}

export function ProjectShowcase({
  slug,
  alt,
  note,
}: {
  slug: string;
  alt: string;
  /** Warren's write-up, shown under the opening screen. */
  note?: React.ReactNode;
}) {
  const Stack = STACKS[slug];

  // A project with no stack still gets the slot, under its one screen.
  if (!Stack) {
    return (
      <ScreenZoom>
        <ProjectMedia slug={slug} alt={alt} />
        {note}
      </ScreenZoom>
    );
  }

  return (
    <ScreenZoom>
      <div role="img" aria-label={alt} className="w-full">
        <Stack note={note} />
      </div>
    </ScreenZoom>
  );
}

export function hasMedia(slug: string): boolean {
  return slug in MEDIA;
}
