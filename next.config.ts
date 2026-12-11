import type { NextConfig } from "next";

// PAGES=1 builds plain files for GitHub Pages under /TUTOR (see .github/workflows/pages.yml).
const pages = process.env.PAGES === "1";

const nextConfig: NextConfig = {
  cacheComponents: !pages,
  partialPrefetching: !pages,
  ...(pages && { output: "export", basePath: "/TUTOR", trailingSlash: true, images: { unoptimized: true } }),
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
