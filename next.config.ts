import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react", "motion"],
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
