import type { NextConfig } from "next";

// The site is fully static: `next build` writes plain HTML/CSS/JS to /out,
// which Cloudflare Workers serves for free. No server is needed at runtime.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Static export has no image server, so images are served as-is.
    unoptimized: true,
  },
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
