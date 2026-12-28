import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { storyStores } from '@/content/work/stores'
import { services } from '@/content/services'
import { pageDate, postDay } from '@/lib/pageDates'

// Rebuild at most hourly so published/unpublished blog posts show up without a redeploy.
export const revalidate = 3600

/* lastmod = the day the page's words last changed. Pages read lib/pageDates
   (the same list that prints "Updated …" on each page); posts read
   blog_posts.contentUpdatedAt. A page with no true date is listed without
   lastmod rather than with a guess. */

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://rachnabuilds.com'

  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true, publishedAt: { lte: new Date() } },
    select: { slug: true, contentUpdatedAt: true, publishedAt: true, createdAt: true },
  })
  const postDays = posts.map(p => ({ slug: p.slug, day: postDay(p) }))
  const newestPost = postDays.map(p => p.day).sort().pop()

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
    const last = route === '/blog' ? newestPost : pageDate(route)
    return {
      url: `${baseUrl}${route}`,
      ...(last ? { lastModified: last } : {}),
      changeFrequency: freq as 'weekly' | 'monthly',
      priority,
    }
  })

  const blogRoutes = postDays.map(p => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: p.day,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const workRoutes = storyStores.map(st => ({
    url: `${baseUrl}/work/${st.slug}`,
    lastModified: pageDate(`/work/${st.slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const serviceRoutes = services.map(sv => ({
    url: `${baseUrl}/services/${sv.slug}`,
    lastModified: pageDate(`/services/${sv.slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...blogRoutes]
}
