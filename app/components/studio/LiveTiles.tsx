'use client';
import { useEffect } from 'react';

/* Phones have no hover: the store picture in view scrolls through by itself. */
export function LiveTiles({ fonts }: { fonts?: string }) {
  /* the exit pop-up sits outside the page wrapper: lend it the studio fonts */
  useEffect(() => {
    const cls = (fonts ?? '').split(' ').filter(Boolean);
    document.body.classList.add(...cls);
    return () => document.body.classList.remove(...cls);
  }, [fonts]);
  useEffect(() => {
    if (matchMedia('(hover: hover)').matches) return;
    const io = new IntersectionObserver(
      es => es.forEach(e => e.target.classList.toggle('is-live', e.isIntersecting && e.intersectionRatio > 0.6)),
      { threshold: [0, 0.6, 1] },
    );
    document.querySelectorAll('.c-scrollshot').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
