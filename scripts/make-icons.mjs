// Generates the favicon set from one LED "F" (the 5x7 dot-matrix glyph used by
// the site's LED sign): app/icon.svg (modern browsers), app/apple-icon.png
// (180px, iOS home screen), app/favicon.ico (32px + 16px PNGs in an ICO) and
// public/icon-192.png + icon-512.png for the web app manifest.
//   node scripts/make-icons.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const F = ['11111', '10000', '10000', '11110', '10000', '10000', '10000'];

function svg({ pad = 7, glow = true } = {}) {
  // 5x7 grid in a 64x64 square; dots sized so the glyph stays readable at 16px
  const pitch = 7;
  const r = 3.1;
  const w = 5 * pitch;
  const h = 7 * pitch;
  const ox = (64 - w) / 2 + pitch / 2;
  const oy = (64 - h) / 2 + pitch / 2;
  let dots = '';
  F.forEach((row, y) =>
    [...row].forEach((on, x) => {
      const cx = (ox + x * pitch).toFixed(2);
      const cy = (oy + y * pitch).toFixed(2);
      dots += on === '1'
        ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#46f57b"/>`
        : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eceae4" fill-opacity="0.09"/>`;
    }),
  );
  const filter = glow
    ? '<filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>${filter}</defs><rect width="64" height="64" rx="${pad * 2}" fill="#050605"/><g${glow ? ' filter="url(#g)"' : ''}>${dots}</g></svg>`;
}

await writeFile(path.join(root, 'app/icon.svg'), svg());
await sharp(Buffer.from(svg({ pad: 0 }))).resize(180, 180).png().toFile(path.join(root, 'app/apple-icon.png'));
// web app manifest icons (square, no rounded corners: platforms apply their own mask)
for (const s of [192, 512]) {
  await sharp(Buffer.from(svg({ pad: 0 }))).resize(s, s).png().toFile(path.join(root, `public/icon-${s}.png`));
}

// ICO container holding PNG images (supported by every current browser)
const sizes = [32, 16];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(svg({ glow: false }))).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = 6 + 16 * pngs.length;
const entries = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0);
  e.writeUInt8(sizes[i], 1);
  e.writeUInt16LE(1, 4); // colour planes
  e.writeUInt16LE(32, 6); // bits per pixel
  e.writeUInt32LE(png.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
await writeFile(path.join(root, 'app/favicon.ico'), Buffer.concat([header, ...entries, ...pngs]));
console.log('icon.svg, apple-icon.png, favicon.ico, public/icon-192.png, public/icon-512.png');
