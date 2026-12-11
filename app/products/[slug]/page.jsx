import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import Lightbox from '@/components/Lightbox';
import FeatureBand from '@/components/FeatureBand';
import ProductCards, { toCards } from '@/components/ProductCards';
import CtaBand from '@/components/CtaBand';
import { getProduct, getProducts } from '@/lib/content';

// Only the slugs in data/products.json exist; each is pre-rendered at build time.
export const dynamicParams = false;
export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.summary,
    alternates: { canonical: `/products/${slug}/` },
    openGraph: { images: [product.card] },
  };
}

// "Slatestones - Sophisticated. Durable. Naturally Bold." -> "Sophisticated. Durable. Naturally Bold."
const motto = (tagline) => tagline.split(' - ').slice(1).join(' - ') || tagline;

function Detail({ s }) {
  return (
    <article className={`detail${s.table || s.subsections ? ' wide' : ''}`}>
      <h2>{s.heading}</h2>
      {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
      {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
      {s.checklist && <ul className="checks">{s.checklist.map((li) => <li key={li}>{li}</li>)}</ul>}
      {s.subsections && (
        <div className="subsections">
          {s.subsections.map((sub) => (
            <div key={sub.heading}>
              <h3>{sub.heading}</h3>
              {sub.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {sub.list && <ul>{sub.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </div>
          ))}
        </div>
      )}
      {s.table && (
        <div className="table-wrap">
          <table>
            <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {s.table.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  {row.slice(1).map((c) => <td key={c}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.after?.map((p) => <p key={p}>{p}</p>)}
    </article>
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const items = product.items.map((it) => ({ src: it.image, caption: it.name, alt: it.name || product.name }));
  const others = getProducts().filter((p) => p.slug !== slug).slice(0, 4);
  const named = product.items.some((it) => it.name);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Products', href: '/products/' }, { label: product.name }]}
        eyebrow={product.kicker}
        heading={product.title}
        text={product.summary}
        image={product.card}
        imageAlt={`${product.name} surface`}
        tag={motto(product.tagline)}
      />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Overview" title={motto(product.tagline)} copy={product.intro[0]} split />
          <div className="prose-columns">
            {product.intro.slice(1).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <SectionHead
            eyebrow={named ? 'Varieties' : 'Gallery'}
            title={named ? 'Colours & selections' : `${product.name} in detail`}
            copy="Select any image to view it larger. Every natural stone is unique, so tones and veining vary from piece to piece."
          />
          <Lightbox items={items} gridClassName="variant-grid" itemClassName="variant" />
        </div>
      </section>

      {product.features && (
        <FeatureBand eyebrow="Why choose it" heading={product.features.heading} items={product.features.items} />
      )}

      {product.sections.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead eyebrow="Specifications" title="Finishes, care & applications" />
            <div className="detail-grid">
              {product.sections.map((s) => <Detail key={s.heading} s={s} />)}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        eyebrow="Request a quote"
        heading={`Interested in ${product.name.toLowerCase()}?`}
        text="Tell us about your project and our team will help you choose the right stone, size and finish."
      />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Keep exploring" title="More from the collection" />
          <ProductCards items={toCards(others)} />
        </div>
      </section>
    </>
  );
}
