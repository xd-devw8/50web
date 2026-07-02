import { notFound }   from 'next/navigation'
import type { Metadata } from 'next'
import Link             from 'next/link'
import { getPosts, getPost, getRelatedFromList } from '@/lib/api'
import ArticleBody  from '@/components/blog/ArticleBody'
import ArticleCard  from '@/components/blog/ArticleCard'
import { SITE_URL, SITE_NAME } from '@/config/theme'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const posts = await getPosts()
    return posts.map(p => ({ slug: p.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug }  = await params
  const article   = await getPost(slug)
  if (!article) return { title: 'ไม่พบบทความ' }

  const url = `${SITE_URL}/blog/${article.slug}`

  return {
    title:       `${article.title} - อัปเดตล่าสุด 2024 | ${SITE_NAME}`,
    description: article.excerpt,
    keywords:    [...article.tags, 'เว็บพนันเกาหลี', 'พนันออนไลน์เกาหลี'],
    authors:     [{ name: article.author }],
    alternates:  { canonical: url },
    openGraph: {
      type:          'article',
      locale:        'th_TH',
      url,
      title:         `${article.title} | ${SITE_NAME}`,
      description:   article.excerpt,
      siteName:      SITE_NAME,
      publishedTime: article.date,
      authors:       [article.author],
      tags:          article.tags,
    },
    twitter: {
      card:        'summary_large_image',
      title:       article.title,
      description: article.excerpt,
    },
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params
  const article  = await getPost(slug)
  if (!article) notFound()

  const allPosts = await getPosts()
  const related  = getRelatedFromList(allPosts, article.slug, article.category)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type':    'Article',
    headline:      article.title,
    description:   article.excerpt,
    datePublished: article.date,
    dateModified:  article.date,
    author: {
      '@type': 'Person',
      name:    article.author,
    },
    publisher: {
      '@type': 'Organization',
      name:    SITE_NAME,
      logo:    { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id':   `${SITE_URL}/blog/${article.slug}`,
    },
    keywords:        article.tags.join(', '),
    articleSection:  article.category,
    inLanguage:      'th',
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type':    'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'บทความ',  item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}/blog/${article.slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <div
        className="pt-24 pb-12 border-b border-[#2A2A2A]"
        style={{ background: 'linear-gradient(to bottom, #1A0000, #121212)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="breadcrumb">
            <Link href="/" className="hover:text-gray-300 transition-colors">หน้าแรก</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/blog" className="hover:text-gray-300 transition-colors">บทความ</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-400 truncate max-w-[200px]">{article.title}</span>
          </nav>

          {/* Category badge */}
          <span className={`inline-flex text-xs font-semibold px-3 py-1 rounded-full border ${article.badgeColor} mb-5`}>
            {article.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-gray-400 text-lg leading-relaxed mb-8">{article.excerpt}</p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D32F2F] to-[#FFC107] flex items-center justify-center text-white text-xs font-bold">
                {article.author.charAt(0)}
              </div>
              <span className="text-gray-300 font-medium">{article.author}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {article.date}
            </div>

            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              อ่าน {article.readTime} นาที
            </div>
          </div>
        </div>
      </div>

      {/* Content + Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12">

          {/* Main content */}
          <div>
            <ArticleBody content={article.content} />

            {/* Tags */}
            <div className="mt-10 pt-8 border-t border-[#2A2A2A]">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">แท็ก</p>
              <div className="flex flex-wrap gap-2">
                {article.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-sm rounded-lg bg-[#1E1E1E] border border-[#2A2A2A] text-gray-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Author card */}
            <div className="mt-8 p-6 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D32F2F] to-[#FFC107] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {article.author.charAt(0)}
              </div>
              <div>
                <p className="text-xs text-[#FFC107] font-medium uppercase tracking-wide mb-1">ผู้เขียน</p>
                <p className="text-white font-bold mb-1">{article.author}</p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  ผู้เชี่ยวชาญด้านเว็บพนันออนไลน์เกาหลี มีประสบการณ์กว่า 5 ปี
                  ให้ข้อมูลที่เป็นกลางและเป็นประโยชน์สำหรับคนไทยในเกาหลี
                </p>
              </div>
            </div>

            {/* CTA Banner */}
            <div className="mt-8 p-6 rounded-xl border border-[#D32F2F]/30 bg-gradient-to-r from-[#D32F2F]/10 to-[#FFC107]/5">
              <p className="text-white font-bold text-lg mb-2">พร้อมเล่นแล้วหรือยัง?</p>
              <p className="text-gray-400 text-sm mb-4">สมัครสมาชิกวันนี้ รับเครดิตฟรีทันที ฝากถอนออโต้ ไม่มีขั้นต่ำ</p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFC107] text-black font-bold rounded-lg hover:bg-[#FFD54F] transition-colors"
              >
                สมัครเลย — รับเครดิตฟรี
              </a>
            </div>

            {/* Back button */}
            <div className="mt-10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
                กลับไปดูบทความทั้งหมด
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="sticky top-24 space-y-6">

              {/* CTA Box */}
              <div className="p-5 rounded-xl border border-[#D32F2F]/40 bg-gradient-to-b from-[#D32F2F]/10 to-transparent">
                <p className="text-white font-bold mb-1">สมัครรับเครดิตฟรี</p>
                <p className="text-gray-400 text-xs mb-4">ฝากถอนออโต้ · ไม่มีขั้นต่ำ · บริการ 24/7</p>
                <a
                  href="#"
                  className="block w-full py-3 text-center text-black font-bold bg-[#FFC107] hover:bg-[#FFD54F] rounded-lg transition-colors text-sm"
                >
                  สมัครเลย →
                </a>
              </div>

              {/* Related keywords */}
              <div className="p-5 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">บทความที่น่าสนใจ</p>
                <nav className="space-y-2">
                  {[
                    { label: 'เว็บพนันเกาหลีเว็บไหนดี',     href: '/keyword/เว็บพนันเกาหลีเว็บไหนดี' },
                    { label: 'สมัครเว็บพนันเกาหลี',          href: '/keyword/สมัครเว็บพนันเกาหลี' },
                    { label: 'เว็บพนันเกาหลีไม่มีขั้นต่ำ',  href: '/keyword/เว็บพนันเกาหลีไม่มีขั้นต่ำ' },
                    { label: 'รีวิวเว็บพนันเกาหลี',          href: '/keyword/รีวิวเว็บพนันเกาหลี' },
                  ].map(item => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block text-sm text-gray-400 hover:text-[#FFC107] transition-colors py-1"
                    >
                      → {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Share */}
              <div className="p-5 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">แชร์บทความ</p>
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1877F2]/10 border border-[#1877F2]/30 text-[#1877F2] text-sm hover:bg-[#1877F2]/20 transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-white/10 transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    X
                  </button>
                </div>
              </div>

            </div>
          </aside>
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#2A2A2A]" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-2xl font-bold text-white mb-8">บทความที่เกี่ยวข้อง</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map(a => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
