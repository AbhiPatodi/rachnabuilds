import type { Metadata } from 'next';
import { faqFromMarkdown, faqSchema } from '@/lib/seo';
import { JsonLd } from '@/app/components/JsonLd';
import FreeAuditClient from './FreeAuditClient';
import SiteNav from '@/app/components/SiteNav';
import SiteFooter from '@/app/components/SiteFooter';
import Markdown, { markdownStyles } from '@/app/components/Markdown';
import { FREE_AUDIT_GUIDE } from '@/content/freeAuditGuide';
import { pageDate } from '@/lib/pageDates';

export const metadata: Metadata = {
  title: 'Free Shopify Store Review: See What to Fix First | Rachna Builds',
  description: 'Send your store link and get a free review: what stops shoppers, on which page, and what to fix first. No login needed. Or check it yourself.',
  alternates: {
    canonical: 'https://rachnabuilds.com/free-audit',
  },
  openGraph: {
    title: 'Free Shopify Store Review: See What to Fix First',
    description: 'Send your store link and get a free review: what stops shoppers, on which page, and what to fix first. No login needed. Or check it yourself.',
    url: 'https://rachnabuilds.com/free-audit',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Free Store Audit — Rachna Builds' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Shopify Store Review: See What to Fix First',
    description: 'Send your store link and get a free review: what stops shoppers, on which page, and what to fix first. No login needed. Or check it yourself.',
    images: ['/og-image.png'],
  },
};

export default function FreeAuditPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqFromMarkdown(FREE_AUDIT_GUIDE))} />
      <SiteNav />
      <FreeAuditClient>
        <style>{`.audit-guide { max-width: 760px; margin: 0 auto; padding: 48px max(20px, env(safe-area-inset-left, 0px)) 8px; } .audit-guide .md > h2:first-child { font-size: clamp(24px, 3.5vw, 32px); margin-top: 0; } ${markdownStyles}`}</style>
        <section className="audit-guide" aria-label="About the free store review">
          <Markdown text={FREE_AUDIT_GUIDE} />
        </section>
      </FreeAuditClient>
      <SiteFooter updated={pageDate('/free-audit')} />
    </>
  );
}
