import type { NextConfig } from "next";
const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isProd ? "/aquatime_dashboard" : "",
  assetPrefix: isProd ? "/aquatime_dashboard/" : "",
  images: {
    unoptimized: true,
  },
};

module.exports = withPWA(nextConfig);
