import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
    // Placeholder seeds are stable — keep optimized copies cached long.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
