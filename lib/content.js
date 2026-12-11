/**
 * Content access layer. Content lives in data/*.json today.
 * To go dynamic later (database / headless CMS), make these functions async
 * and fetch from your source; pages already call them in one place each.
 */
import site from '@/data/site.json';
import pages from '@/data/pages.json';
import products from '@/data/products.json';

export const getSite = () => site;
export const getPage = (name) => pages[name];
export const getProducts = () => products;
export const getProduct = (slug) => products.find((p) => p.slug === slug);

/** Old Wix URLs -> new URLs. Written to out/.htaccess by scripts/postbuild.js. */
export function getRedirects() {
  const map = { '/home': '/', '/contactus': '/contact-us/' };
  for (const p of products) if (p.oldPath) map[p.oldPath] = `/products/${p.slug}/`;
  return map;
}
