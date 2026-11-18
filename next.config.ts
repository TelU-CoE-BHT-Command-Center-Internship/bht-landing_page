import type { NextConfig } from "next";

// The landing page never calls the BHT-Nexus server: no rewrites and no API proxy.
const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  experimental: { globalNotFound: true },
};

export default nextConfig;
