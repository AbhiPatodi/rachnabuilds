import type { Metadata } from 'next';

/* Shared page settings for Google and link previews (task 3b, 19 Dec 2026).
   Every page passes its own path, so og:url always equals the canonical
   address and nothing falls back to the home page. */

export const SITE = 'https://rachnabuilds.com';
export const DEFAULT_OG = `${SITE}/og-image.png`;

type PageMetaInput = {
  path: string;              // '' for home, '/services', ...
  title: string;             // <title>
  description: string;       // meta description
  ogTitle?: string;          // defaults to title
  ogDescription?: string;    // defaults to description
  image?: string;            // defaults to the shared picture
  imageAlt?: string;
  type?: 'website' | 'article';
  extraOg?: Record<string, unknown>;
};

export function pageMeta(p: PageMetaInput): Metadata {
  const url = `${SITE}${p.path}`;
  const ogTitle = p.ogTitle ?? p.title;
  const ogDescription = p.ogDescription ?? p.description;
  const image = p.image ?? DEFAULT_OG;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: 'Rachna Builds',
      type: p.type ?? 'website',
      images: [{ url: image, width: 1200, height: 630, alt: p.imageAlt ?? ogTitle }],
      ...(p.extraOg ?? {}),
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@rachnabuilds',
      title: ogTitle,
      description: ogDescription,
      images: [image],
    },
  };
}

/** Preview picture made from the page's own title (app/og/[kind]/[slug]). */
export const ogImageFor = (kind: 'blog' | 'services' | 'work', slug: string) => `${SITE}/og/${kind}/${slug}`;

export type Faq = { q: string; a: string };

/** Turns visible Markdown into the plain words a visitor reads:
 *  [text](url) -> text, **b** / *i* / `code` markers removed. */
export function plainText(md: string): string {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

/** Reads the "## Common questions" (or "## Questions") section of a page's
 *  Markdown. Each question is a bold line, its answer the lines under it. */
export function faqFromMarkdown(md: string): Faq[] {
  const m = md.match(/^##\s+(?:Common questions|Questions)\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/m);
  if (!m) return [];
  const out: Faq[] = [];
  for (const block of m[1].split(/\n\s*\n/)) {
    const b = block.trim();
    const q = b.match(/^\*\*(.+?)\*\*\s*\n([\s\S]+)$/);
    if (!q) continue;
    out.push({ q: plainText(q[1]), a: plainText(q[2]) });
  }
  return out;
}

export function faqSchema(faq: Faq[]) {
  if (!faq.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Home > Section > Page. Pass [name, path] pairs after Home. */
export function breadcrumbSchema(trail: [string, string][]) {
  const items: [string, string][] = [['Home', ''], ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE}${path}`,
    })),
  };
}

/** Safe JSON for a <script type="application/ld+json"> tag. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
