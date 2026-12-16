'use client';

import { useEffect } from 'react';
import { foundVia, VIA_COOKIE } from '@/lib/foundVia';

/** Remembers, for this visit only, how the visitor reached the site. Shows nothing. */
export function FoundVia() {
  useEffect(() => {
    try {
      if (/^\/(admin|portal)/.test(location.pathname)) return;
      if (document.cookie.split('; ').some((c) => c.startsWith(`${VIA_COOKIE}=`))) return;
      const via = foundVia(document.referrer, location.search, location.hostname);
      document.cookie = `${VIA_COOKIE}=${via}; path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    } catch {
      // Never get in the way of the page.
    }
  }, []);
  return null;
}
