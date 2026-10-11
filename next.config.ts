import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      // Earlier names for the engineering page.
      { source: "/workshop", destination: "/engineering", permanent: true },
      { source: "/production", destination: "/engineering", permanent: true },
    ];
  },
};

export default nextConfig;
