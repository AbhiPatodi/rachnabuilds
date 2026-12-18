'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

type Sub = { href: string; label: string; note: string };
type Link = { href: string; label: string; sub?: Sub[]; all?: string };

const LINKS: Link[] = [
  { href: '/work', label: 'Work' },
  {
    href: '/services', label: 'Services', all: 'All services',
    sub: [
      { href: '/services/new-shopify-store', label: 'New Shopify store', note: 'Built around your products' },
      { href: '/services/fix-shopify-store', label: 'Fix a store that does not sell', note: 'Find and fix what stops the order' },
      { href: '/services/move-to-shopify', label: 'Move to Shopify', note: 'Without losing products or links' },
      { href: '/services/shopify-speed', label: 'Speed work', note: 'A faster store on phones' },
    ],
  },
  { href: '/blog', label: 'Blog' },
  {
    href: '/tools', label: 'Free tools', all: 'All free tools',
    sub: [
      { href: '/free-audit', label: 'Free store review', note: 'We look at your store and send notes' },
      { href: '/tools/cro-checklist', label: 'CRO checklist', note: 'Check your own store, step by step' },
      { href: '/tools/pagespeed', label: 'Store speed check', note: 'See how fast your store loads' },
    ],
  },
  { href: '/free-audit', label: 'Free review' },
];

/* Studio header: links with drop-down menus on computers, a full-screen menu on phones. */
export function StudioNav() {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const path = usePathname();

  useEffect(() => { setOpen(false); setDd(null); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);
  useEffect(() => {
    if (!dd) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDd(null); };
    const onDown = (e: MouseEvent) => { if (!navRef.current?.contains(e.target as Node)) setDd(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); };
  }, [dd]);

  const here = (h: string) => !!path?.startsWith(h);
  const enter = (k: string) => { if (closeT.current) clearTimeout(closeT.current); setDd(k); };
  const leave = () => { closeT.current = setTimeout(() => setDd(null), 180); };

  return (
    <header className="c-top">
      <a href="/" aria-label="Rachna Builds home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/branding/rachna-builds-wordmark-white.svg" alt="Rachna Builds" className="c-logo" />
      </a>
      <nav className="c-links" aria-label="Main" ref={navRef}>
        {LINKS.map(l => !l.sub
          ? <a key={l.label} href={l.href} aria-current={here(l.href) ? 'page' : undefined}>{l.label}</a>
          : (
            <div key={l.label} className={`c-dd${dd === l.label ? ' is-open' : ''}`} onMouseEnter={() => enter(l.label)} onMouseLeave={leave}>
              <a href={l.href} aria-current={here(l.href) ? 'page' : undefined}>{l.label}</a>
              <button type="button" className="c-dd-btn" aria-expanded={dd === l.label} aria-controls={`dd-${l.label}`}
                aria-label={`${l.label} menu`} onClick={() => setDd(dd === l.label ? null : l.label)}>
                <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <div id={`dd-${l.label}`} className="c-dd-panel" hidden={dd !== l.label}>
                {l.sub.map(s => (
                  <a key={s.href} href={s.href} aria-current={path === s.href ? 'page' : undefined}>
                    <b>{s.label}</b><span>{s.note}</span>
                  </a>
                ))}
                <a className="c-dd-all" href={l.href}>{l.all} →</a>
              </div>
            </div>
          ))}
      </nav>
      <div className="c-top-right">
        <a className="c-btn c-btn-yellow" href="/start">Start a project</a>
        <button type="button" className="c-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="c-menu" onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
      <div id="c-menu" className={`c-menu${open ? ' is-open' : ''}`} hidden={!open}>
        {LINKS.filter((l, i, a) => a.findIndex(x => x.href === l.href) === i).map(l => (
          <div key={l.label} className="c-menu-group">
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            {l.sub && (
              <div className="c-menu-sub">
                {l.sub.map(s => <a key={s.href} href={s.href} onClick={() => setOpen(false)}>{s.label}</a>)}
              </div>
            )}
          </div>
        ))}
        <a className="c-btn c-btn-yellow c-btn-big" href="/start" onClick={() => setOpen(false)}>Start a project →</a>
      </div>
    </header>
  );
}
