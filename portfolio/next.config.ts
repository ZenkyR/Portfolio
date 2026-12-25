import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: { unoptimized: true, localPatterns: [], remotePatterns: [] },
};

export default nextConfig;
