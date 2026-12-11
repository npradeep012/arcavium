import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/playfair-display/500.css';
import '@/styles/globals.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { getSite } from '@/lib/content';

const site = getSite();

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.legalName, template: '%s | Arcavium Natural Stones' },
  description: site.description,
  icons: { icon: site.logoSquare },
  openGraph: { type: 'website', siteName: site.legalName, images: [site.ogImage] },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#0e625b' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header site={site} />
        <main id="main">{children}</main>
        <Footer site={site} />
        <Reveal />
      </body>
    </html>
  );
}
