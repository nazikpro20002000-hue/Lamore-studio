# Lamore Studio: сайт програм

Статичний сайт трьома мовами. Зовнішніх пакетів немає, потрібен лише Node 18 або новіший.

## Запуск

```bash
npm run dev     # зібрати й відкрити http://localhost:3000
npm run build   # зібрати в папку dist
```

Після змін у файлах перезапустіть `npm run dev`.

## Де що змінювати

| Що | Файл |
| --- | --- |
| Назва бренду, домен, контакти, інформація про вас | `site.config.mjs` |
| Програми | `data/products.mjs` |
| Зображення | `public/assets/<slug>/` |
| Політика, умови, видалення даних | `data/legal/<slug>.mjs` |
| Тексти меню, кнопок і сторінок | `src/i18n/en.mjs`, `uk.mjs`, `de.mjs` |
| Кольори й вигляд | `public/styles.css`, блок `:root` |

## Реліз Lamore

У `data/products.mjs` вставте посилання в `playUrl`. Статус стане «Available», а всі кнопки поведуть у Google Play.

## Нова програма

1. Покладіть зображення в `public/assets/my-app/`.
2. Додайте в кінець списку в `data/products.mjs`:

```js
{
  slug: 'my-app',
  name: 'My App',
  icon: 'my-app/icon.webp',
  playUrl: '',
  category: { en: 'Tools', uk: 'Інструменти', de: 'Werkzeuge' },
  short: { en: 'What it does.', uk: 'Що вона робить.', de: 'Was sie macht.' },
},
```

Картка, сторінка `/apps/my-app/` і карта сайту з'являться самі. Поля `description`, `phoneScreen`, `features`, `materials`, `gallery`, `specs`, `faq`, `legal` додаткові: приклад є в записі Lamore. Якщо забути поле чи файл, збірка зупиниться й напише, що саме виправити.

## Публікація на Vercel

1. Завантажте папку в репозиторій GitHub.
2. На vercel.com виберіть Add New → Project і цей репозиторій. Налаштування вже є у `vercel.json`.
3. Натисніть Deploy. Свій домен додайте в Settings → Domains і впишіть його в `url` у `site.config.mjs`.

Адреси документів для Play Console:

- `/apps/lamore/privacy/`
- `/apps/lamore/terms/`
- `/apps/lamore/delete-data/`

## Адмін-панель або CMS

Сайт бере дані тільки через `src/lib/source.mjs`. Щоб підключити CMS чи базу, змініть там `getProducts()` і `getLegal()`: вони мають повертати дані тієї ж форми. Зображення з CMS треба зберігати в `public/assets` перед збіркою. Нову збірку після редагування запускає Deploy Hook у Vercel.

## Структура

```
site.config.mjs      бренд, домен, контакти, мови
data/                програми й документи
src/components/      каркас, кнопки, картки, іконки
src/pages/           сторінки
src/i18n/            переклади
src/lib/             джерело даних, допоміжні функції
public/              стилі, скрипт, зображення
build.mjs            збірка
```
