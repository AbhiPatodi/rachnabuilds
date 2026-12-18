'use client';
import { usePathname } from 'next/navigation';

/* Floating WhatsApp button on public pages (bottom-left; the Tawk chat bubble
   sits bottom-right). Number = settings.whatsapp_number (checked 18 Dec 2026). */
const NUMBER = '919404643510';
const PUBLIC = ['/', '/work', '/services', '/blog', '/tools', '/free-audit', '/contact', '/privacy', '/terms'];

export function WhatsAppFloat() {
  const path = usePathname() ?? '';
  const show = PUBLIC.some(p => (p === '/' ? path === '/' : path === p || path.startsWith(`${p}/`)));
  if (!show) return null;
  const text = encodeURIComponent('Hi Rachna, I found you on rachnabuilds.com and would like to talk about my store.');
  return (
    <a className="wa-float" href={`https://wa.me/${NUMBER}?text=${text}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <i aria-hidden="true" />
      <span>WhatsApp us</span>
    </a>
  );
}
