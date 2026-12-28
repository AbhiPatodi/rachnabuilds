import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { StudioRoot, StudioHeader, StudioFooter, ReceiptEdge } from '../components/studio/Shell';
import { services } from '@/content/services';
import { pageDate } from '@/lib/pageDates';

export const metadata: Metadata = pageMeta({
  path: '/services',
  title: 'Shopify services: new stores, fixes, moves and speed | Rachna Builds',
  description: 'What we do on Shopify: build new stores, fix stores that do not sell, move stores to Shopify, and make slow stores faster.',
});

export default function ServicesPage() {
  return (
    <StudioRoot flag={false}>
      <section className="c-hero c-pagehero">
        <StudioHeader />
        <h1 className="c-h1">What we do on Shopify</h1>
        <p className="c-pagehero-sub">Four kinds of work, one goal: a store that turns visitors into orders.</p>
        <ReceiptEdge fill="#FAF4DF" />
      </section>

      <section className="c-svc-grid">
        {services.map(s => (
          <a key={s.slug} className="c-svc-card" href={`/services/${s.slug}`}>
            <span className="c-svc-n">+{s.n}</span>
            <h2 className="c-svc-card-name">{s.name}</h2>
            <p>{s.short}</p>
            <span className="c-card-go">See how it works →</span>
          </a>
        ))}
      </section>

      <StudioFooter updated={pageDate('/services')} />
    </StudioRoot>
  );
}
