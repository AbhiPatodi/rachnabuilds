import type { Metadata } from 'next';
import Image from 'next/image';
import './components/studio/studio.css';
import { studioFonts } from './components/studio/fonts';
import { StudioHeader, StudioFooter } from './components/studio/Shell';
import { StoreCard } from './components/studio/StoreCard';
import { StudioLogos } from './components/studio/Logos';
import { Country } from './components/studio/Flag';
import { ServiceList } from './components/studio/ServiceList';
import { LiveTiles } from './components/studio/LiveTiles';
import { getStore } from '@/content/work/stores';
import { pageMeta, faqSchema } from '@/lib/seo';
import { JsonLd } from './components/JsonLd';
import { pageDate } from '@/lib/pageDates';

/* Home page, studio design (live 18 Dec 2026). Colour use and fonts inspired
   by a reference the owner liked (deep green blocks, cream page, yellow accent,
   condensed caps). Shapes, words and pictures are our own. Every claim and
   review here is real. The old home (HomeV2Client) is kept, unrouted. */


export const metadata: Metadata = pageMeta({
  path: '',
  title: 'Rachna Builds — Shopify Conversion Optimization & Store Development',
  description: 'Rachna Jain, Shopify conversion specialist and store developer. We fix underperforming stores and build new ones made to convert. 50+ stores, 4+ years.',
  imageAlt: 'Rachna Builds — Shopify & E-Commerce Developer',
});

const UPWORK = 'https://www.upwork.com/freelancers/~01806f752cdfa1ed0e';

const work = ['sage-and-veda', 'the-rising', 'house-of-bling', 'staud'].map(slug => getStore(slug)!);

const SVC_SLUG: Record<string, string> = { '01': 'new-shopify-store', '02': 'fix-shopify-store', '03': 'move-to-shopify', '04': 'shopify-speed' };

const services = [
  { n: '01', name: 'New Shopify store', text: 'A store built around your products, from the theme to the last checkout setting.', items: ['Theme set-up and custom sections', 'Product and collection pages', 'Payments, shipping and taxes', 'Phone-first layouts'] },
  { n: '02', name: 'Fix a store that does not sell', text: 'We go through your store the way a shopper does and fix what stops the order.', items: ['Product page and cart', 'Checkout friction', 'Mobile problems', 'Trust and policy pages'] },
  { n: '03', name: 'Move to Shopify', text: 'From WooCommerce, Wix or another platform, without losing products or links.', items: ['Products and variants', 'Customers and orders', 'Redirects for old links', 'Apps replaced or rebuilt'] },
  { n: '04', name: 'Speed work', text: 'Slow pages lose orders. We find what is slowing yours down and remove it.', items: ['Unused apps and scripts', 'Image sizes', 'Theme code clean-up', 'Before and after test'] },
];

const reviews = [
  { q: "…Rachna is one of the best I've ever worked with. Highly recommended!", job: 'Shopify home and product pages', c: 'Netherlands' },
  { q: 'Rachna sorted out the issue with my Shopify within a day.…', job: 'Shopify and Printify fix', c: 'South Africa' },
  { q: 'Project deadlines were met ahead of schedule, exceeding expectations.…', job: 'Shopify design, web and mobile', c: 'Canada' },
  { q: '…she was highly responsive, knowledgeable on shopify and sorted my website!', job: 'Complete Shopify website', c: 'Australia' },
];

const faq = [
  { q: 'Do you work on stores that are already live?', a: 'Yes. Most of our work is fixing and improving live Shopify stores, as well as building new ones.' },
  { q: 'Where are your clients?', a: 'Clients in 10+ countries, including the US, UK, Canada, Australia, the Netherlands and India.' },
  { q: 'How do we start?', a: 'Tell us about your store on the Start a Project page, or ask for a free store review first.' },
];

