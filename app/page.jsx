import Hero from '@/components/home/Hero';
import Process from '@/components/home/Process';
import Gallery from '@/components/home/Gallery';
import SectionHead from '@/components/SectionHead';
import ProductCards from '@/components/ProductCards';
import FeatureBand from '@/components/FeatureBand';
import ContactSection from '@/components/ContactSection';
import { getPage, getSite } from '@/lib/content';

const page = getPage('home');

export const metadata = {
  title: { absolute: page.title },
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const { products, why } = page;
  return (
    <>
      <Hero hero={page.hero} />
      <Process process={page.process} />
      <section className="section cream" id="products">
        <div className="wrap">
          <SectionHead eyebrow={products.eyebrow} title={products.heading} copy={products.text} />
          <ProductCards items={products.items} />
        </div>
      </section>
      <Gallery gallery={page.gallery} />
      <FeatureBand id="why" eyebrow={why.eyebrow} heading={why.heading} text={why.text} items={why.items} closing={why.closing} />
      <ContactSection content={page.contact} site={getSite()} formId="home" />
    </>
  );
}
