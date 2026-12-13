/**
 * One-shot image optimizer: converts heavy originals in public/ into slim
 * WebP files sized for their display slots and removes the originals.
 * Jobs: avatar.png -> avatar.webp, founder-portrait.jpg -> founder-portrait.webp.
 * Run by .github/workflows/optimize-avatar.yml. No-ops when only the WebP
 * files exist.
 */
import { existsSync, rmSync, statSync } from "node:fs";
import sharp from "sharp";

const JOBS = [
  { src: "public/avatar.png", out: "public/avatar.webp", maxWidth: 1100 },
  { src: "public/founder-portrait.jpg", out: "public/founder-portrait.webp", maxWidth: 1086 },
];

for (const { src, out, maxWidth } of JOBS) {
  if (!existsSync(src)) {
    console.log(`optimize-avatar: no ${src}, nothing to do.`);
    continue;
  }

  const meta = await sharp(src).metadata();
  const width = Math.min(maxWidth, meta.width ?? maxWidth);

  await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80, alphaQuality: 90 })
    .toFile(out);

  rmSync(src);

  const kb = (statSync(out).size / 1024).toFixed(0);
  console.log(`optimize-avatar: wrote ${out} (${width}px wide, ${kb} KB) and removed ${src}.`);
}
