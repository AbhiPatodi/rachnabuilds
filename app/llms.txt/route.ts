import { prisma } from '@/lib/prisma';
import { services } from '@/content/services';
import { storyStores } from '@/content/work/stores';

/* /llms.txt: a plain-text map of the site for AI tools. The first paragraph
   is fixed wording; the lists come from the site's own content, so new
   services, work pages and blog posts appear here by themselves. */
export const revalidate = 3600;

const SITE = 'https://rachnabuilds.com';
const strip = (t: string) => t.replace(/ \| Rachna Builds$/, '');

export async function GET() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true, publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: 'desc' },
    select: { slug: true, title: true },
  });

  const lines = [
    '# Rachna Builds',
    '',
    '> Rachna Builds is the Shopify studio of Rachna Jain: Shopify conversion optimisation and store development. It builds new Shopify stores, fixes stores that get visitors but few orders, moves stores to Shopify and makes slow stores faster. 50+ stores, 4+ years.',
    '',
    '## Services',
    `- [All Shopify services](${SITE}/services)`,
    ...services.map(s => `- [${strip(s.title)}](${SITE}/services/${s.slug})`),
    '',
    '## Work',
    `- [Shopify stores we have built and fixed](${SITE}/work)`,
    ...storyStores.map(s => `- [${s.story!.title}](${SITE}/work/${s.slug})`),
    '',
    '## Free tools',
    `- [Free Shopify store review](${SITE}/free-audit)`,
    `- [Free Shopify speed checker](${SITE}/tools/pagespeed)`,
    `- [50-point Shopify CRO checklist](${SITE}/tools/cro-checklist)`,
    '',
    '## Guides for store owners',
    ...posts.map(p => `- [${p.title}](${SITE}/blog/${p.slug})`),
    '',
    '## Contact',
    `- [Contact](${SITE}/contact)`,
    `- [Start a project](${SITE}/start)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
