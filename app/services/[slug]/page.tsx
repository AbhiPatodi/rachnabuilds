import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { StudioRoot, StudioHeader, StudioFooter, ReceiptEdge } from '../../components/studio/Shell';
import { StoreCard } from '../../components/studio/StoreCard';
import { services, getService } from '@/content/services';
import { getStore } from '@/content/work/stores';
import { pageMeta, ogImageFor, faqSchema, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '../../components/JsonLd';
import { pageDate } from '@/lib/pageDates';

export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ path: `/services/${s.slug}`, title: s.title, description: s.description, image: ogImageFor('services', s.slug), imageAlt: s.name });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const proof = s.proof.map(p => getStore(p)).filter(st => st?.story);
  const others = services.filter(o => o.slug !== s.slug);

  return (
    <StudioRoot flag={false}>
      <JsonLd data={[faqSchema(s.faq), breadcrumbSchema([['Services', '/services'], [s.name, `/services/${s.slug}`]])]} />
      <section className="c-hero c-pagehero">
        <StudioHeader />
        <p className="c-kicker"><span>(Service +{s.n})</span></p>
        <h1 className="c-h1">{s.h1 ?? s.name}</h1>
        <p className="c-pagehero-sub">{s.intro}</p>
        <ReceiptEdge fill="#FAF4DF" />
      </section>

      <div className="c-story">
        <article className="c-story-text">
          <section style={{ padding: 0 }}>
            <h2>{s.headings?.forWho ?? 'Who it is for'}</h2>
            <ul>{s.forWho.map(f => <li key={f}>{f}</li>)}</ul>
          </section>
          <section style={{ padding: 0 }}>
            <h2>{s.headings?.includes ?? 'What is included'}</h2>
            {s.includes.map(i => (<div key={i.h} className="c-inc"><h3>{i.h}</h3><p>{i.p}</p></div>))}
          </section>
          {s.builds && (
            <section style={{ padding: 0 }}>
              <h2>{s.builds.heading}</h2>
              <p>{s.builds.lead}</p>
              <div className="c-table-wrap">
                <table className="c-table">
                  <thead><tr><th scope="col">Store</th><th scope="col">What the owner came with</th><th scope="col">What we built</th><th scope="col">When</th></tr></thead>
                  <tbody>
                    {s.builds.rows.map(r => (
                      <tr key={r.slug}><th scope="row"><a href={`/work/${r.slug}`}>{r.store}</a></th><td>{r.brought}</td><td>{r.built}</td><td>{r.when}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>{s.builds.after}</p>
            </section>
          )}
          {s.moves && (
            <section style={{ padding: 0 }}>
              <h2>{s.moves.heading}</h2>
              <p>{s.moves.lead}</p>
              <div className="c-table-wrap">
                <table className="c-table">
                  <thead><tr><th scope="col">What</th><th scope="col">What happens</th></tr></thead>
                  <tbody>
                    {s.moves.rows.map(r => (
                      <tr key={r.item}><th scope="row">{r.item}</th><td>{r.what}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p><a href={s.moves.link.href} style={{ textDecoration: 'underline' }}>{s.moves.link.text} →</a></p>
            </section>
          )}
          {s.example && (
            <section style={{ padding: 0 }}>
              <h2>{s.example.heading}</h2>
              <p>{s.example.p}</p>
              <p><a href={s.example.link.href} style={{ textDecoration: 'underline' }}>{s.example.link.text} →</a></p>
            </section>
          )}
          {s.howLong && (
            <section style={{ padding: 0 }}>
              <h2>{s.howLong.heading}</h2>
              <p>{s.howLong.p}</p>
            </section>
          )}
          <section style={{ padding: 0 }}>
            <h2>{s.headings?.steps ?? 'How it works'}</h2>
            <ol className="c-steps">{s.steps.map(st => <li key={st.h}><b>{st.h}.</b> {st.p}</li>)}</ol>
          </section>
          <section style={{ padding: 0 }}>
            <h2>{s.headings?.faq ?? 'Questions'}</h2>
            <div className="c-faq-list">
              {s.faq.map(f => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
            </div>
          </section>
          <p style={{ marginTop: 36 }}><a className="c-btn c-btn-yellow c-btn-big" href="/start">Start a project →</a></p>
        </article>
        <aside className="c-story-side">
          <p className="c-label">{s.proofLabel ?? 'Stores where we did this'}</p>
          {proof.map(st => <StoreCard key={st!.slug} s={st!} />)}
        </aside>
      </div>

      <section className="c-svc-more">
        <p className="c-label">Other services</p>
        <div className="c-svc-more-row">
          {others.map(o => <a key={o.slug} className="c-btn c-btn-dark" href={`/services/${o.slug}`}>{o.name} →</a>)}
        </div>
      </section>

      <StudioFooter updated={pageDate(`/services/${s.slug}`)} />
    </StudioRoot>
  );
}
