// Дрібні спільні компоненти: іконки, кнопки, картка програми, контакти.
import { esc, each, fill } from '../lib/html.mjs';

const paths = {
  home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  about: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
  contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  ruler: '<path d="M4 16L16 4l4 4L8 20z"/><path d="M8 12l2 2M11 9l2 2M14 6l2 2"/>',
  tiles: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9.3h16M4 14.6h16M10 4v5.3M15 9.3v5.3M9 14.6V20"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  export: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v7h14v-7"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  line: '<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.6"/><circle cx="19" cy="5" r="1.6"/>',
  rect: '<rect x="4" y="6" width="16" height="12"/>',
  circle: '<circle cx="12" cy="12" r="8"/>',
  snap: '<rect x="4" y="4" width="16" height="16"/><path d="M12 4v16M4 12h16"/>',
  undo: '<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5 5 0 0 1 0 10h-3"/>',
  clear: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  phone: '<path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
};

export const icon = (name) =>
  `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${paths[name] ?? paths.apps}</svg>`;

export const img = (c, src, alt = '', attrs = '') =>
  `<img src="${esc(c.asset(src))}" alt="${esc(alt)}" ${c.size(src)} loading="lazy" decoding="async" ${attrs}>`;

export const status = (c, p) =>
  `<span class="status ${c.status(p)}">${c.t.status[c.status(p)]}</span>`;

/** Кнопка завантаження: Google Play, якщо є посилання, інакше блок про реліз. */
export const downloadButton = (c, p, label) =>
  p.playUrl
    ? `<a class="btn main" href="${esc(p.playUrl)}" target="_blank" rel="noopener">${icon('play')}${label ?? c.t.cta.getPlay}</a>`
    : `<a class="btn main" ${c.link(`apps/${p.slug}`, 'download')}>${icon('clock')}${label ?? c.t.cta.soonPlay}</a>`;

export const productCard = (c, p) => `
  <article class="card app">
    ${p.cover ? img(c, p.cover, '', 'class="cover"') : ''}
    <div class="app-in">
      ${img(c, p.icon, '', 'class="app-icon"')}
      <div><h3>${esc(p.name)}</h3><p class="cat">${esc(c.l(p.category))}</p></div>
      ${status(c, p)}
      <p class="wide">${esc(c.l(p.short))}</p>
      <a class="btn dark wide" ${c.link(`apps/${p.slug}`)} aria-label="${esc(c.t.cta.view)}: ${esc(p.name)}">${c.t.cta.view}${icon('arrow')}</a>
    </div>
  </article>`;

/** Порожня комірка каталогу для майбутньої програми. */
export const nextCard = (c) => `
  <article class="next"><span class="plus">${icon('plus')}</span><h3>${c.t.apps.nextName}</h3><p>${c.t.apps.nextText}</p></article>`;

const contactKinds = {
  email: ['contact', (v) => `mailto:${v}`],
  phone: ['phone', (v) => `tel:${v.replace(/[^\d+]/g, '')}`],
  telegram: ['link'], instagram: ['link'], youtube: ['link'], googlePlay: ['play'],
};

export function contacts(c) {
  const rows = Object.entries(c.cfg.contacts).filter(([k, v]) => v && contactKinds[k]);
  if (!rows.length) return `<p class="panel note">${c.t.contact.empty}</p>`;
  return `<div class="contacts">${each(rows, ([k, v]) => {
    const [ic, to] = contactKinds[k];
    return `<a class="card contact" href="${esc(to ? to(v) : v)}"${to ? '' : ' target="_blank" rel="noopener"'}>
      <span class="tile">${icon(ic)}</span><b>${c.t.contact[k]}</b><span>${esc(v.replace(/^https?:\/\/(www\.)?/, ''))}</span></a>`;
  })}</div>`;
}

/** Назва програми: рукописна, якщо так задано в даних. */
export const wordmark = (p, tag = 'h1') =>
  `<${tag} class="${p.handwrittenName ? 'hand' : ''}">${esc(p.name)}</${tag}>`;

export const forApp = (c, text) => {
  const f = c.products.find((p) => p.slug === c.cfg.featured) ?? c.products[0];
  return esc(fill(text, { app: f.name, brand: c.cfg.brand }));
};
