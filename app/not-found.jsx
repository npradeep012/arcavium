import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      heading="This page has moved or no longer exists."
      text="Try one of these instead:"
      actions={(
        <>
          <Link className="button" href="/">Back to home <span aria-hidden="true">↗</span></Link>
          <Link className="text-link" href="/products/">Browse our stones <span aria-hidden="true">→</span></Link>
        </>
      )}
    />
  );
}
