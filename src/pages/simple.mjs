import { esc, each, fill } from '../lib/html.mjs';
import { icon, img, contacts, forApp } from '../components/ui.mjs';

export function about(c) {
  const d = c.cfg.developer;
  const bio = c.l(d.bio);
  const city = c.l(d.city);
  return {
    path: 'about',
    title: c.t.about.title,
    description: c.t.about.metaDescription,
    body: `
<section class="wrap first">
  <h1>${c.t.about.title}</h1>
  <p class="lead">${forApp(c, c.t.about.lead)}</p>
  ${d.name ? `<h2>${c.t.about.developer}</h2>
  <div class="panel pad person">
    ${d.photo ? img(c, d.photo, d.name, 'class="avatar"') : `<span class="avatar">${esc(d.name[0])}</span>`}
    <div><h3>${esc(d.name)}</h3><p>${forApp(c, c.t.about.role)}${city ? `, ${esc(city)}` : ''}</p>${bio ? `<p>${esc(bio)}</p>` : ''}</div>
    <a class="btn" ${c.link('contact')}>${c.t.nav.contact}</a>
  </div>` : ''}
  <h2>${c.t.about.principlesTitle}</h2>
  <div class="panel grid3">${each(c.t.about.principles, ([title, text], i) =>
    `<div class="card adv"><span class="tile">${icon(['pencil', 'ruler', 'lock'][i])}</span><h3>${title}</h3><p>${text}</p></div>`)}
  </div>
</section>`,
  };
}

export const contact = (c) => ({
  path: 'contact',
  title: c.t.contact.title,
  description: c.t.contact.metaDescription,
  body: `
<section class="wrap first">
  <h1>${c.t.contact.title}</h1>
  <p class="lead">${c.t.contact.lead}</p>
  ${contacts(c)}
</section>`,
});

export const notFound = (c) => ({
  path: '404',
  noindex: true,
  title: c.t.notFound.title,
  description: c.t.notFound.text,
  body: `
<section class="wrap first">
  <h1>${c.t.notFound.title}</h1>
  <p class="lead">${fill(c.t.notFound.text, {})}</p>
  <a class="btn main" ${c.link('apps')}>${c.t.cta.allApps}</a>
</section>`,
});
