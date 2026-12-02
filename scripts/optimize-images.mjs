// npm run images                design work + portraits + site screenshots
// npm run images -- --portrait  portraits only
// npm run images -- --screens   site screenshots only (from npm run screens)
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'assets/source');
const out = path.join(root, 'public');

const slug = (f) =>
  path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

await mkdir(path.join(out, 'design'), { recursive: true });

const portraitOnly = process.argv.includes('--portrait');
const screensOnly = process.argv.includes('--screens');

// Site screenshots for case studies: desktop shots at 1600 wide, phone shots (captured at 2x) at 780.
if (!portraitOnly) {
  await mkdir(path.join(out, 'work'), { recursive: true });
  for (const f of await readdir(path.join(src, 'screens')).catch(() => [])) {
    if (!/\.png$/i.test(f)) continue;
    const input = path.join(src, 'screens', f);
    const { width = 0 } = await sharp(input).metadata();
    const dest = path.join(out, 'work', `${slug(f)}.webp`);
    const info = await sharp(input)
      .resize({ width: width < 1000 ? 780 : 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(dest);
    console.log(`work/${slug(f)}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
  }
}
if (screensOnly) process.exit(0);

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
console.log(`me.webp from ${meta.width}x${meta.height}`);

// Night portrait: black and white, but the green LED under the sofa keeps its colour.
{
  const { data, info } = await sharp(portrait)
    .resize({ width: 1600, withoutEnlargement: true })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    let l = 0.3 * r + 0.59 * g + 0.11 * b;
    l = Math.max(0, Math.min(255, (l - 128) * 1.18 + 122));
    // 0..1: how far green beats red and blue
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
