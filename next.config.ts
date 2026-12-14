import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/assets/videos/stream/v2/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
      {
        source: "/assets/videos/stream/v2/:name.m4s",
        headers: [{ key: "Content-Type", value: "video/iso.segment" }],
      },
      {
        source: "/assets/videos/stream/v2/film.m3u8",
        headers: [{ key: "Content-Type", value: "application/vnd.apple.mpegurl" }],
      },
    ];
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
