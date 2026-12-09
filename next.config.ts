import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Set NEXT_BASE_PATH only for the GitHub Pages build (it serves from /My-portfolio-/).
  // Vercel builds with neither variable set, so it serves the site at the domain root.
  basePath: process.env.NEXT_BASE_PATH || undefined,
  output: process.env.NEXT_STATIC_EXPORT ? "export" : undefined,
  trailingSlash: Boolean(process.env.NEXT_STATIC_EXPORT),
  images: { unoptimized: true },
};

export default nextConfig;
