import { ogCard } from '@/lib/ogCard';

/* The shared preview picture. It was linked from every page but the file was
   missing (404) until 19 Dec 2026. */
export const dynamic = 'force-static';

export async function GET() {
  return ogCard({ kicker: 'Shopify studio of Rachna Jain', title: 'Shopify stores that convert — built, fixed, and scaled' });
}
