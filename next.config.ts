import type { NextConfig } from "next";

// Static export: the agency site has no server features, so it can be hosted
// anywhere (Cloudflare Pages or Vercel) as plain HTML/CSS/JS.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
