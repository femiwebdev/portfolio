// npm run screens -- <url> <name> [width] [height] [targets...]
//
// Opens <url> in headless Chrome at width x height, then for each target scrolls and
// saves a viewport screenshot to assets/source/screens/<name>-<n>.png. A target is a
// number (scroll to that y), "s<i>" (scroll the i-th <section> to the top), or "all"
// (every <section>). Then `npm run images -- --screens` makes the web copies.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { sleep, withPage } from './chrome.mjs';

const [url, name, w = '1440', h = '900', ...targets] = process.argv.slice(2);
if (!url || !name) {
  console.error('usage: npm run screens -- <url> <name> [width] [height] [targets...]');
  process.exit(1);
}

const out = path.resolve(import.meta.dirname, '../assets/source/screens');
await mkdir(out, { recursive: true });

await withPage(async ({ send, run }) => {
  const mobile = Number(w) < 768;
  await send('Emulation.setDeviceMetricsOverride', {
    width: Number(w),
    height: Number(h),
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
  await send('Page.navigate', { url });
  await sleep(6000); // load, fonts, entrance animations

  const ys = [];
  for (const t of targets.length ? targets : ['0']) {
    if (t === 'all') {
      const n = await run(`document.querySelectorAll('section').length`);
      for (let i = 0; i < n; i++) ys.push(`s${i}`);
    } else ys.push(t);
  }

  let n = 0;
  for (const t of ys) {
    const y = t.startsWith('s')
      ? await run(
          `(() => { const s = document.querySelectorAll('section')[${Number(t.slice(1))}]; return s ? s.getBoundingClientRect().top + scrollY : 0 })()`,
        )
      : Number(t);
    // scroll in steps so scroll-triggered reveals fire on the way down
    await run(`(async () => { const to = ${y}; for (let p = scrollY; Math.abs(to - p) > 1; ) {
      p += Math.sign(to - p) * Math.min(400, Math.abs(to - p)); scrollTo(0, p);
      await new Promise(r => setTimeout(r, 60)); } })()`);
    await sleep(1600);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    const file = path.join(out, `${name}-${++n}.png`);
    await writeFile(file, Buffer.from(data, 'base64'));
    console.log(`${path.basename(file)}  (${t} → y=${Math.round(y)})`);
  }
});
