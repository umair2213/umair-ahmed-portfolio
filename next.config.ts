import type { NextConfig } from "next";

// GitHub Actions sets GITHUB_ACTIONS=true. Only then build a static export served from the project-page path.
// Local development and Vercel keep the root path and their default image optimisation.
const onGitHubPages = process.env.GITHUB_ACTIONS === "true";
const basePath = onGitHubPages ? "/umair-ahmed-portfolio" : "";

const nextConfig: NextConfig = {
  ...(onGitHubPages && { output: "export" as const, basePath }),
  images: {
    formats: ["image/avif", "image/webp"],
    ...(onGitHubPages && { unoptimized: true }),
  },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
