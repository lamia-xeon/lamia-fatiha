// GitHub Pages needs a static export served under /<repository>. The deploy
// workflow sets GITHUB_PAGES=true; local runs and Vercel use the defaults.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/lamia-fatiha" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(pages && { output: "export", trailingSlash: true }),
  basePath,
  images: { unoptimized: pages },
  agentRules: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
