import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  experimental: {
    // Keep stale route trees out of HMR while moving the archived pages.
    turbopackFileSystemCacheForDev: false,
  },
  async redirects() {
    return [
      {
        source: "/deprecated/resource/deprecated/:path*",
        destination: "/deprecated/:path*",
        permanent: false,
      },
    ];
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
