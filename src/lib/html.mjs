const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Екранує текст із даних перед вставкою в HTML. */
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => map[c]);

/** Підставляє значення: fill('Get {app}', { app: 'Lamore' }). */
export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (m, key) => values[key] ?? m);

/** Збирає список у HTML. */
export const each = (list, render) => (list ?? []).map(render).join('');
