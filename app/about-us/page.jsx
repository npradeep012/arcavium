import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import FeatureBand from '@/components/FeatureBand';
import CtaBand from '@/components/CtaBand';
import { getPage, getSite } from '@/lib/content';

const page = getPage('about');

export const metadata = { title: 'About Us', alternates: { canonical: '/about-us/' } };

export default function AboutPage() {
  const site = getSite();
  const guides = [
    ...page.pillars.map((p) => ({ title: p.heading, text: p.text })),
    { title: page.environment.heading, text: page.environment.text },
  ];
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        heading={page.heroHeading}
        text={page.body[0]}
        image={page.heroImage}
        imageAlt="Natural stone tiles finished by Arcavium"
        tag="Markapur, India"
      />

      <section className="section">
        <div className="wrap about-intro">
          <figure className="about-figure">
            <img src={page.images[1]} alt="Natural pebble stones" loading="lazy" />
            <figcaption>&ldquo;{site.tagline}&rdquo;</figcaption>
          </figure>
          <div>
            <SectionHead eyebrow={page.introEyebrow} title={page.introHeading} />
            <div className="prose">
              {page.body.slice(1).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>

      <FeatureBand eyebrow={page.guidesEyebrow} heading={page.guidesHeading} items={guides} />

      <section className="section">
        <div className="wrap people">
          <img src={page.team.image} alt="Arcavium natural stone installation" loading="lazy" />
          <div>
            <p className="eyebrow">{page.peopleEyebrow}</p>
            <h3>{page.team.heading}</h3>
            <p className="section-copy">{page.team.text}</p>
            <h3>{page.global.heading}</h3>
            <p className="section-copy">{page.global.text}</p>
          </div>
        </div>
      </section>

      <CtaBand eyebrow="Work with us" heading="Let’s bring your next project to life in natural stone." label="Contact us" />
    </>
  );
}
