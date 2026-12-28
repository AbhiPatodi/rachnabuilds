import { studioFonts } from './fonts';
import { StudioNav } from './StudioNav';
import './studio.css';
import { LiveTiles } from './LiveTiles';
import UpdatedLine from '../UpdatedLine';

/* Shared "studio" look (18 Dec 2026 preview): cream page, deep green blocks,
   yellow buttons, Fira Sans Condensed caps + Urbanist. Used by /concept,
   /work and /work/[slug]. */

export const UPWORK = 'https://www.upwork.com/freelancers/~01806f752cdfa1ed0e';
export const INSTAGRAM = 'https://www.instagram.com/rachnabuilds';

export function ReceiptEdge({ fill, flip }: { fill: string; flip?: boolean }) {
  // Torn-receipt edge between sections (our own shape).
  const teeth = Array.from({ length: 48 }, (_, i) => `L${i * 25 + 12.5} 0 L${(i + 1) * 25} 14`).join(' ');
  return (
    <svg className={`c-edge${flip ? ' c-edge-flip' : ''}`} viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 14 ${teeth} L1200 14 Z`} fill={fill} />
    </svg>
  );
}

export function StudioHeader() {
  return <StudioNav />;
}

/** updated: 'YYYY-MM-DD' from lib/pageDates, shown as "Updated D Month YYYY". */
export function StudioFooter({ ask = 'Got a store that should sell more?', updated }: { ask?: string; updated?: string }) {
  return (
    <footer className="c-foot">
      <p className="c-foot-ask">{ask}</p>
      <a className="c-btn c-btn-yellow c-btn-big" href="/start">Start a project →</a>
      <p className="c-foot-raahi">
        Rachna Builds is the Shopify studio of <a href="https://raahilabs.com" target="_blank" rel="noopener noreferrer">RaahiLabs</a>.
      </p>
      <div className="c-foot-links">
        <a href="/work">Work</a><a href="/services">Services</a><a href="/contact">Contact</a><a href="/blog">Blog</a><a href="/tools">Free tools</a><a href="/free-audit">Free store review</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a>
        <a href={UPWORK} target="_blank" rel="noopener noreferrer">Upwork</a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer me">Instagram</a>
      </div>
      <UpdatedLine date={updated} className="c-foot-updated" />
      <p className="c-giant" aria-hidden="true">Rachna Builds<span>.</span></p>
    </footer>
  );
}

export function StudioRoot({ children, flag = true }: { children: React.ReactNode; flag?: boolean }) {
  return (
    <div className={`c-root ${studioFonts}`}>
      {flag && <div className="c-preview-flag">Design preview · not live</div>}
      {children}
      <LiveTiles />
    </div>
  );
}
