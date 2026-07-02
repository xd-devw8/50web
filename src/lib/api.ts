import type { Article } from '@/lib/articles'

export const SITE_SLUG = 'asdf2'
export const API_BASE  = 'http://172.104.47.115:8081/api/v1'

export interface ApiPost {
  id:           number
  slug:         string
  title:        string
  excerpt?:     string
  content?:     { html?: string; delta?: unknown }
  status:       string
  tags?:        string[]
  featuredImage?: string
  category?:    string
  author?:      string
  readTime?:    number
  publishedAt?: string
  scheduledAt?: string
  createdAt:    string
  updatedAt:    string
  seo?: {
    metaTitle?:       string
    metaDescription?: string
    focusKeyword?:    string
    ogImage?:         string
  }
}

const BADGE_COLORS: Record<string, string> = {
  'สล็อต':      'bg-yellow-900/50 text-yellow-300 border-yellow-700/50',
  'บาคาร่า':    'bg-red-900/50 text-red-300 border-red-700/50',
  'แทงบอล':    'bg-green-900/50 text-green-300 border-green-700/50',
  'คาสิโน':    'bg-orange-900/50 text-orange-300 border-orange-700/50',
  'โปรโมชั่น': 'bg-purple-900/50 text-purple-300 border-purple-700/50',
  'รีวิว':      'bg-blue-900/50 text-blue-300 border-blue-700/50',
  'คู่มือ':     'bg-cyan-900/50 text-cyan-300 border-cyan-700/50',
}
const DEFAULT_BADGE = 'bg-gray-800/50 text-gray-300 border-gray-600/50'

function estimateReadTime(html: string): number {
  const words = html.replace(/<[^>]+>/g, '').trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

function formatThaiDate(iso: string): string {
  return new Date(iso).toLocaleDateString('th-TH', {
    day:   'numeric',
    month: 'short',
    year:  'numeric',
  })
}

export function toArticle(post: ApiPost): Article {
  const html     = post.content?.html ?? ''
  const tags     = post.tags ?? []
  const category = post.category ?? tags[0] ?? 'บทความ'

  return {
    slug:       post.slug,
    category,
    title:      post.title,
    excerpt:    post.excerpt ?? '',
    date:       formatThaiDate(post.publishedAt ?? post.createdAt),
    readTime:   post.readTime ?? estimateReadTime(html),
    badgeColor: BADGE_COLORS[category] ?? DEFAULT_BADGE,
    author:     post.author ?? 'ทีมงาน',
    tags,
    content:    html,
  }
}

export async function getPosts(): Promise<Article[]> {
  const res = await fetch(`${API_BASE}/sites/${SITE_SLUG}/posts`, {
    next: { revalidate: 60 },
  })
  if (!res.ok) throw new Error(`getPosts failed: ${res.status}`)
  const json = await res.json()
  if (json.status !== 'success') throw new Error(json.message ?? 'API error')
  return (json.data as ApiPost[]).map(toArticle)
}

export async function getPost(articleSlug: string): Promise<Article | null> {
  const res = await fetch(`${API_BASE}/sites/${SITE_SLUG}/posts/${articleSlug}`, {
    next: { revalidate: 60 },
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`getPost failed: ${res.status}`)
  const json = await res.json()
  if (json.status !== 'success') return null
  return toArticle(json.data as ApiPost)
}

export function getRelatedFromList(
  posts:       Article[],
  currentSlug: string,
  category:    string,
  limit = 3,
): Article[] {
  const sameCategory = posts.filter(p => p.slug !== currentSlug && p.category === category)
  const others       = posts.filter(p => p.slug !== currentSlug && p.category !== category)
  return [...sameCategory, ...others].slice(0, limit)
}
