import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Known legacy URLs can be added here when they are confirmed.
  // No redirects are guessed during the frontend architecture phase.
  redirects: async () => [],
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
