// Каркас сторінки: head із SEO, шапка, підвал.
import { esc, each } from '../lib/html.mjs';
import { icon } from './ui.mjs';

const nav = [['home', ''], ['apps', 'apps'], ['about', 'about'], ['contact', 'contact']];

export function shell(c, page) {
  const active = page.path.split('/')[0];
  const links = each(nav, ([key, path]) =>
    `<a ${c.link(path)}${active === path ? ' aria-current="page"' : ''}>${icon(key)}<span>${c.t.nav[key]}</span></a>`);
  const documents = c.products.filter((p) => p.legal);

  return `
<a class="skip" href="#main">${c.t.nav.skip}</a>
<header class="top glass">
  <a class="brand" ${c.link('')}><img src="${esc(c.asset(c.cfg.logo))}" alt="" width="34" height="34"><b>${esc(c.cfg.brand)}</b></a>
  <nav class="menu glass" aria-label="${c.t.nav.menu}">${links}</nav>
  <details class="lang">
    <summary aria-label="${c.t.nav.language}">${icon('globe')}<span>${c.lang.toUpperCase()}</span></summary>
    <div class="glass">${each(c.cfg.languages, (l) =>
      `<a ${c.link(page.path, '', l.code)} lang="${l.code}" hreflang="${l.code}"${l.code === c.lang ? ' aria-current="true"' : ''}>${esc(l.label)}</a>`)}</div>
  </details>
</header>
<main id="main" tabindex="-1">${page.body}</main>
<footer>
  <div class="wrap foot">
    <p><b>${esc(c.cfg.brand)}</b><br>© ${new Date().getFullYear()} ${esc(c.cfg.developer.name || c.cfg.brand)}. ${c.t.footer.rights}</p>
    <div>${each(nav, ([key, path]) => `<a ${c.link(path)}>${c.t.nav[key]}</a>`)}</div>
    ${each(documents, (p) => `<div>${each(['privacy', 'terms', 'delete-data'], (d) =>
      `<a ${c.link(`apps/${p.slug}/${d}`)}>${esc(p.name)}: ${c.t.legal[d]}</a>`)}</div>`)}
  </div>
</footer>`;
}

export function documentHtml(c, page) {
  const title = page.path ? `${page.title} · ${c.cfg.brand}` : `${c.cfg.brand} · ${page.title}`;
  const abs = (lang) => c.origin + c.url(page.path, lang);
  const main = c.cfg.languages[0].code;
  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(c.lang)}">
${each(c.cfg.languages, (l) => `<link rel="alternate" hreflang="${l.code}" href="${abs(l.code)}">\n`)}<link rel="alternate" hreflang="x-default" href="${abs(main)}">
<meta property="og:url" content="${abs(c.lang)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.cfg.brand)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${c.origin}/assets/og.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${c.lang}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#4c4c4c">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="stylesheet" href="/styles.css?v=${c.build}">
<script src="/main.js?v=${c.build}" defer></script>
${page.jsonLd ? `<script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>${shell(c, page)}
</body>
</html>`;
}
