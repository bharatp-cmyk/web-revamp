// Builds links that work on staging (with a base path) and on the live domain.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export function url(path = '/'): string {
  if (!path) return BASE + '/';
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  if (path.startsWith('#')) return BASE + '/' + path;
  return BASE + (path.startsWith('/') ? path : '/' + path);
}
export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
// Titles: wrap words in *stars* to colour them, e.g. "Two ways to *work with us*."
export const acc = (t = ''): string => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/_([^_]+)_/g, '<em class="v">$1</em>').replace(/\n/g, '<br>');
