import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Media still lives on the WordPress install while we migrate.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ecct-cancer.com",
        pathname: "/wp-content/uploads/**",
      },
      // YouTube thumbnails for the click-to-play video facade.
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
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
