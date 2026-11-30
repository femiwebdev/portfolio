// Converts raw design uploads into web-ready WebP, and derives the portrait,
// favicon and social assets from the source photo. Re-run after adding work:
//   npm run images
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'assets/source');
const out = path.join(root, 'public');

const slug = (f) =>
  path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

await mkdir(path.join(out, 'design'), { recursive: true });

// `npm run images -- --portrait` skips the design batch (originals may live elsewhere)
const portraitOnly = process.argv.includes('--portrait');

for (const f of portraitOnly ? [] : await readdir(path.join(src, 'work'))) {
  if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
  const input = path.join(src, 'work', f);
  const dest = path.join(out, 'design', `${slug(f)}.webp`);
  const info = await sharp(input)
    .rotate()
    .resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(dest);
  console.log(`design/${slug(f)}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}

const portrait = path.join(src, 'portrait.webp');
const meta = await sharp(portrait).metadata();
await sharp(portrait).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(out, 'me.webp'));
// face crop for the favicon / apple icon (face sits in the top-centre of the frame)
const face = {
  left: Math.round(meta.width * 0.38),
  top: Math.round(meta.height * 0.02),
  width: Math.round(meta.width * 0.24),
  height: Math.round(meta.width * 0.24),
};
await sharp(portrait).extract(face).resize(512, 512).png().toFile(path.join(root, 'app/icon.png'));
await sharp(portrait).extract(face).resize(180, 180).png().toFile(path.join(root, 'app/apple-icon.png'));
console.log(`me.webp + icons from ${meta.width}x${meta.height}`);

// Night portrait: monochrome, except the green LED light under the sofa, which
// keeps its colour. It is the one light source the whole site is built around.
{
  const { data, info } = await sharp(portrait)
    .resize({ width: 1600, withoutEnlargement: true })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // slightly lifted, contrasty luminance
    let l = 0.3 * r + 0.59 * g + 0.11 * b;
    l = Math.max(0, Math.min(255, (l - 128) * 1.18 + 122));
    // how much this pixel is "LED green": green clearly above red and blue
    const green = Math.max(0, Math.min(1, (g - Math.max(r, b) - 18) / 60));
    px[i] = Math.round(l * (1 - green) + r * green);
    px[i + 1] = Math.round(l * (1 - green) + Math.min(255, g * 1.08) * green);
    px[i + 2] = Math.round(l * (1 - green) + b * green);
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 3 } })
    .webp({ quality: 84 })
    .toFile(path.join(out, 'me-night.webp'));
  console.log(`me-night.webp  ${info.width}x${info.height}`);
}
