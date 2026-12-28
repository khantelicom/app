// Renders the built presentation canvas in headless Chromium and exports ONE
// high-resolution PNG (public/khan-telecom-presentation.png) for publishing.
import http from 'node:http';
import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/opt/appjet/browser/node_modules/playwright/index.js');

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'public', 'khan-telecom-presentation.png');
const DSF = Number(process.env.DSF || 1.25);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let p = decodeURIComponent(url.pathname);
    let file = path.join(DIST, path.normalize(p));
    if (file !== DIST && !file.startsWith(DIST + path.sep)) {
      res.writeHead(403);
      return res.end();
    }
    let info = await stat(file).catch(() => null);
    if (!info || info.isDirectory()) {
      if (p === '/' || p === '/adminkhan' || !path.extname(p)) {
        file = path.join(DIST, 'index.html');
        info = await stat(file).catch(() => null);
      }
      if (!info) {
        res.writeHead(404);
        return res.end('not found');
      }
    }
    const body = await readFile(file);
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': body.length,
    });
    res.end(body);
  } catch (e) {
    res.writeHead(500);
    res.end(String(e));
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({
  executablePath: '/opt/appjet/browser-binaries/chromium-1234/chrome-linux64/chrome',
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--force-color-profile=srgb',
    '--font-render-hinting=none',
    '--hide-scrollbars',
  ],
});
const ctx = await browser.newContext({
  viewport: { width: 2560, height: 1600 },
  deviceScaleFactor: DSF,
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push('console: ' + m.text());
});
page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));

await page.goto(`${base}/?export=1`, { waitUntil: 'networkidle', timeout: 60000 });
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all(
    [...document.images].map((img) =>
      img.complete && img.naturalWidth > 0
        ? Promise.resolve()
        : new Promise((res) => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
          }),
    ),
  );
});
await page.waitForTimeout(700);

const report = await page.evaluate(() => {
  const de = document.documentElement;
  const phones = [...document.querySelectorAll('.phone')];
  const scr = phones.map((p) => {
    const s = p.querySelector('.scr');
    const r = s.getBoundingClientRect();
    const dk = p.querySelector('.dock');
    const dkTop = dk ? dk.getBoundingClientRect().top : r.bottom;
    // every visible content node that sits inside the dock band or escapes the frame
    const underDock = [...s.querySelectorAll('.body *')]
      .filter((el) => {
        if (el.closest('.dock') || el.closest('.screen-fade')) return false;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        const b = el.getBoundingClientRect();
        if (b.width === 0 || b.height === 0) return false;
        const leaf = el.children.length === 0 && el.textContent.trim().length > 0;
        return leaf && b.bottom > dkTop + 1;
      })
      .map((el) => el.textContent.replace(/\s+/g, ' ').trim().slice(0, 40));
    const outsideX = [...s.querySelectorAll('.body *')]
      .filter((el) => {
        const b = el.getBoundingClientRect();
        if (b.width === 0 || b.height === 0) return false;
        return b.right > r.right + 1 || b.left < r.left - 1;
      })
      .map((el) => el.className || el.tagName);
    const overDockless = !dk;
    const bodyEl = s.querySelector('.body');
    const kids = bodyEl ? [...bodyEl.children] : [];
    const lastBottom = kids.length ? Math.max(...kids.map((k) => k.getBoundingClientRect().bottom)) : null;
    const clearance = lastBottom == null ? null : Math.round(dkTop - lastBottom);
    return {
      clearance,
      dock: !!p.querySelector('.dock'),
      tabs: [...p.querySelectorAll('.dock-item')].map((d) => d.textContent.replace(/\s+/g, ' ').trim()),
      w: Math.round(r.width),
      h: Math.round(r.height),
      scrollH: s.scrollHeight,
      clientH: s.clientHeight,
      underDock: overDockless ? [] : underDock.slice(0, 6),
      outsideX: outsideX.slice(0, 6),
      title: (p.querySelector('.appbar h1')?.textContent || p.querySelector('.pw-nm')?.textContent || '').trim(),
    };
  });
  const adm = document.querySelector('#adminDash');
  const missing = [...document.querySelectorAll('img')].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
  return {
    boardW: document.getElementById('board').offsetWidth,
    boardH: document.getElementById('board').offsetHeight,
    phones: scr,
    adminDash: adm ? { w: adm.offsetWidth, h: adm.offsetHeight } : null,
    fonts: {
      hind: [...document.fonts].some((f) => f.family.includes('Hind Siliguri') && f.status === 'loaded'),
      noto: [...document.fonts].some((f) => f.family.includes('Noto Sans Bengali') && f.status === 'loaded'),
      inter: [...document.fonts].some((f) => f.family.includes('Inter') && f.status === 'loaded'),
      poppins: [...document.fonts].some((f) => f.family.includes('Poppins') && f.status === 'loaded'),
    },
    missingImages: missing,
    text: (de.innerText || '').length,
  };
});

await page.screenshot({ path: OUT, fullPage: true, type: 'png' });
const outStat = await stat(OUT);

console.log(JSON.stringify({ out: OUT, bytes: outStat.size, dsf: DSF, errors, report }, null, 1));

await browser.close();
server.close();
