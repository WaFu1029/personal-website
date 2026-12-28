import Image, { type StaticImageData } from "next/image";

import mantisHome from "@/public/projects/mantis-redesign/home.webp";
import mudbardBoard from "@/public/projects/mudbard/board.webp";
import webbyAlchemy from "@/public/projects/webby-catalogue/alchemy-open.webp";

import CsiRocketControlsReplica from "./CsiRocketControlsReplica";
import { CsiRocketControlsStack } from "./CsiRocketControlsScreens";
import CsiStyleTile from "./CsiStyleTile";
import LiondineReplica, { LiondineStack } from "./LiondineReplica";
import LiondineStyleTile from "./LiondineStyleTile";
import ScreenZoom from "./ScreenZoom";
import WordmuseReplica from "./WordmuseReplica";
import { WordmuseStack } from "./WordmuseScreens";
import WordmuseStyleTile from "./WordmuseStyleTile";

// A plain screenshot, for the temporary entries that have no replica yet. It
// fills the replicas' 1.6 frame, losing a little off the sides of a wider
// window. Where the sides matter, pass the window's own background colour and
// the whole of it is shown on that instead.
function Capture({ src, background }: { src: StaticImageData; background?: string }) {
  return (
    <div className="relative aspect-[1.6] w-full" style={{ background }}>
      <Image
        src={src}
        alt=""
        fill
        quality={95}
        sizes="(min-width: 640px) 65vw, 100vw"
        className={background ? "object-contain" : "object-cover"}
      />
    </div>
  );
}

// Each project's media, keyed by slug. These are replicas built from the real
// codebases rather than screenshots — DOM scales without going soft.
const MEDIA: Record<string, () => React.ReactNode> = {
  liondinealerts: LiondineReplica,
  wordmuse: WordmuseReplica,
  "csi-rocket-controls": CsiRocketControlsReplica,
  mudbard: () => <Capture src={mudbardBoard} background="#151515" />,
  "webby-catalogue": () => <Capture src={webbyAlchemy} />,
  "mantis-redesign": () => <Capture src={mantisHome} />,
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
