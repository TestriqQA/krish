import type { NextConfig } from "next";

/**
 * Design-concept build: a fully static export.
 * `npm run build` writes plain HTML/CSS/JS to /out, which any web server (Apache, Nginx, cPanel, S3…) can host.
 *
 * Hosting in a sub-folder (e.g. https://example.com/krish/)?  Build with:
 *   NEXT_PUBLIC_BASE_PATH=/krish npm run build
 *
 * Note: Cache Components / Partial Prefetching are not supported with static exports in Next 16.5,
 * so they are switched off here. Re-enable them when the production site moves to a Node host.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  // The same code gets the same number, so after a change in the CMS only the changed pages have to be uploaded.
  generateBuildId: () => process.env.GITHUB_SHA ?? null,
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
