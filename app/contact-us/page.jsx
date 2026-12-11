import ContactSection from '@/components/ContactSection';
import { getPage, getSite } from '@/lib/content';

const page = getPage('contact');

export const metadata = { title: 'Contact Us', alternates: { canonical: '/contact-us/' } };

export default function ContactPage() {
  return <ContactSection content={page} site={getSite()} headingLevel="h1" formId="page" />;
}
