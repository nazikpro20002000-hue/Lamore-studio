import { esc, each } from '../lib/html.mjs';
import { icon, img, status, downloadButton, productCard, contacts, wordmark, forApp } from '../components/ui.mjs';

export function home(c) {
  const { t } = c;
  const f = c.products.find((p) => p.slug === c.cfg.featured) ?? c.products[0];
  const shots = f.gallery ?? [];
  const wide = shots.find((s) => s.wide);

  return {
    path: '',
    title: t.home.metaTitle,
    description: t.home.lead,
    jsonLd: { '@context': 'https://schema.org', '@type': 'Organization', name: c.cfg.brand, url: c.origin + c.url('') },
    body: `
<section class="hero"${f.heroImage || f.cover ? ` style="--cover:url('${esc(c.asset(f.heroImage || f.cover))}')"` : ''}>
  <div class="glass hero-panel">
    <h1>${esc(c.cfg.brand)}</h1>
    <p>${t.home.lead}</p>
    <div class="row">
      ${downloadButton(c, f, t.cta.download)}
      <a class="btn" ${c.link(`apps/${f.slug}`)}>${t.cta.more}</a>
    </div>
  </div>
</section>

<section class="wrap present">
  <div class="present-text">
    ${f.logo ? img(c, f.logo, '', 'class="logo"') : ''}
    ${wordmark(f, 'h2')}
    ${status(c, f)}
    <p>${esc(c.l(f.description ?? f.short))}</p>
    <a class="btn" ${c.link(`apps/${f.slug}`)}>${t.cta.more}${icon('arrow')}</a>
  </div>
  <div class="devices">
    ${wide ? `<div class="tablet">${img(c, wide.image, `${f.name}: ${c.l(wide.name)}`)}</div>` : ''}
    ${f.phoneScreen ? `<div class="phone">${img(c, f.phoneScreen, f.name)}</div>` : ''}
  </div>
</section>

${f.advantages ? `<section class="wrap">
  <h2>${forApp(c, t.home.whyTitle)}</h2>
  <div class="panel grid4">${each(f.advantages, (a) => `
    <div class="card adv"><span class="tile">${icon(a.icon)}</span><h3>${esc(c.l(a.title))}</h3><p>${esc(c.l(a.text))}</p></div>`)}
  </div>
</section>` : ''}

<section class="wrap split">
  <div>
    <h2>${t.home.appsTitle}</h2>
    <div class="panel shelf">${each(c.products, (p) => productCard(c, p))}</div>
  </div>
  <div class="side">
    <div><h2>${t.home.nextTitle}</h2>
    <div class="panel pad"><p>${forApp(c, t.home.nextText)}</p><a class="btn" ${c.link('apps')}>${t.cta.allApps}</a></div></div>
    <div id="contact"><h2>${t.home.contactTitle}</h2>
    <div class="panel pad"><p>${t.home.contactText}</p>${contacts(c)}</div></div>
  </div>
</section>`,
  };
}
