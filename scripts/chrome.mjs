// Headless Chrome over the DevTools protocol, with no dependencies (Node's own WebSocket).
// Used by capture-screens.mjs and make-cv.mjs.
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const CHROME =
  process.env.CHROME ??
  (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : 'google-chrome');

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Starts Chrome, hands `fn` a page with send/run helpers, and always shuts Chrome down.
export async function withPage(fn) {
  const port = 9300 + Math.floor(Math.random() * 400);
  const chrome = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${path.join(tmpdir(), `cdp-${port}`)}`,
    'about:blank',
  ]);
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

    await send('Page.enable');
    try {
      return await fn({ send, run });
    } finally {
      ws.close();
    }
  } finally {
    chrome.kill();
  }
}
