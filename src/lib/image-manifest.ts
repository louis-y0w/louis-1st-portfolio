import fs from "node:fs";
import path from "node:path";

export type ImageManifest = Record<string, string>;

const EXT = /^(.+)\.(png|jpe?g|webp|avif)$/i;
const PREFERENCE = ["avif", "webp", "jpg", "jpeg", "png"];

/**
 * Server-only. Scans public/images for photos. A file named `<id>.<ext>`
 * replaces the placeholder for image `<id>` automatically.
 */
export function getImageManifest(): ImageManifest {
  const dir = path.join(process.cwd(), "public", "images");
  const manifest: ImageManifest = {};
  if (!fs.existsSync(dir)) return manifest;

  for (const file of fs.readdirSync(dir)) {
    const match = file.match(EXT);
    if (!match) continue;
    const [, id, ext] = match;
    const current = manifest[id];
    if (current) {
      const currentExt = current.split(".").pop()!.toLowerCase();
      if (PREFERENCE.indexOf(ext.toLowerCase()) > PREFERENCE.indexOf(currentExt)) continue;
    }
    manifest[id] = `/images/${encodeURIComponent(file)}`;
  }
  return manifest;
}
