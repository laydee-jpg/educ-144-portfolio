import type { NextConfig } from "next";

// Static export so the portfolio can be hosted free (GitHub Pages, Netlify, Vercel).
// Set NEXT_PUBLIC_BASE_PATH="/repo-name" when hosting under a GitHub Pages sub-path.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
