import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev badge sits where the sound button is. Errors still show without it.
  devIndicators: false,
  agentRules: false,
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
