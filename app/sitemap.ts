import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { storyStores } from '@/content/work/stores'
import { services } from '@/content/services'

// Rebuild at most hourly so published/unpublished blog posts show up without a redeploy.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://rachnabuilds.com'

  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true, publishedAt: { lte: new Date() } },
    select: { slug: true, updatedAt: true },
  })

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
  ].map(({ route, priority, freq }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: freq as 'weekly' | 'monthly',
    priority,
  }))

  const blogRoutes = posts.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const workRoutes = storyStores.map(st => ({
    url: `${baseUrl}/work/${st.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const serviceRoutes = services.map(sv => ({
    url: `${baseUrl}/services/${sv.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...blogRoutes]
}
