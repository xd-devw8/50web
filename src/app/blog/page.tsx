import type { Metadata } from 'next'
import { getPosts } from '@/lib/api'
import ArticleCard    from '@/components/blog/ArticleCard'
import CategoryFilter from '@/components/blog/CategoryFilter'
import { SITE_URL, SITE_NAME } from '@/config/theme'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title:       'บทความเว็บพนันเกาหลี — รีวิว คู่มือ และเคล็ดลับ',
  description: 'รวมบทความรีวิวเว็บพนันเกาหลี คู่มือการเล่น เคล็ดลับชนะ วิธีสมัคร และโปรโมชั่นล่าสุดสำหรับคนไทยในเกาหลี',
  alternates:  { canonical: `${SITE_URL}/blog` },
  openGraph: {
    url:   `${SITE_URL}/blog`,
    type:  'website',
    title: `บทความเว็บพนันเกาหลี | ${SITE_NAME}`,
    description: 'รวมบทความรีวิวเว็บพนันเกาหลี คู่มือการเล่น เคล็ดลับ และโปรโมชั่นล่าสุด',
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'บทความ',  item: `${SITE_URL}/blog` },
  ],
}

interface Props {
  searchParams: Promise<{ category?: string }>
}

export default async function BlogPage({ searchParams }: Props) {
  const { category } = await searchParams
  const activeCategory = category ?? 'ทั้งหมด'

  const posts = await getPosts()
  const categories = ['ทั้งหมด', ...Array.from(new Set(posts.map(p => p.category)))]
  const filtered = activeCategory === 'ทั้งหมด'
    ? posts
    : posts.filter(p => p.category === activeCategory)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Page hero */}
      <div
        className="pt-24 pb-14 border-b border-[#2A2A2A]"
        style={{ background: 'linear-gradient(to bottom, #1A0000, #121212)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="breadcrumb">
            <a href="/" className="hover:text-gray-300 transition-colors">หน้าแรก</a>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-300">บทความ</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            บทความเว็บพนันเกาหลี
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mb-8">
            รีวิว คู่มือการเล่น เคล็ดลับ และข้อมูลล่าสุดเกี่ยวกับเว็บพนันออนไลน์เกาหลีสำหรับคนไทย
          </p>

          <Suspense>
            <CategoryFilter active={activeCategory} categories={categories} />
          </Suspense>
        </div>
      </div>

      {/* Article grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-gray-400 text-sm mb-8">
          {activeCategory !== 'ทั้งหมด' && (
            <span>หมวด <span className="text-[#FFC107] font-medium">{activeCategory}</span> · </span>
          )}
          พบ <span className="text-white font-semibold">{filtered.length}</span> บทความ
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(article => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-16 h-16 rounded-full bg-[#1E1E1E] border border-[#2A2A2A] flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-400 mb-4">ไม่พบบทความในหมวดนี้</p>
            <a href="/blog" className="text-[#FFC107] hover:text-[#FFD54F] text-sm transition-colors">
              ดูบทความทั้งหมด →
            </a>
          </div>
        )}
      </div>
    </>
  )
}
