import Link from 'next/link';

const pad = (n) => String(n).padStart(2, '0');

/** items: [{ name, kicker, href, image }] */
export default function ProductCards({ items, columns = 4 }) {
  return (
    <div className={`product-grid${columns === 3 ? ' three' : ''}`}>
      {items.map((item, i) => (
        <Link key={item.name} className="product-card" href={item.href}>
          <img src={item.image} alt={`${item.name} stone surface`} loading="lazy" />
          <div className="product-label">
            <span>{pad(i + 1)} · {item.kicker}</span>
            <h3>{item.name}</h3>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Turns data/products.json entries into ProductCards items. */
export const toCards = (products) => products.map((p) => ({ name: p.name, kicker: p.kicker, href: `/products/${p.slug}/`, image: p.card }));
