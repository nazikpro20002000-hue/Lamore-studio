import { each } from '../lib/html.mjs';
import { productCard, nextCard } from '../components/ui.mjs';

export const apps = (c) => ({
  path: 'apps',
  title: c.t.apps.title,
  description: `${c.t.apps.lead} ${c.products.map((p) => p.name).join(', ')}.`,
  body: `
<section class="wrap first">
  <h1>${c.t.apps.title}</h1>
  <p class="lead">${c.t.apps.lead}</p>
  <div class="panel shelf">${each(c.products, (p) => productCard(c, p))}${nextCard(c)}</div>
</section>`,
});
