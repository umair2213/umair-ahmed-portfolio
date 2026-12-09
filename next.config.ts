import type { NextConfig } from "next";

// GitHub Actions sets GITHUB_ACTIONS=true. Only then build a static export.
// GITHUB_REPOSITORY is "owner/repo". A repo named "owner.github.io" is served at the root (no base path),
// any other repo is served from "/<repo>/". Local development and Vercel keep the root and default image optimisation.
const onGitHubPages = process.env.GITHUB_ACTIONS === "true";
const [owner = "", repo = ""] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
const isUserSite = repo.toLowerCase() === `${owner}.github.io`.toLowerCase();
const basePath = onGitHubPages && !isUserSite ? `/${repo}` : "";

const nextConfig: NextConfig = {
  ...(onGitHubPages && { output: "export" as const, basePath }),
  images: {
    formats: ["image/avif", "image/webp"],
    ...(onGitHubPages && { unoptimized: true }),
  },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
