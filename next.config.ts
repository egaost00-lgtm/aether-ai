import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/portfolio/auracare",
        destination: "/portfolio",
        permanent: true,
      },
      {
        source: "/client-portal",
        destination: "/signup",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;