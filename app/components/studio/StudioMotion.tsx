'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
// GSAP is loaded after the page is up (dynamic import), so it is not in the
// first JavaScript a phone has to download and run.
type Gsap = typeof import('gsap').default;
type ST = typeof import('gsap/ScrollTrigger').ScrollTrigger;

/* Site-wide motion for public pages (GSAP + ScrollTrigger).
   - Hero: staggered rise on load.
   - Anything below the fold in REVEAL rises in as it scrolls into view.
   - Big numbers count up once.
   Content above the fold is never hidden, so nothing flashes; reduced-motion
   visitors get no animation at all. */
const SKIP = ['/admin', '/admin-login', '/portal', '/report', '/training', '/start'];
const REVEAL = [
  '.c-label', '.c-h2', '.c-big', '.c-proof > *', '.c-card', '.c-svc', '.c-svc-card', '.c-slip',
  '.c-faq-list details', '.c-steps li', '.c-inc li', '.c-story-text > section', '.c-story-side > *',
  '.c-phones', '.c-scrollshot', '.c-found', '.c-next', '.c-head-row', '.c-pagehero-sub',
  '.blog-card', '.tools-card', '.cta-card', '.sidebar-card', '.contact-form-card', '.cwv-card',
  '.post-content > h2', '.post-content > table', '.post-content > figure',
].join(',');

export function StudioMotion() {
  const path = usePathname() ?? '';
  useEffect(() => {
    if (SKIP.some(p => path.startsWith(p))) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let cleanup = () => {};
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
      if (!cancelled) cleanup = run(g.default, st.ScrollTrigger);
    });
    return () => { cancelled = true; cleanup(); };
  }, [path]);
  return null;
}

function run(gsap: Gsap, ScrollTrigger: ST) {
    gsap.registerPlugin(ScrollTrigger);
    let pending: HTMLElement[] = [];
    let raf = 0;
    let check = () => {};
    let onScroll = () => {};

    const ctx = gsap.context(() => {
      // hero intro
      // The main heading only rises; it is never hidden, so it shows on the
      // first paint (it is the largest thing on the first screen).
      gsap.from('.c-hero > .c-h1', { y: 36, duration: 0.8, ease: 'power3.out', delay: 0.05, clearProps: 'transform' });
      const hero = gsap.utils.toArray<HTMLElement>('.c-hero > .c-kicker, .c-hero-row > *, .c-hero-tools li');
      if (hero.length) {
        gsap.from(hero, { y: 36, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, delay: 0.05, clearProps: 'transform,opacity,visibility' });
      }
      gsap.from('.c-tag', { rotate: 0, scale: 0.6, autoAlpha: 0, duration: 0.9, ease: 'back.out(2)', delay: 0.5, clearProps: 'all' });

      // scroll reveals, only for things not yet on screen (outermost match only)
      const vh = window.innerHeight;
      const all = gsap.utils.toArray<HTMLElement>(REVEAL);
      const items = all.filter(el => el.getBoundingClientRect().top > vh * 0.92 && !all.some(o => o !== el && o.contains(el)));
      gsap.set(items, { y: 44, autoAlpha: 0 });
      // reveal anything that has reached the viewport, or been scrolled past
      // (jump links / End key skip straight over items, so check every frame)
      pending = items;
      check = () => {
        raf = 0;
        if (!pending.length) return;
        const limit = window.innerHeight * 0.94;
        const show = pending.filter(el => el.getBoundingClientRect().top < limit);
        if (!show.length) return;
        pending = pending.filter(el => !show.includes(el));
        gsap.to(show, { y: 0, autoAlpha: 1, duration: 0.75, ease: 'power3.out', stagger: Math.min(0.08, 0.5 / show.length), clearProps: 'transform,opacity,visibility' });
      };
      onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();

      // picture cards: slight parallax on the screenshot inside
      gsap.utils.toArray<HTMLElement>('.c-work-grid .c-card').forEach(card => {
        const shot = card.querySelector('.c-scrollshot-view, img');
        if (!shot) return;
        gsap.fromTo(shot, { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      // count-up numbers in the proof row ("100%", "10+")
      gsap.utils.toArray<HTMLElement>('.c-proof b').forEach(b => {
        const m = b.textContent?.match(/^(\d+)(.*)$/);
        if (!m) return;
        const end = +m[1], rest = m[2], o = { v: 0 };
        ScrollTrigger.create({
          trigger: b, start: 'top 90%', once: true,
          onEnter: () => gsap.to(o, { v: end, duration: 1.2, ease: 'power2.out', onUpdate: () => { b.textContent = `${Math.round(o.v)}${rest}`; } }),
        });
      });

      // big section headings: gentle skew-in as they scroll
      gsap.utils.toArray<HTMLElement>('.c-giant').forEach(h => {
        gsap.from(h, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'top 40%', scrub: true } });
      });
    });

    // pictures load late and change page height
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = setTimeout(refresh, 800);
    // the page may already have finished loading by the time GSAP arrives
    if (document.readyState === 'complete') refresh();
    return () => { clearTimeout(t); window.removeEventListener('load', refresh); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); ctx.revert(); };
}
