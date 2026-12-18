'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/tools', label: 'Free tools' },
  { href: '/free-audit', label: 'Free review' },
];

/* Studio header: links on computers, a menu button on phones. */
export function StudioNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);
  const here = (h: string) => (h === '/work' || h === '/services' || h === '/blog' || h === '/tools' || h === '/free-audit') && path?.startsWith(h);

  return (
    <header className="c-top">
      <a href="/" aria-label="Rachna Builds home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/branding/rachna-builds-wordmark-white.svg" alt="Rachna Builds" className="c-logo" />
      </a>
      <nav className="c-links" aria-label="Main">
        {LINKS.map(l => <a key={l.href} href={l.href} aria-current={here(l.href) ? 'page' : undefined}>{l.label}</a>)}
      </nav>
      <div className="c-top-right">
        <a className="c-btn c-btn-yellow" href="/start">Start a project</a>
        <button type="button" className="c-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="c-menu" onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
      <div id="c-menu" className={`c-menu${open ? ' is-open' : ''}`} hidden={!open}>
        {LINKS.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a className="c-btn c-btn-yellow c-btn-big" href="/start" onClick={() => setOpen(false)}>Start a project →</a>
      </div>
    </header>
  );
}
