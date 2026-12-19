import { prisma } from '@/lib/prisma';
import { getService } from '@/content/services';
import { getStore } from '@/content/work/stores';
import { ogCard } from '@/lib/ogCard';

/* /og/blog/<slug>, /og/services/<slug>, /og/work/<slug>: the page's own
   preview picture (lib/seo.ts ogImageFor). Unknown pages get a 404. */
export async function GET(_req: Request, { params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params;
  let title: string | undefined;
  let kicker = '';
  if (kind === 'services') {
    const s = getService(slug);
    title = s?.title.replace(/ \| Rachna Builds$/, '');
    kicker = 'Shopify service';
  } else if (kind === 'work') {
    title = getStore(slug)?.story?.title;
    kicker = 'Our work';
  } else if (kind === 'blog') {
    const p = await prisma.blogPost.findUnique({
      where: { slug, isPublished: true, publishedAt: { lte: new Date() } },
      select: { title: true },
    });
    title = p?.title;
    kicker = 'Guide for store owners';
  }
  if (!title) return new Response('Not found', { status: 404 });
  return ogCard({ kicker, title });
}
