import type { NextConfig } from "next";
import { TREATMENT_SLUGS } from "./lib/seo";

const nextConfig: NextConfig = {
  async redirects() {
    return TREATMENT_SLUGS.map((slug) => ({
      source: `/treatments/${slug}`,
      destination: `/info/${slug}`,
      permanent: true,
    }));
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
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