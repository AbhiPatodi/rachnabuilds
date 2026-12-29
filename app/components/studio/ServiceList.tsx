'use client';
import { useLayoutEffect, useRef, useState } from 'react';

// GSAP is only needed once someone opens or closes a service, so it is
// fetched then, not with the page.
type Gsap = typeof import('gsap').default;
let gsapLib: Gsap | null = null;
const loadGsap = () => gsapLib ? Promise.resolve(gsapLib) : import('gsap').then(m => (gsapLib = m.default));

/* the state GSAP's set(height, autoAlpha) gave, without GSAP */
function place(el: HTMLElement, isOpen: boolean) {
  el.style.height = isOpen ? 'auto' : '0px';
  el.style.opacity = isOpen ? '1' : '0';
  el.style.visibility = isOpen ? 'inherit' : 'hidden';
}

type Svc = { n: string; name: string; items: string[]; slug: string };

/* Home "What we do" list: one service open at a time; opening one closes the
   other, both animated with GSAP. Works as plain links/text without JS. */
export function ServiceList({ services }: { services: Svc[] }) {
  const [open, setOpen] = useState<string | null>(services[0]?.n ?? null);
  const bodies = useRef<Record<string, HTMLDivElement | null>>({});
  const first = useRef(true);

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const initial = first.current;
    first.current = false;
    if (initial || reduce) {
      for (const s of services) {
        const el = bodies.current[s.n];
        if (!el) continue;
        gsapLib?.killTweensOf(el);
        place(el, s.n === open);
      }
      return;
    }
    let live = true;
    loadGsap().then(gsap => {
      if (!live) return;
      for (const s of services) {
        const el = bodies.current[s.n];
        if (!el) continue;
        const isOpen = s.n === open;
        gsap.killTweensOf(el);
        if (isOpen) {
          gsap.fromTo(el, { height: el.offsetHeight, autoAlpha: 0 }, { height: 'auto', autoAlpha: 1, duration: 0.55, ease: 'power3.out' });
          gsap.from(el.querySelectorAll('li, .c-svc-ctas'), { y: 14, opacity: 0, duration: 0.4, stagger: 0.05, delay: 0.12, ease: 'power2.out' });
        } else if (el.offsetHeight > 0) {
          gsap.to(el, { height: 0, autoAlpha: 0, duration: 0.4, ease: 'power3.inOut' });
        }
      }
    });
    return () => { live = false; };
  }, [open, services]);

  return (
    <div className="c-svc-list">
      {services.map(s => {
        const isOpen = s.n === open;
        return (
          <div key={s.n} className={`c-svc${isOpen ? ' is-open' : ''}`}>
            <h3 className="c-svc-h">
              <button type="button" className="c-svc-toggle" aria-expanded={isOpen} aria-controls={`svc-${s.n}`}
                onClick={() => setOpen(isOpen ? null : s.n)}>
                <span className="c-svc-n">+ {s.n}</span>
                <span className="c-svc-name">{s.name}</span>
                <span className="c-svc-plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={`svc-${s.n}`} className="c-svc-wrap" ref={el => { bodies.current[s.n] = el; }} role="region" aria-label={s.name}>
              <div className="c-svc-body">
                <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
                <div className="c-svc-ctas">
                  <a className="c-btn c-btn-yellow" href={`/services/${s.slug}`} tabIndex={isOpen ? 0 : -1}>How it works →</a>
                  <a className="c-svc-start" href="/start" tabIndex={isOpen ? 0 : -1}>Start a project</a>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
