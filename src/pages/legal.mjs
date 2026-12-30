import { esc, each, fill } from '../lib/html.mjs';
import { icon } from '../components/ui.mjs';
import { getLegal } from '../lib/source.mjs';

export async function legal(c, p) {
  const docs = await getLegal(p.slug);
  return ['privacy', 'terms', 'delete-data'].map((key) => {
    const [title, sections] = docs[key][c.lang] ?? docs[key][c.cfg.languages[0].code];
    const email = c.cfg.contacts.email;
    return {
      path: `apps/${p.slug}/${key}`,
      title: `${p.name}: ${title}`,
      description: sections[0][1][0],
      body: `
<article class="wrap first text">
  <a class="btn" ${c.link(`apps/${p.slug}`)}>${icon('back')}${esc(fill(c.t.legal.back, { app: p.name }))}</a>
  <h1>${esc(title)}</h1>
  <div class="card doc">${each(sections, ([heading, lines]) => {
    const list = lines.filter((x) => x.startsWith('• '));
    return `${heading ? `<h2>${esc(heading)}</h2>` : ''}${list.length ? `<ul>${each(list, (x) => `<li>${esc(x.slice(2))}</li>`)}</ul>` : ''}${each(lines.filter((x) => !x.startsWith('• ')), (x) => `<p>${esc(x)}</p>`)}`;
  })}${email ? `<p><a href="mailto:${esc(email)}">${esc(email)}</a></p>` : ''}</div>
</article>`,
    };
  });
}
