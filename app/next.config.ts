import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Compat Turbopack + wallet adapter
  serverExternalPackages: ["pino-pretty", "encoding"],
};

export default nextConfig;
