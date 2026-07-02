import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/config/theme'
import { getPosts } from '@/lib/api'

const keywordSlugs = [
  'เว็บพนันเกาหลีเว็บไหนดี',
  'วิธีเล่นเว็บพนันเกาหลี',
  'เว็บพนันเกาหลีฝากถอนไว',
  'เว็บพนันเกาหลีไม่มีขั้นต่ำ',
  'สมัครเว็บพนันเกาหลี',
  'เว็บพนันเกาหลีแจกเครดิตฟรี',
  'เว็บพนันเกาหลีระบบออโต้',
  'รีวิวเว็บพนันเกาหลี',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL,          lastModified: new Date(), changeFrequency: 'daily',   priority: 1.0 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily',   priority: 0.9 },
  ]

  const keywordPages: MetadataRoute.Sitemap = keywordSlugs.map(slug => ({
    url:             `${SITE_URL}/keyword/${encodeURIComponent(slug)}`,
    lastModified:    new Date(),
    changeFrequency: 'weekly' as const,
    priority:        0.7,
  }))

  let blogPages: MetadataRoute.Sitemap = []
  try {
    const posts = await getPosts()
    blogPages = posts.map(p => ({
      url:             `${SITE_URL}/blog/${p.slug}`,
      lastModified:    new Date(),
      changeFrequency: 'weekly' as const,
      priority:        0.8,
    }))
  } catch {
    // API unavailable during build — skip dynamic pages
  }

  return [...staticPages, ...keywordPages, ...blogPages]
}
