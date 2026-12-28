import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { StudioRoot, StudioHeader, StudioFooter, ReceiptEdge } from '../../components/studio/Shell';
import { StudioLogos } from '../../components/studio/Logos';
import { getStore, storyStores, scrollSecs, appIds, payIds } from '@/content/work/stores';
import { Country } from '../../components/studio/Flag';
import { pageMeta, ogImageFor, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '../../components/JsonLd';
import { pageDate } from '@/lib/pageDates';

export function generateStaticParams() {
  return storyStores.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getStore(slug);
  if (!s?.story) return {};
  return pageMeta({ path: `/work/${s.slug}`, title: `${s.story.title} | Rachna Builds`, description: s.story.description, image: ogImageFor('work', s.slug), imageAlt: s.story.title });
}

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getStore(slug);
  if (!s?.story) notFound();
  const st = s.story;
  const host = s.url.replace(/^https?:\/\/(www\.)?/, '');
  const others = storyStores.filter(o => o.slug !== s.slug);
  const next = others[(storyStores.findIndex(o => o.slug === s.slug)) % others.length];

  return (
    <StudioRoot flag={false}>
      <JsonLd data={breadcrumbSchema([['Work', '/work'], [s.name, `/work/${s.slug}`]])} />
      <section className="c-hero c-pagehero">
        <StudioHeader />
        <p className="c-kicker"><span>({s.sells}{s.country ? ` · ${s.country}` : ''})</span></p>
        <h1 className="c-h1">{s.name}</h1>
        <p className="c-pagehero-sub">{st.intro}</p>
        <ReceiptEdge fill="#FAF4DF" />
      </section>

      <div className="c-story">
        <article className="c-story-text">
          {st.sections.map(sec => (
            <section key={sec.h} style={{ padding: 0 }}>
              <h2>{sec.h}</h2>
              {sec.p?.map((t, i) => <p key={i}>{t}</p>)}
              {sec.list && <ul>{sec.list.map(li => <li key={li}>{li}</li>)}</ul>}
              {sec.after?.map((t, i) => <p key={`a${i}`}>{t}</p>)}
            </section>
          ))}
          <p style={{ marginTop: 36 }}>
            <a className="c-btn c-btn-yellow c-btn-big" href="/start">Start a project →</a>
          </p>
        </article>

        <aside className="c-story-side">
          <dl className="c-facts">
            <div><dt>Store</dt><dd><a href={s.url} target="_blank" rel="noopener noreferrer">{host} ↗</a></dd></div>
            <div><dt>Sells</dt><dd>{s.sells}</dd></div>
            {s.country && <div><dt>Country</dt><dd><Country name={s.country} /></dd></div>}
            {s.when && <div><dt>Our work</dt><dd>{s.when}</dd></div>}
          </dl>
          <div className="c-frame c-scrollshot">
            <div className="c-scrollshot-bar" aria-hidden="true"><i /><i /><i /><em>{host}</em></div>
            <div className="c-scrollshot-view">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/work/${s.slug}/home.webp`} alt={`${s.name} home page on a computer`} style={{ ['--dur' as string]: `${scrollSecs(s.homeH)}s` }} />
            </div>
          </div>
          <p className="c-cap">Home page on a computer. Hover to scroll through it.</p>
          <div className="c-phones">
            <div>
              <div className="c-phone">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/work/${s.slug}/phone.webp`} alt={`${s.name} home page on a phone`} loading="lazy" />
              </div>
              <p className="c-cap">Home, phone</p>
            </div>
            <div>
              <div className="c-phone">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/work/${s.slug}/phone-product.webp`} alt={`${s.name} product page on a phone`} loading="lazy" />
              </div>
              <p className="c-cap">Product page, phone</p>
            </div>
          </div>
          <div className="c-found">
            <StudioLogos ids={appIds(s.slug)} label="Apps and tools" />
            <StudioLogos ids={payIds(s.slug)} label="Payments" />
            <p className="c-found-note">Found on the live store in November 2026.</p>
          </div>
        </aside>
      </div>

      <div className="c-next">
        <a className="c-btn c-btn-dark" href="/work">← All stores</a>
        {next && <a className="c-btn c-btn-dark" href={`/work/${next.slug}`}>Next: {next.name} →</a>}
      </div>

      <StudioFooter updated={pageDate(`/work/${s.slug}`)} />
    </StudioRoot>
  );
}
