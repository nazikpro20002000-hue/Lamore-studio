// Збирає сайт у папку dist. Зовнішні пакети не потрібні, лише Node 18+.
//   node build.mjs            — зібрати
//   node build.mjs --serve    — зібрати й відкрити на http://localhost:3000
//   node build.mjs --preview  — один index.html з усіма сторінками (папка preview)
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from './site.config.mjs';
import { dictionaries } from './src/i18n/index.mjs';
import { getProducts } from './src/lib/source.mjs';
import { documentHtml, shell } from './src/components/layout.mjs';
import { pages, notFound } from './src/pages/index.mjs';
import { esc } from './src/lib/html.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const preview = process.argv.includes('--preview');
const out = path.join(root, preview ? 'preview' : 'dist');
const main = cfg.languages[0].code;
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = (cfg.url || (host ? `https://${host}` : 'http://localhost:3000')).replace(/\/$/, '');
const build = Date.now().toString(36);

// ── Перевірка даних: помилка в products.mjs зупиняє збірку зі зрозумілим текстом
const products = await getProducts();
const problems = [];
const seen = new Set();
const checkImage = (p, src) => {
  if (src && !existsSync(path.join(root, 'public/assets', src))) problems.push(`${p.slug}: немає файлу public/assets/${src}`);
};
for (const p of products) {
  for (const key of ['slug', 'name', 'icon', 'category', 'short']) if (!p[key]) problems.push(`${p.slug ?? p.name ?? '?'}: не заповнено поле ${key}`);
  if (!/^[a-z0-9-]+$/.test(p.slug ?? '')) problems.push(`${p.slug}: slug може містити лише малі латинські літери, цифри й дефіс`);
  if (seen.has(p.slug)) problems.push(`${p.slug}: такий slug уже є`);
  seen.add(p.slug);
  if (p.playUrl && !p.playUrl.startsWith('https://')) problems.push(`${p.slug}: playUrl має починатися з https://`);
  if (p.legal && !existsSync(path.join(root, `data/legal/${p.slug}.mjs`))) problems.push(`${p.slug}: немає файлу data/legal/${p.slug}.mjs`);
  [p.icon, p.logo, p.cover, p.heroImage, p.phoneScreen].forEach((s) => checkImage(p, s));
  [...(p.features ?? []), ...(p.materials ?? []), ...(p.gallery ?? [])].forEach((x) => checkImage(p, x.image));
}
if (problems.length) {
  console.error('Виправте дані:\n- ' + problems.join('\n- '));
  process.exit(1);
}

