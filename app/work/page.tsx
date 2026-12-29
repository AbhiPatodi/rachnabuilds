import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { StudioRoot, StudioHeader, StudioFooter, ReceiptEdge } from '../components/studio/Shell';
import { StudioLogos } from '../components/studio/Logos';
import { stores } from '@/content/work/stores';
import { StoreCard as Card } from '../components/studio/StoreCard';
import { pageDate } from '@/lib/pageDates';

export const metadata: Metadata = pageMeta({
  path: '/work',
  title: 'Shopify stores we have built and fixed | Rachna Builds',
  description: 'Real Shopify stores we have built, fixed and moved for brands in the UK, US, Europe and India. See each live store and what we did.',
});

const TOOLS = ['shopify', 'meta', 'whatsapp', 'instagram', 'klaviyo', 'judgeme', 'loox', 'gorgias', 'googleanalytics', 'microsoftclarity', 'razorpay', 'paypal', 'shoppay', 'applepay', 'googlepay', 'klarna'];

export default function WorkPage() {
  const withPage = stores.filter(s => s.story);
  const rest = stores.filter(s => !s.story);
  return (
    <StudioRoot flag={false}>
      <section className="c-hero c-pagehero">
        <StudioHeader />
        <h1 className="c-h1">Shopify stores we have built and fixed</h1>
        <p className="c-pagehero-sub">Real stores, live today. Each picture scrolls through the store; open one to read what we did.</p>
        <ReceiptEdge fill="#FAF4DF" />
      </section>

      <section className="c-work-all" id="work">
        <p className="c-label">Full stories</p>
        <div className="c-work-grid-3" style={{ marginTop: 22 }}>
          {withPage.map(s => <Card key={s.slug} s={s} lineLinks />)}
        </div>
        <p className="c-label c-group-label">More stores we have worked on</p>
        <div className="c-work-grid-3">
          {rest.map(s => <Card key={s.slug} s={s} lineLinks />)}
        </div>
      </section>

      <section className="c-tools-band">
        <StudioLogos ids={TOOLS} label="Tools these stores run on" />
      </section>

      <div className="c-raahi-band">
        Need AI, automation or an app around your store? That is <a href="https://raahilabs.com" target="_blank" rel="noopener noreferrer">RaahiLabs</a>. Rachna Builds is its Shopify studio.
      </div>

      <StudioFooter updated={pageDate('/work')} />
    </StudioRoot>
  );
}
