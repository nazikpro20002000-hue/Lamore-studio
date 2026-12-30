// Список сторінок сайту. Нова програма в data/products.mjs додає свої сторінки сама.
import { home } from './home.mjs';
import { apps } from './apps.mjs';
import { about, contact, notFound } from './simple.mjs';
import { product } from './product.mjs';
import { legal } from './legal.mjs';

export async function pages(c) {
  const list = [home(c), apps(c), about(c), contact(c)];
  for (const p of c.products) {
    list.push(product(c, p));
    if (p.legal) list.push(...(await legal(c, p)));
  }
  return list;
}

export { notFound };
