import { scrollSecs, techIds, type Store } from '@/content/work/stores';
import { Country } from './Flag';
import { pickTech } from '@/content/work/tech';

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
        <span>{s.sells}{s.country && <> · <Country name={s.country} /></>}</span>
        {s.line && <span className="c-card-line">{s.line}</span>}
        <MiniLogos slug={s.slug} />
        <span className="c-card-go">{own ? 'Read the story →' : 'Visit the live store ↗'}</span>
      </div>
    </a>
  );
}

/* up to 6 small marks of apps and payments found on the live store */
function MiniLogos({ slug }: { slug: string }) {
  const items = pickTech(techIds(slug)).filter(([id]) => id !== 'shopify').slice(0, 6);
  if (!items.length) return null;
  return (
    <span className="c-mini-logos" aria-label={`Runs on: ${items.map(([, t]) => t.name).join(', ')}`}>
      {items.map(([id, t]) => t.pay
        // eslint-disable-next-line @next/next/no-img-element
        ? <img key={id} src={`/logos/pay/${t.logo}.svg`} alt="" width={26} height={17} title={t.name} />
        : t.png
          // eslint-disable-next-line @next/next/no-img-element
          ? <img key={id} src={`/logos/${t.logo}.png`} alt="" width={17} height={17} title={t.name} />
          : <i key={id} title={t.name} style={{ ['--m' as string]: `url(/logos/${t.logo}.svg)`, ['--c' as string]: t.color ?? '#03200C' } as React.CSSProperties} />)}
    </span>
  );
}
