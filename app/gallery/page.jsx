import PageHero from '@/components/PageHero';
import Lightbox from '@/components/Lightbox';
import CtaBand from '@/components/CtaBand';
import { getPage } from '@/lib/content';

const page = getPage('gallery');

export const metadata = { title: 'Gallery', alternates: { canonical: '/gallery/' } };

export default function GalleryPage() {
  const items = page.images.map((src) => ({ src, caption: '', alt: 'Arcavium natural stone project' }));
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        heading={page.heading}
        text={page.subheading}
        image={page.heroImage}
        imageAlt="Natural stone in a finished interior"
        tag={`${items.length} projects & details`}
      />
      <section className="section">
        <div className="wrap"><Lightbox items={items} /></div>
      </section>
      <CtaBand eyebrow="Inspired?" heading="Let’s create a space like this for you." label="Start a project" />
    </>
  );
}
