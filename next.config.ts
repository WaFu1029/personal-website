import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Screenshots are flat colour and fine text, where the default quality of
    // 75 goes mushy. Next 16 requires every quality used to be allowlisted.
    qualities: [75, 95],
    // AVIF first: it holds crisp edges at a smaller size than WebP, and falls
    // back on browsers that can't take it.
    formats: ["image/avif", "image/webp"],
  },

  // The projects moved onto the landing page, so /portfolio has nothing of
  // its own left to show. 307 rather than 308: a permanent redirect is cached
  // by the browser and hard to take back, and this layout is still moving.
  // The project pages underneath it — /portfolio/wordmuse and the rest — are
  // untouched, so nothing that links to one breaks.
  async redirects() {
    return [{ source: "/portfolio", destination: "/", permanent: false }];
  },
};

export default nextConfig;
