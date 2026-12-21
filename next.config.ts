import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same URL shape as the old WordPress site (/about-us/, /en/).
  trailingSlash: true,
  turbopack: {
    rules: {
      // Only the global stylesheet needs Tailwind; a "*.css" rule would also turn
      // *.module.css into plain CSS and drop their class exports.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
