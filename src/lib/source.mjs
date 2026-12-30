// Єдине місце, звідки сайт бере програми й документи.
// Щоб підключити CMS або базу даних, змініть тільки ці дві функції:
// вони мають повертати дані тієї ж форми, що й файли в data/.
//
//   export async function getProducts() {
//     const res = await fetch(process.env.CMS_URL + '/products');
//     return res.json();
//   }

import products from '../../data/products.mjs';

export async function getProducts() {
  return products;
}

export async function getLegal(slug) {
  return (await import(`../../data/legal/${slug}.mjs`)).default;
}
