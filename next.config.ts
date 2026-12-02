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
};

export default nextConfig;
