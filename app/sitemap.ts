import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { storyStores } from '@/content/work/stores'
import { services } from '@/content/services'

// Rebuild at most hourly so published/unpublished blog posts show up without a redeploy.
export const revalidate = 3600

/* The date each page's content last really changed (from git history,
   19 Dec 2026). Update a date here when you change that page's words.
   A page with no date is listed without lastmod rather than with a guess. */
const CHANGED: Record<string, string> = {
  '':                     '2026-12-19', // home description
  '/work':                '2026-12-18',
  '/services':            '2026-12-18',
  '/contact':             '2026-12-19', // WooCommerce move link
  '/start':               '2026-12-19', // note line
  '/free-audit':          '2026-12-18',
  '/tools':               '2026-12-18',
  '/tools/cro-checklist': '2026-12-18',
  '/tools/pagespeed':     '2026-12-18',
  '/privacy':             '2026-12-18',
  '/terms':               '2026-09-13',
}
const SERVICES_CHANGED = '2026-12-18' // content/services.ts
const WORK_CHANGED = '2026-12-18'     // content/work/stores.ts

const day = (d: string) => new Date(`${d}T00:00:00Z`)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://rachnabuilds.com'

  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true, publishedAt: { lte: new Date() } },
    select: { slug: true, updatedAt: true },
  })
  const newestPost = posts.reduce<Date | undefined>((m, p) => (!m || p.updatedAt > m ? p.updatedAt : m), undefined)

  const staticRoutes = [
    { route: '',                    priority: 1.0, freq: 'weekly'  },
    { route: '/blog',               priority: 0.8, freq: 'weekly'  },
    { route: '/work',               priority: 0.8, freq: 'monthly' },
    { route: '/services',           priority: 0.8, freq: 'monthly' },
    { route: '/contact',            priority: 0.7, freq: 'monthly' },
    { route: '/start',              priority: 0.7, freq: 'monthly' },
    { route: '/free-audit',         priority: 0.9, freq: 'monthly' },
    { route: '/tools',              priority: 0.9, freq: 'monthly' },
    { route: '/tools/cro-checklist',priority: 0.8, freq: 'monthly' },
    { route: '/tools/pagespeed',    priority: 0.8, freq: 'monthly' },
    { route: '/privacy',            priority: 0.3, freq: 'monthly' },
    { route: '/terms',              priority: 0.3, freq: 'monthly' },
  ].map(({ route, priority, freq }) => {
    // The blog list changes when its newest post does.
    const last = route === '/blog' ? newestPost : CHANGED[route] ? day(CHANGED[route]) : undefined
    return {
      url: `${baseUrl}${route}`,
      ...(last ? { lastModified: last } : {}),
      changeFrequency: freq as 'weekly' | 'monthly',
      priority,
    }
  })

  const blogRoutes = posts.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const workRoutes = storyStores.map(st => ({
    url: `${baseUrl}/work/${st.slug}`,
    lastModified: day(WORK_CHANGED),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const serviceRoutes = services.map(sv => ({
    url: `${baseUrl}/services/${sv.slug}`,
    lastModified: day(SERVICES_CHANGED),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...blogRoutes]
}
