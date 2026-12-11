import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` produces plain HTML files in the `out` folder,
  // ready for any static host (Cloudflare Pages, Netlify, ...). No server needed.
  // Note: cacheComponents / partialPrefetching are not supported with static export.
  output: "export",
  // `/services/x` -> `/services/x/index.html` (works on every static host).
  trailingSlash: true,
  // The default image optimizer needs a server.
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
