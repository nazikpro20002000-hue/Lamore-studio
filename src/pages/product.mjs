import { esc, each, fill } from '../lib/html.mjs';
import { icon, img, status, downloadButton, wordmark } from '../components/ui.mjs';

const drawingDemo = (c) => {
  const t = c.t.product;
  const tool = (id, on) => `<button type="button" data-tool="${id}" aria-pressed="${!!on}" aria-label="${t.tools[id]}" title="${t.tools[id]}">${icon(id)}</button>`;
  return `
<section class="wrap">
  <h2>${t.drawTitle}</h2>
  <p class="lead">${t.drawText}</p>
  <div class="editor" data-draw data-unit="${t.unit}">
    <div class="glass tools">${tool('pencil')}${tool('line')}${tool('rect', 1)}${tool('circle')}</div>
    <svg role="img" aria-label="${t.drawField}"></svg>
    <div class="glass dock">
      <button type="button" data-act="snap" aria-pressed="true" aria-label="${t.tools.snap}" title="${t.tools.snap}">${icon('snap')}</button>
      <button type="button" data-act="undo" aria-label="${t.tools.undo}" title="${t.tools.undo}">${icon('undo')}</button>
      <button type="button" data-act="clear" aria-label="${t.tools.clear}" title="${t.tools.clear}">${icon('clear')}</button>
    </div>
    <p class="glass hint">${t.drawKeys}</p>
  </div>
</section>`;
};

export function product(c, p) {
  const t = c.t.product;
  const app = { app: p.name };
  return {
    path: `apps/${p.slug}`,
    title: p.title ?? p.name,
    description: c.l(p.short),
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name,
      description: c.l(p.short), operatingSystem: 'Android', applicationCategory: p.schemaCategory ?? 'UtilitiesApplication',
      image: c.origin + '/assets/' + p.icon, ...(p.version && { softwareVersion: p.version }), ...(p.playUrl && { installUrl: p.playUrl }),
      author: { '@type': 'Person', name: c.cfg.developer.name || c.cfg.brand },
    },
    body: `
<section class="wrap first splash">
  <div class="present-text">
    ${p.logo ? img(c, p.logo, '', 'class="logo"') : img(c, p.icon, '', 'class="app-icon big"')}
    ${wordmark(p)}
    ${p.title ? `<p class="sub">${esc(p.title.replace(/^.*?— /, ''))}</p>` : ''}
    <p>${esc(c.l(p.description ?? p.short))}</p>
    <div class="row">${downloadButton(c, p)}${p.playUrl ? status(c, p) : ''}</div>
  </div>
  ${p.phoneScreen ? `<div class="phone">${img(c, p.phoneScreen, p.name)}</div>` : ''}
</section>

${each(p.features, (f) => `
<section class="wrap feature">
  <div class="phone crop">${img(c, f.image, c.l(f.title))}</div>
  <div><h2>${esc(c.l(f.title))}</h2><p>${esc(c.l(f.text))}</p>
    ${f.points ? `<ul class="chips">${each(c.l(f.points), (x) => `<li>${esc(x)}</li>`)}</ul>` : ''}</div>
</section>`)}

${p.drawingDemo ? drawingDemo(c) : ''}

${p.materials ? `<section class="wrap">
  <h2>${t.materialsTitle}</h2><p class="lead">${t.materialsText}</p>
  <ul class="panel mats">${each(p.materials, (m) => `<li>${img(c, m.image)}<span>${esc(c.l(m.name))}</span></li>`)}</ul>
</section>` : ''}

${p.gallery ? `<section class="wrap" data-gallery>
  <div class="head"><h2>${t.galleryTitle}</h2><div class="row">
    <button type="button" class="sq" data-go="-1" aria-label="${t.prev}">${icon('back')}</button>
    <button type="button" class="sq" data-go="1" aria-label="${t.next}">${icon('arrow')}</button></div></div>
  <div class="panel shots" tabindex="0" role="group" aria-label="${t.galleryTitle}">${each(p.gallery, (s) =>
    `<figure class="${s.wide ? 'wide-shot' : ''}">${img(c, s.image, `${p.name}: ${c.l(s.name)}`)}<figcaption>${esc(c.l(s.name))}</figcaption></figure>`)}</div>
</section>` : ''}

<section class="wrap two">
  ${p.specs ? `<div><h2>${t.specsTitle}</h2>
  <dl class="card specs">${each(p.specs, (s) => `<div><dt>${esc(c.l(s.name))}</dt><dd>${esc(c.l(s.value))}</dd></div>`)}</dl></div>` : ''}
  ${p.faq ? `<div><h2>${t.faqTitle}</h2>
  <div class="panel faq">${each(p.faq, (q, i) => `<details class="card"${i ? '' : ' open'}><summary>${esc(c.l(q.q))}${icon('plus')}</summary><p>${esc(c.l(q.a))}</p></details>`)}</div></div>` : ''}
</section>

<section class="wrap" id="download">
  <div class="panel get">
    ${img(c, p.icon, '', 'class="app-icon big"')}
    <div><h2>${esc(fill(t.downloadTitle, app))}</h2>
      <p>${esc(fill(p.playUrl ? t.downloadReady : t.downloadSoon, app))}</p>
      ${p.playUrl ? downloadButton(c, p) : ''}
      ${p.version ? `<p class="cat">${t.version} ${esc(p.version)}</p>` : ''}</div>
    ${p.legal ? `<div class="docs"><h3>${t.legal}</h3>${each(['privacy', 'terms', 'delete-data'], (d) =>
      `<a ${c.link(`apps/${p.slug}/${d}`)}>${icon('file')}${c.t.legal[d]}</a>`)}</div>` : ''}
  </div>
</section>`,
  };
}
