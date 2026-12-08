// npm run cv [-- <url>]
// Prints the /cv page to public/cv.pdf (A4, no margins: the page sets its own).
// Start the site first (npm run dev, or npm run build && npm start). Default URL: http://localhost:3000/cv
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { sleep, withPage } from './chrome.mjs';

const url = process.argv[2] ?? 'http://localhost:3000/cv';
const out = path.resolve(import.meta.dirname, '../public/cv.pdf');

await withPage(async ({ send, run }) => {
  await send('Page.navigate', { url });
  await sleep(4000); // fonts
  const ok = await run(`Boolean(document.querySelector('.cv-sheet'))`);
  if (!ok) throw new Error(`No CV found at ${url}. Is the site running?`);
  const { data } = await send('Page.printToPDF', {
    paperWidth: 8.27, // A4, inches
    paperHeight: 11.69,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    printBackground: true,
  });
  await writeFile(out, Buffer.from(data, 'base64'));
  console.log(`public/cv.pdf  ${(Buffer.byteLength(data, 'base64') / 1024).toFixed(0)}KB  from ${url}`);
});
