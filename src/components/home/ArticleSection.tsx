import Link from 'next/link'
import { getPosts } from '@/lib/api'

export default async function ArticleSection() {
  let articles = []
  try {
    const all = await getPosts()
    articles = all.slice(0, 6)
  } catch {
    return null
  }

  if (articles.length === 0) return null

  return (
    <section className="py-20 bg-[#121212] border-t border-[#2A2A2A]" aria-labelledby="articles-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#D32F2F] text-sm font-semibold uppercase tracking-wider mb-2">บทความล่าสุด</p>
            <h2 id="articles-heading" className="text-3xl sm:text-4xl font-bold text-white">
              รีวิว &amp; คู่มือ
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-1.5 text-[#FFC107] hover:text-[#FFD54F] text-sm font-medium transition-colors group"
          >
            ดูทั้งหมด
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a: { slug: string; badgeColor: string; category: string; title: string; excerpt: string; date: string; readTime: number }) => (
            <Link
              key={a.slug}
              href={`/blog/${a.slug}`}
              className="group flex flex-col bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#FFC107]/30 hover:-translate-y-1 transition-all duration-300"
            >
              <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full border ${a.badgeColor} mb-4`}>
                {a.category}
              </span>
              <h3 className="text-white font-bold text-lg leading-snug mb-3 group-hover:text-[#FFC107] transition-colors">
                {a.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">{a.excerpt}</p>
              <div className="flex items-center gap-3 text-xs text-gray-500 pt-4 border-t border-[#2A2A2A]">
                <span>{a.date}</span>
                <span>·</span>
                <span>อ่าน {a.readTime} นาที</span>
                <span className="ml-auto text-[#FFC107] group-hover:translate-x-0.5 transition-transform">อ่านต่อ →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#FFC107]/50 text-[#FFC107] rounded-xl hover:bg-[#FFC107]/10 transition-all"
          >
            ดูบทความทั้งหมด →
          </Link>
        </div>
      </div>
    </section>
  )
}
