/**
 * Crop the mobile first-view strip from each landing-page image.
 *
 * Phone layout (below 768px): the photo is a band
 *   height = clamp(6.5rem, 28vw, 8rem)
 *   object-fit: cover; object-position: center 32%
 * This script uses a 390px-wide viewport, where that band is 109.2px tall,
 * and writes the same visible rectangle as WebP.
 *
 * Re-run after replacing a first-view image:
 *   node ./scripts/crop-mobile-fv.mjs
 * `npm run build` runs this after the responsive WebP step.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const manifestPath = path.join(root, 'src/data/lpImageManifest.json');
const mobileManifestPath = path.join(root, 'src/data/fvMobileManifest.json');
const outDir = path.join(publicDir, 'images/opt/fv-mobile');

const VIEW_W = 390;
const VIEW_H = Math.min(128, Math.max(104, VIEW_W * 0.28));
const POS_X = 0.5;
const POS_Y = 0.32;
const WIDTHS = [480, 960];

function cropRect(imgW, imgH) {
  const scale = Math.max(VIEW_W / imgW, VIEW_H / imgH);
  const visW = Math.min(imgW, VIEW_W / scale);
  const visH = Math.min(imgH, VIEW_H / scale);
  const left = Math.max(0, (imgW - visW) * POS_X);
  const top = Math.max(0, (imgH - visH) * POS_Y);
  return {
    left: Math.round(left),
    top: Math.round(top),
    width: Math.max(1, Math.round(visW)),
    height: Math.max(1, Math.round(visH)),
  };
}

function sourceFile(entry, key) {
  const variants = [...(entry.variants ?? [])].sort((a, b) => b.width - a.width);
  const candidate = variants[0]?.src || entry.src || key;
  const file = path.join(publicDir, candidate.replace(/^\//, ''));
  if (fs.existsSync(file)) return file;
  const original = path.join(publicDir, key.replace(/^\//, ''));
  return fs.existsSync(original) ? original : null;
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const mobile = {};
const skipped = [];

for (const [key, entry] of Object.entries(manifest)) {
  const file = sourceFile(entry, key);
  if (!file) {
    skipped.push(key);
    continue;
  }
  const image = sharp(file);
  const meta = await image.metadata();
  if (!meta.width || !meta.height) {
    skipped.push(key);
    continue;
  }
  const rect = cropRect(meta.width, meta.height);
  if (rect.left + rect.width > meta.width) rect.width = meta.width - rect.left;
  if (rect.top + rect.height > meta.height) rect.height = meta.height - rect.top;
  const base = path.basename(key).replace(/\.[^.]+$/, '');
  const variants = [];
  for (const width of WIDTHS) {
    const target = Math.min(width, rect.width);
    if (variants.some((item) => item.width === target)) continue;
    const name = `${base}-${target}.webp`;
    const dest = path.join(outDir, name);
    await sharp(file)
      .extract(rect)
      .resize({ width: target, withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(dest);
    variants.push({ src: `/images/opt/fv-mobile/${name}`, width: target });
  }
  mobile[key] = {
    width: variants[0].width,
    height: Math.round((rect.height / rect.width) * variants[0].width),
    variants,
  };
}

fs.writeFileSync(mobileManifestPath, `${JSON.stringify(mobile, null, 2)}\n`);
console.log(`fv-mobile crops: ${Object.keys(mobile).length}, skipped: ${skipped.length}`);
if (skipped.length) console.log(skipped.join('\n'));
