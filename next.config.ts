import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // HD transformation photos are requested at quality 90.
  images: { qualities: [75, 90] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Standalone build only: "/" opens the 1:1 session page.
  async redirects() {
    return [{ source: "/", destination: "/ggl-demo", permanent: false }];
  },
};

export default nextConfig;