function ReceiptEdge({ fill, flip }: { fill: string; flip?: boolean }) {
  // Torn-receipt edge: our own shape for the section change.
  const teeth = Array.from({ length: 48 }, (_, i) => `L${i * 25 + 12.5} 0 L${(i + 1) * 25} 14`).join(' ');
  return (
    <svg className={`c-edge${flip ? ' c-edge-flip' : ''}`} viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 14 ${teeth} L1200 14 Z`} fill={fill} />
    </svg>
  );
}

export default function Home() {
  return (
    <div className={`c-root ${studioFonts}`}>
      <JsonLd data={faqSchema(faq)} />
      {/* Tells Google the site name shown above search results (home page only). */}
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Rachna Builds', url: 'https://rachnabuilds.com/' }} />

      {/* HERO — deep green block, cream condensed caps */}
      <section className="c-hero">
        <StudioHeader />

        <p className="c-kicker c-kicker-partner">
          <span className="c-partner-pill">
            <i aria-hidden="true" className="c-shopify-mark" />
            Shopify Partner
          </span>
        </p>
        <h1 className="c-h1">Stores<br />that sell.</h1>

        <div className="c-hero-row">
          <a className="c-btn c-btn-yellow" href="/start">Start a project →</a>
          <a className="c-meet" href="#about">
            <span><small>Meet the founder</small>Rachna Jain</span>
            {/* Shown at 52 px: send a small copy, not the 1000 x 1500 original. */}
            <Image src="/rachna-about.jpg" alt="Rachna Jain" width={52} height={78} sizes="52px" loading="eager" />
          </a>
          <div className="c-tag" aria-hidden="true">
            <span className="c-tag-hole" />
            Top Rated<br />on Upwork
          </div>
        </div>
        <div className="c-hero-tools">
          <StudioLogos ids={['shopify', 'shoppay', 'razorpay', 'klaviyo', 'judgeme', 'meta', 'whatsapp', 'googleanalytics']} label="The stores we build run on" />
        </div>
        <ReceiptEdge fill="#FAF4DF" />
      </section>

      {/* INTRO — cream */}
      <section className="c-intro" id="about">
        <p className="c-label">Who we are</p>
        <p className="c-big">
          <mark>50+ Shopify stores</mark> built and fixed. We care about one number: orders.
        </p>
        <div className="c-proof">
          <a href={UPWORK} target="_blank" rel="noopener noreferrer"><b>100%</b> Job Success on Upwork</a>
          <a href={UPWORK} target="_blank" rel="noopener noreferrer"><b>Top Rated</b> on Upwork</a>
          <span><b>10+</b> countries</span>
        </div>
      </section>

      {/* WORK — cream, picture cards */}
      <section className="c-work" id="work">
        <div className="c-head-row">
          <h2 className="c-h2">Recent stores.</h2>
          <a className="c-btn c-btn-dark" href="/work">See all work</a>
        </div>
        <div className="c-work-grid">
          {work.map(w => <StoreCard key={w.slug} s={w} />)}
        </div>
      </section>

      {/* SERVICES — green block */}
      <section className="c-services" id="services">
        <ReceiptEdge fill="#204C39" flip />
        <p className="c-label c-label-light">What we do</p>
        <h2 className="c-h2 c-h2-light">What we do.</h2>
        <ServiceList services={services.map(s => ({ ...s, slug: SVC_SLUG[s.n] }))} />
      </section>

      {/* MARQUEE — yellow band */}
      <div className="c-marquee" aria-hidden="true">
        <div className="c-marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>Fewer clicks <i>✦</i> More orders <i>✦</i> Faster pages <i>✦</i> Fewer clicks <i>✦</i> More orders <i>✦</i> Faster pages <i>✦</i>&nbsp;</span>
          ))}
        </div>
      </div>

      {/* REVIEWS — cream, receipt slips */}
      <section className="c-reviews">
        <p className="c-label">Client reviews</p>
        <h2 className="c-h2">In their words.</h2>
        <div className="c-rev-grid">
          {reviews.map((r, i) => (
            <figure key={i} className="c-slip">
              <blockquote>&ldquo;{r.q}&rdquo;</blockquote>
              <figcaption>
                <span>{r.job} · <Country name={r.c} /></span>
                <a href={UPWORK} target="_blank" rel="noopener noreferrer">Read it on Upwork ↗</a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ — brown band */}
      <section className="c-faq">
        <h2 className="c-h2 c-h2-light">Quick answers</h2>
        <div className="c-faq-list">
          {faq.map(f => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>

      <StudioFooter updated={pageDate('')} />
      <LiveTiles />
    </div>
  );
}
