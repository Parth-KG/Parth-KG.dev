import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      // The root sends visitors to the research page; the two shareable URLs are explicit.
      { source: "/", destination: "/research", permanent: true },
      // The old production URL.
      { source: "/workshop", destination: "/production", permanent: true },
    ];
  },
};

export default nextConfig;
