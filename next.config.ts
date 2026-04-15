import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.st-note.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "note.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
