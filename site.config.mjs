// ─────────────────────────────────────────────────────────────
//  ГОЛОВНІ НАЛАШТУВАННЯ САЙТУ
//  Назва бренду, домен, контакти й мови змінюються тільки тут.
// ─────────────────────────────────────────────────────────────

export default {
  // Назва бренду: шапка, підвал, заголовки, SEO
  brand: 'Lamore Studio',

  // Домен без «/» у кінці, наприклад 'https://lamore.app'.
  // Поки порожньо, сайт сам бере адресу проєкту з Vercel.
  url: '',

  // Логотип у шапці (файл лежить у public/assets)
  logo: 'lamore/icon.webp',

  // Продукт, який показано на головному екрані (slug із data/products.mjs)
  featured: 'lamore',

  // Про вас. Порожні рядки на сайті не показуються.
  developer: {
    name: 'Nazar',
    photo: '', // наприклад 'nazar.webp' у public/assets
    city: { en: '', uk: '', de: '' },
    // Кілька речень про себе для сторінки About
    bio: {
      en: 'I develop mobile apps.',
      uk: 'Займаюся розробкою застосунків.',
      de: 'Ich entwickle mobile Apps.',
    },
  },

  // Контакти. Кнопка з'являється, щойно ви вписали значення.
  contacts: {
    email: 'nazikpro20002000@gmail.com', // 'name@example.com'
    phone: '0638220418', // '+380…'
    telegram: '', // 'https://t.me/…'
    instagram: '', // 'https://instagram.com/…'
    youtube: '', // 'https://youtube.com/@…'
    googlePlay: '', // сторінка розробника в Google Play
  },

  // Перша мова є мовою за замовчуванням і відкривається на адресі «/»
  languages: [
    { code: 'en', label: 'English' },
    { code: 'uk', label: 'Українська' },
    { code: 'de', label: 'Deutsch' },
  ],
};