// ── Розміри зображень, щоб сторінка не стрибала під час завантаження
const sizes = new Map();
function size(src) {
  if (!sizes.has(src)) {
    const b = readFileSync(path.join(root, 'public/assets', src));
    let wh = null;
    if (b.toString('ascii', 8, 12) === 'WEBP') {
      const kind = b.toString('ascii', 12, 16);
      if (kind === 'VP8X') wh = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
      else if (kind === 'VP8 ') wh = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
      else { const n = b.readUInt32LE(21); wh = [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    } else if (b.toString('ascii', 1, 4) === 'PNG') wh = [b.readUInt32BE(16), b.readUInt32BE(20)];
    sizes.set(src, wh ? `width="${wh[0]}" height="${wh[1]}"` : '');
  }
  return sizes.get(src);
}

function context(lang) {
  const url = (p, l = lang) => '/' + [l === main ? '' : l, p].filter(Boolean).join('/') + (l === main && !p ? '' : '/');
  const route = (p, l = lang) => [l === main && !p ? 'home' : l, ...p.split('/').filter(Boolean)].join('-');
  return {
    cfg, lang, products, origin, build, url, route, size,
    t: dictionaries[lang],
    l: (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value[lang] || value[main] : value ?? ''),
    status: (p) => p.status ?? (p.playUrl ? 'available' : 'soon'),
    asset: (src) => (preview ? 'assets/' : '/assets/') + src,
    link: (p, anchor = '', l = lang) => preview
      ? `href="#${route(p, l)}"${anchor ? ` data-anchor="${anchor}"` : ''}`
      : `href="${url(p, l)}${anchor ? `#${anchor}` : ''}"`,
  };
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(path.join(root, 'public'), out, { recursive: true });

if (preview) {
  const css = await readFile(path.join(root, 'public/styles.css'), 'utf8');
  const js = await readFile(path.join(root, 'public/main.js'), 'utf8');
  let templates = '', first = '';
  for (const { code } of cfg.languages) {
    const c = context(code);
    for (const page of await pages(c)) {
      const html = shell(c, page);
      if (!first) first = html;
      templates += `<template data-route="${c.route(page.path)}" data-lang="${code}" data-title="${esc(page.title)}">${html}</template>\n`;
    }
  }
  await writeFile(path.join(out, 'index.html'), `<!DOCTYPE html>
<html lang="${main}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(cfg.brand)}</title>
<meta name="claude:search" content="Website of an app studio: home page, app catalogue, product page of the landscape design app Lamore, about, contact and legal documents in English, Ukrainian and German. Visitors read about the app, look through screenshots and try a small drawing field. Graphite background, light cards, translucent panels, yellow accent.">
<style>${css}</style></head>
<body><div id="site">${first}</div>
${templates}
<script>${js}</script>
<script>{
  const site = document.getElementById('site');
  const find = (r) => document.querySelector('template[data-route="' + CSS.escape(r) + '"]');
  let anchor = '', shown = 'home';
  site.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    anchor = a.dataset.anchor || '';
    if (a.getAttribute('href') === '#main') { e.preventDefault(); document.getElementById('main').focus(); return; }
    if (location.hash === a.getAttribute('href')) { e.preventDefault(); land(); }
  });
  const land = () => { const el = anchor && document.getElementById(anchor); if (el) el.scrollIntoView(); else scrollTo(0, 0); anchor = ''; };
  const show = () => {
    const t = find(decodeURIComponent(location.hash.slice(1)) || 'home') || find('home');
    if (t.dataset.route === shown) return;
    const swap = () => { shown = t.dataset.route; site.replaceChildren(t.content.cloneNode(true)); document.documentElement.lang = t.dataset.lang; siteMount(site); land(); };
    if (document.startViewTransition) document.startViewTransition(swap); else swap();
  };
  addEventListener('hashchange', show);
  show();
}</script></body></html>`);
  console.log('Готово: preview/index.html');
} else {
  const urls = [];
  for (const { code } of cfg.languages) {
    const c = context(code);
    for (const page of await pages(c)) {
      const dir = path.join(out, c.url(page.path));
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, 'index.html'), documentHtml(c, page));
      urls.push({ loc: c.url(page.path), alt: cfg.languages.map((l) => [l.code, c.url(page.path, l.code)]) });
    }
  }
  const c = context(main);
  await writeFile(path.join(out, '404.html'), documentHtml(c, notFound(c)));
  await writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  await writeFile(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `<url><loc>${origin}${u.loc}</loc>${u.alt.map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${origin}${h}"/>`).join('')}</url>`).join('\n')}
</urlset>\n`);
  console.log(`Готово: ${urls.length} сторінок у dist, адреса ${origin}`);
}

if (process.argv.includes('--serve')) {
  const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff: 'font/woff', xml: 'application/xml', txt: 'text/plain' };
  createServer(async (req, res) => {
    let file = path.join(out, path.normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!file.startsWith(out)) { res.writeHead(403).end(); return; }
    if (!path.extname(file)) file = path.join(file, 'index.html');
    let code = 200;
    if (!existsSync(file)) { file = path.join(out, '404.html'); code = 404; }
    res.writeHead(code, { 'Content-Type': types[path.extname(file).slice(1)] ?? 'application/octet-stream' }).end(await readFile(file));
  }).listen(3000, () => console.log('http://localhost:3000'));
}
