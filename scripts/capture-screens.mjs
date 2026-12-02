// npm run screens -- <url> <name> [width] [height] [targets...]
//
// Opens <url> in headless Chrome at width x height, then for each target scrolls and
// saves a viewport screenshot to assets/source/screens/<name>-<n>.png. A target is a
// number (scroll to that y), "s<i>" (scroll the i-th <section> to the top), or "all"
// (every <section>). No dependencies: Chrome's DevTools protocol over Node's WebSocket.
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const [url, name, w = '1440', h = '900', ...targets] = process.argv.slice(2);
if (!url || !name) {
  console.error('usage: npm run screens -- <url> <name> [width] [height] [targets...]');
  process.exit(1);
}

const CHROME =
  process.env.CHROME ??
  (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : 'google-chrome');
const out = path.resolve(import.meta.dirname, '../assets/source/screens');
await mkdir(out, { recursive: true });

const port = 9300 + Math.floor(Math.random() * 400);
const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${path.join(tmpdir(), `cap-${port}`)}`,
  'about:blank',
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      target = list.find((t) => t.type === 'page');
    } catch {}
  }
  if (!target) throw new Error('Chrome did not start');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  const run = async (expr) =>
    (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;

  const mobile = Number(w) < 768;
  await send('Emulation.setDeviceMetricsOverride', {
    width: Number(w),
    height: Number(h),
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
  await send('Page.enable');
  await send('Page.navigate', { url });
  await sleep(6000); // load, fonts, entrance animations

  const list = targets.length ? targets : ['0'];
  const ys = [];
  for (const t of list) {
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
  ws.close();
} finally {
  chrome.kill();
}
