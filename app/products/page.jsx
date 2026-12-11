import PageHero from '@/components/PageHero';
import ProductCards, { toCards } from '@/components/ProductCards';
import CtaBand from '@/components/CtaBand';
import { getPage, getProducts } from '@/lib/content';

const page = getPage('products');

export const metadata = { title: 'Products', alternates: { canonical: '/products/' } };

export default function ProductsPage() {
  const products = getProducts();
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        heading={page.heroHeading}
        text={page.text}
        image={page.heroImage}
        imageAlt="Slate stone surface"
        tag={`${products.length} stone collections`}
      />
      <section className="section">
        <div className="wrap"><ProductCards items={toCards(products)} columns={3} /></div>
      </section>
      <CtaBand eyebrow="Not sure where to start?" heading="Tell us about your space and we’ll help you choose the right stone." />
    </>
  );
}
