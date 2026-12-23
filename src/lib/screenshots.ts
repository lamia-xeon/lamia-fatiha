import fs from "node:fs";
import path from "node:path";

// Server-only: any image dropped into public/images/projects/<slug>/ is picked
// up at build time, in file-name order.
export function screenshotsFor(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  if (!fs.existsSync(dir)) return [];
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return fs
    .readdirSync(dir)
    .filter((file) => /\.(png|jpe?g|webp|avif)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `${base}/images/projects/${slug}/${encodeURIComponent(file)}`);
}
