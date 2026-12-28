// Dev-only layout probe: prints per-element box metrics for the tightest screens
// so spacing can be tuned against real numbers instead of guesses.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/opt/appjet/browser/node_modules/playwright');
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, '..', 'dist');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

const server = http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = path.join(DIST, p === '/' ? 'index.html' : p);
    let info = await stat(file).catch(() => null);
    if (!info) { file = path.join(DIST, 'index.html'); info = await stat(file); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch (e) { res.writeHead(500); res.end(String(e)); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/?export=1`;

const browser = await chromium.launch({
  executablePath: '/opt/appjet/browser-binaries/chromium-1234/chrome-linux64/chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
});
const page = await (await browser.newContext({ viewport: { width: 2560, height: 1600 } })).newPage();
await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate(async () => { await document.fonts.ready; });
await page.waitForTimeout(300);

const out = await page.evaluate(() => {
  const brief = (el) => {
    const b = el.getBoundingClientRect();
    return { tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 34), h: Math.round(b.height), bottom: Math.round(b.bottom), top: Math.round(b.top) };
  };
  const res = {};
  const phones = [...document.querySelectorAll('.phone')];
  const targets = { 0: 'login', 2: 'home', 3: 'services', 4: 'application', 9: 'profile', 10: 'adminLogin' };
  phones.forEach((p, i) => {
    const key = targets[i];
    if (!key) return;
    const s = p.querySelector('.scr');
    const sr = s.getBoundingClientRect();
    const dk = p.querySelector('.dock');
    const host = p.querySelector('.al-login') || s.querySelector('.body') || s;
    const kids = [...host.children].filter((c) => !c.classList.contains('sbar') && !c.classList.contains('dock') && !c.classList.contains('screen-fade'));
    res[key] = {
      frameTop: Math.round(sr.top), frameBottom: Math.round(sr.bottom),
      dockTop: dk ? Math.round(dk.getBoundingClientRect().top) : null,
      scrollH: host ? host.scrollHeight : null,
      children: kids.map(brief),
      inner: key === 'login' && kids[1] ? [...kids[1].children].map(brief) : undefined,
      sheetKids: key === 'login' && kids[1] && kids[1].children[1] ? [...kids[1].children[1].children].map(brief) : undefined,
    };
  });
  const dash = document.querySelector('#adminDash');
  if (dash) {
    const shell = dash.querySelector('.adm-scr');
    res.adminDash = { h: dash.offsetHeight, scroller: shell ? { scrollH: shell.scrollHeight, clientH: shell.clientHeight } : null,
      main: [...dash.querySelectorAll('.adm-main > *')].map(brief).slice(0, 12) };
  }
  return res;
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
server.close();
