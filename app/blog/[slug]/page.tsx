export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Markdown, { markdownStyles } from "@/app/components/Markdown";
import SiteNav from "@/app/components/SiteNav";
import SiteFooter from "@/app/components/SiteFooter";
import { pageMeta, ogImageFor, faqFromMarkdown, faqSchema, breadcrumbSchema, ldJson } from "@/lib/seo";
import { postDay, longDay } from '@/lib/pageDates';
import { BLOG_SERVICE_LINE } from '@/content/blogServiceLinks';

function formatDate(date: Date | null): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}


/** Short text about the author, shown at the end of every post. */
const AUTHOR_BIO =
  'Rachna Jain builds and fixes Shopify stores. She has worked on more than 50 stores over four years, for brands in India, the UK, France, the US and Australia. She writes these guides from the problems she sees inside real store admins. Rachna Builds is a Shopify Partner.';

/** If the text starts with a "# Heading" line, that is the heading people
 *  see (post.title stays the title for Google and the browser tab). It is
 *  taken out of the body so it never shows twice. */
function splitHeading(text: string, fallback: string): { heading: string; body: string } {
  const m = text.match(/^\s*#\s+([^\n]+)\n+/);
  if (!m) return { heading: fallback, body: text };
  return { heading: m[1].trim(), body: text.slice(m[0].length) };
}

/** Hand-picked "read next" links per post; falls back to shared tags. */
const RELATED: Record<string, string[]> = {
  "shopify-traffic-but-no-sales": ["shopify-conversion-audit-checklist", "reduce-cart-abandonment-shopify", "shopify-speed-benchmarks-2026"],
  "shopify-conversion-audit-checklist": ["shopify-traffic-but-no-sales", "sticky-add-to-cart-shopify", "reduce-cart-abandonment-shopify"],
  "reduce-cart-abandonment-shopify": ["shopify-traffic-but-no-sales", "sticky-add-to-cart-shopify", "shopify-conversion-audit-checklist"],
  "sticky-add-to-cart-shopify": ["shopify-conversion-audit-checklist", "reduce-cart-abandonment-shopify", "shopify-traffic-but-no-sales"],
  "shopify-speed-benchmarks-2026": ["shopify-apps-stop-working-march-2027", "shopify-seo-checklist-2026", "shopify-traffic-but-no-sales"],
  "shopify-seo-checklist-2026": ["shopify-speed-benchmarks-2026", "shopify-conversion-audit-checklist", "woocommerce-vs-shopify-2026"],
  "woocommerce-vs-shopify-2026": ["7-day-shopify-store-build-process", "shopify-seo-checklist-2026", "shopify-speed-benchmarks-2026"],
  "7-day-shopify-store-build-process": ["woocommerce-vs-shopify-2026", "shopify-conversion-audit-checklist", "shopify-speed-benchmarks-2026"],
  "shopify-apps-stop-working-march-2027": ["shopify-speed-benchmarks-2026", "shopify-traffic-but-no-sales", "shopify-conversion-audit-checklist"],
  "shopify-checkout-reached-no-orders": ["reduce-cart-abandonment-shopify", "shopify-traffic-but-no-sales", "meta-purchases-different-from-shopify-orders"],
  "move-woocommerce-to-shopify-google-traffic": ["woocommerce-vs-shopify-2026", "shopify-seo-checklist-2026", "7-day-shopify-store-build-process"],
  "meta-purchases-different-from-shopify-orders": ["shopify-traffic-but-no-sales", "shopify-apps-stop-working-march-2027", "shopify-checkout-reached-no-orders"],
  "shopify-products-in-chatgpt": ["shopify-seo-checklist-2026", "shopify-traffic-but-no-sales", "move-woocommerce-to-shopify-google-traffic"],
};

async function relatedPosts(slug: string, tags: string[]) {
  const live = { isPublished: true, publishedAt: { lte: new Date() } };
  const picked = RELATED[slug] ?? [];
  const chosen = picked.length
    ? await prisma.blogPost.findMany({ where: { ...live, slug: { in: picked } }, select: { slug: true, title: true } })
    : [];
  const ordered = picked.map((s) => chosen.find((p) => p.slug === s)).filter(Boolean) as { slug: string; title: string }[];
  if (ordered.length < 2) {
    const more = await prisma.blogPost.findMany({
      where: { ...live, slug: { notIn: [slug, ...ordered.map((p) => p.slug)] }, ...(tags.length ? { tags: { hasSome: tags } } : {}) },
      orderBy: { publishedAt: "desc" },
      take: 3 - ordered.length,
      select: { slug: true, title: true },
    });
    ordered.push(...more);
  }
  return ordered.slice(0, 3);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug, isPublished: true, publishedAt: { lte: new Date() } },
    select: { title: true, excerpt: true, coverImage: true, publishedAt: true, slug: true },
  });
  if (!post) return {};
  // Posts with their own cover keep it; the rest get a picture made from the title.
  const ogImage = post.coverImage || ogImageFor('blog', post.slug);
  return pageMeta({
    path: `/blog/${post.slug}`,
    title: `${post.title} | Rachna Builds`,
    description: post.excerpt ?? '',
    ogTitle: post.title,
    image: ogImage,
    type: 'article',
    extraOg: { publishedTime: post.publishedAt?.toISOString(), authors: ['Rachna Jain'] },
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    where: { slug, isPublished: true, publishedAt: { lte: new Date() } },
  });

  if (!post) notFound();

  const related = await relatedPosts(post.slug, post.tags);
  const serviceLine = BLOG_SERVICE_LINE[post.slug];
  const { heading, body } = splitHeading(post.content, post.title);
  // The day the post's words last changed (blog_posts.contentUpdatedAt).
  const updated = postDay(post);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt ?? '',
    "image": post.coverImage || ogImageFor('blog', post.slug),
    "datePublished": post.publishedAt?.toISOString() ?? post.createdAt.toISOString(),
    "dateModified": updated,
    "author": { "@type": "Person", "name": "Rachna Jain", "url": `https://rachnabuilds.com/blog/${post.slug}#about-author` },
    "publisher": { "@type": "Person", "name": "Rachna Jain", "url": "https://rachnabuilds.com" },
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://rachnabuilds.com/blog/${post.slug}` },
  };

  // Built from the post's own "Common questions" section, so the words match the page.
  const faq = faqSchema(faqFromMarkdown(body));
  const crumbs = breadcrumbSchema([["Blog", "/blog"], [post.title, `/blog/${post.slug}`]]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faq) }} />}
      <SiteNav />
      <style>{`
        .post-page {
          min-height: 100vh;
          background: var(--bg);
          padding-top: 80px;
        }
        .post-container {
          max-width: 760px;
          margin: 0 auto;
          padding: clamp(40px, 6vw, 80px) clamp(20px, 4vw, 48px) clamp(60px, 8vw, 100px);
        }
        .post-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 32px;
          transition: color .2s;
          text-decoration: none;
        }
        .post-back:hover {
          color: var(--accent);
        }
        .post-back svg {
          width: 14px;
          height: 14px;
          transition: transform .2s;
        }
        .post-back:hover svg {
          transform: translateX(-3px);
        }
        .post-cover {
          width: 100%;
          max-height: 500px;
          object-fit: cover;
          border-radius: var(--radius);
          margin-bottom: 32px;
          border: 1px solid var(--border);
        }
        .post-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }
        .post-tag {
          font-family: var(--mono);
          font-size: 12px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 100px;
          background: var(--accent-dim);
          color: var(--accent);
          border: 1px solid rgba(6,214,160,.2);
          letter-spacing: .06em;
          text-transform: uppercase;
        }
        .post-title {
          font-family: var(--heading);
          font-size: clamp(28px, 5vw, 42px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -.03em;
          color: var(--text);
          margin-bottom: 16px;
        }
        .post-meta {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--text-muted);
          letter-spacing: .06em;
          margin-bottom: 32px;
        }
        .post-author { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
        .post-about {
          margin-top: 48px;
          padding: 20px 22px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          scroll-margin-top: 96px;
        }
        .post-about h2 {
          font-family: var(--mono);
          font-size: 12px;
          letter-spacing: .08em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin: 0 0 8px;
        }
        .post-about p { margin: 0; color: var(--text-secondary); line-height: 1.7; font-size: 15px; }
        .post-service { margin-top: 8px; }
        .post-service p { margin: 0; }
        .post-divider {
          height: 1px;
          background: var(--border);
          margin-bottom: 40px;
        }
        .post-related {
          margin-top: 56px;
          padding-top: 28px;
          border-top: 1px solid var(--border);
        }
        .post-related h2 {
          font-family: var(--mono);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: .08em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 14px;
        }
        .post-related ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .post-related a {
          color: var(--text);
          font-weight: 600;
          text-decoration: underline;
          text-decoration-color: var(--border);
          text-underline-offset: 4px;
        }
        .post-related a:hover {
          color: var(--accent);
          text-decoration-color: var(--accent);
        }
        .cta-card {
          margin-top: 56px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: clamp(28px, 4vw, 48px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .cta-card-text h3 {
          font-family: var(--heading);
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -.02em;
          margin-bottom: 8px;
          color: var(--text);
        }
        .cta-card-text p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 360px;
        }
        .cta-card-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 700;
          padding: 14px 28px;
          background: var(--accent);
          color: var(--bg);
          border-radius: var(--radius-sm);
          text-decoration: none;
          transition: all .3s;
          white-space: nowrap;
          font-family: var(--heading);
        }
        .cta-card-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px var(--accent-glow);
        }
      ${markdownStyles}`}</style>

      <div className="post-page">
        <div className="post-container">
          <Link href="/blog" className="post-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to Blog
          </Link>

          {post.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage}
              alt={post.title}
              className="post-cover"
            />
          )}

          {post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="post-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="post-title">{heading}</h1>

          <div className="post-meta">
            By <a href="#about-author" className="post-author">Rachna Jain</a>
            {' · '}{formatDate(post.publishedAt ?? post.createdAt)}
            {' · '}Updated <time dateTime={updated}>{longDay(updated)}</time>
          </div>

          <div className="post-divider" />

          <Markdown text={body} />

          {serviceLine && (
            <div className="md post-service">
              <p>
                {serviceLine.before}
                <Link href={serviceLine.href}>{serviceLine.words}</Link>
                {serviceLine.after}
              </p>
            </div>
          )}

          <section id="about-author" className="post-about" aria-label="About the author">
            <h2>About the author</h2>
            <p>{AUTHOR_BIO}</p>
          </section>

          {related.length > 0 && (
            <aside className="post-related" aria-label="Related posts">
              <h2>Read next</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/blog/${r.slug}`}>{r.title}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* CTA */}
          <div className="cta-card">
            <div className="cta-card-text">
              <h3>Want to work together?</h3>
              <p>
                Got a Shopify, WordPress, WooCommerce, or Webflow project in mind? Let&apos;s talk — we&apos;d love to help bring your store to life.
              </p>
            </div>
            <Link href="/contact" className="cta-card-btn">
              Get in Touch →
            </Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
