import Image from 'next/image';
import { scrollSecs, techIds, type Store } from '@/content/work/stores';
import { Country } from './Flag';
import { pickTech } from '@/content/work/tech';

/* Store card: the full home-page picture scrolls inside a browser frame on
   hover (by itself on phones, via LiveTiles). Stores with a story open their
   own page; the rest open the live store. */
/* home.webp files are 1800 px wide captures of a 1440 px page: height = homeH x 1.25 */
const shotH = (h: number) => Math.round(h * 1800 / 1440);

export function StoreCard({ s, lineLinks = false }: { s: Store; lineLinks?: boolean }) {
  const own = !!s.story;
  const href = own ? `/work/${s.slug}` : s.url;
  const host = s.url.replace(/^https?:\/\/(www\.)?/, '');
  const ext = own ? {} : { target: '_blank', rel: 'noopener noreferrer' };
  // A link can't sit inside a link. When the line carries its own link
  // (on /work), the card becomes a box and its "Read the story" link is
  // stretched over the whole card, with the line's link on top.
  const at = lineLinks && s.line && s.lineLink ? s.line.indexOf(s.lineLink.words) : -1;
  if (at >= 0 && s.line && s.lineLink) {
    const { words, href: to } = s.lineLink;
    return (
      <div className="c-card c-card--box">
        <Shot s={s} host={host} />
        <div className="c-card-meta">
          <b>{s.name}</b>
          <span>{s.sells}{s.country && <> · <Country name={s.country} /></>}</span>
          <span className="c-card-line">{s.line.slice(0, at)}<a className="c-card-line-link" href={to}>{words}</a>{s.line.slice(at + words.length)}</span>
          <MiniLogos slug={s.slug} />
          <a className="c-card-go c-card-stretch" href={href} {...ext}>{own ? 'Read the story →' : 'Visit the live store ↗'}</a>
        </div>
      </div>
    );
  }
  return (
    <a className="c-card" href={href} {...ext}>
      <Shot s={s} host={host} />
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

function Shot({ s, host }: { s: Store; host: string }) {
  return (
      <div className="c-scrollshot">
        <div className="c-scrollshot-bar" aria-hidden="true"><i /><i /><i /><em>{host}</em></div>
        <div className="c-scrollshot-view">
          {/* Phone-sized copies (the originals are 1800 px wide). Width and
              height are the original file's, so the box never jumps. On a
              phone the card is ~92% wide, but '60vw' picks the 640 px copy,
              which is still about 1.7 pixels per screen pixel: sharp, and a
              fifth lighter than the 750 px one. */}
          <Image src={`/work/${s.slug}/home.webp`} alt={`${s.name} home page`} loading="lazy"
            width={1800} height={shotH(s.homeH)} sizes="(max-width: 760px) 60vw, (max-width: 1000px) 46vw, 600px"
            style={{ ['--dur' as string]: `${scrollSecs(s.homeH)}s` }} />
        </div>
      </div>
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
