import { getProducts, getSite } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap() {
  const base = getSite().url;
  const paths = ['/', '/about-us/', '/products/', '/gallery/', '/contact-us/', ...getProducts().map((p) => `/products/${p.slug}/`)];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
