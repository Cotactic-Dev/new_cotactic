import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same URL shape as the old WordPress site (/about-us/, /en/).
  trailingSlash: true,
  images: {
    // Blog covers and article images are served by the WordPress CMS.
    remotePatterns: [{ protocol: "https", hostname: "cotactic.com", pathname: "/wp-content/uploads/**" }],
  },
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
