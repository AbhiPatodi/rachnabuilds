import { scrollSecs, type Store } from '@/content/work/stores';

/* Store card: the full home-page picture scrolls inside a browser frame on
   hover (by itself on phones, via LiveTiles). Stores with a story open their
   own page; the rest open the live store. */
export function StoreCard({ s }: { s: Store }) {
  const own = !!s.story;
  const href = own ? `/work/${s.slug}` : s.url;
  const host = s.url.replace(/^https?:\/\/(www\.)?/, '');
  return (
    <a className="c-card" href={href} {...(own ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
      <div className="c-scrollshot">
        <div className="c-scrollshot-bar" aria-hidden="true"><i /><i /><i /><em>{host}</em></div>
        <div className="c-scrollshot-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/work/${s.slug}/home.webp`} alt={`${s.name} home page`} loading="lazy"
            style={{ ['--dur' as string]: `${scrollSecs(s.homeH)}s` }} />
        </div>
      </div>
      <div className="c-card-meta">
        <b>{s.name}</b>
        <span>{s.sells}{s.country ? ` · ${s.country}` : ''}</span>
        {s.line && <span className="c-card-line">{s.line}</span>}
        <span className="c-card-go">{own ? 'Read the story →' : 'Visit the live store ↗'}</span>
      </div>
    </a>
  );
}
