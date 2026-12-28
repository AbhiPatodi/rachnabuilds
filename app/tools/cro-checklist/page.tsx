import type { Metadata } from 'next';
import { breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/app/components/JsonLd';
import CROChecklistClient from './CROChecklistClient';
import SiteNav from '@/app/components/SiteNav';
import SiteFooter from '@/app/components/SiteFooter';
import { pageDate } from '@/lib/pageDates';

export const metadata: Metadata = {
  title: '50-Point Shopify CRO Checklist | Rachna Builds',
  description: 'The exact 50-point checklist used for every Shopify store audit. Free, emailed to you — homepage, product pages, cart, navigation, and trust signals.',
  alternates: {
    canonical: 'https://rachnabuilds.com/tools/cro-checklist',
  },
  openGraph: {
    title: '50-Point Shopify CRO Checklist',
    description: 'Free checklist covering homepage, product pages, cart & checkout, UX, and trust signals.',
    url: 'https://rachnabuilds.com/tools/cro-checklist',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '50-Point Shopify CRO Checklist — Rachna Builds' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '50-Point Shopify CRO Checklist — Rachna Builds',
    description: 'Free checklist covering homepage, product pages, cart & checkout, UX, and trust signals.',
    images: ['/og-image.png'],
  },
};

export default function CROChecklistPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Free tools', '/tools'], ['50-Point Shopify CRO Checklist', '/tools/cro-checklist']])} />
      <SiteNav />
      <CROChecklistClient />
      <SiteFooter updated={pageDate('/tools/cro-checklist')} />
    </>
  );
}
