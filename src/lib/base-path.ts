// Set by next.config.ts. Empty locally and on Vercel; "/umair-ahmed-portfolio" on GitHub Pages.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes a root-relative path (e.g. "/assets/cv/file.pdf") for plain <a>, <video> and <source> tags, which Next does not rewrite. */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
