import type { NextConfig } from "next";

const localDomain = process.env.LOCAL_DOMAIN;

const nextConfig: NextConfig = {
  allowedDevOrigins: localDomain ? [localDomain] : [],
};

export default nextConfig;