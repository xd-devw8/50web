import Link from 'next/link'
import type { Article } from '@/lib/articles'

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group flex flex-col bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#FFC107]/30 hover:-translate-y-1 transition-all duration-300"
    >
      <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full border ${article.badgeColor} mb-4`}>
        {article.category}
      </span>

      <h2 className="text-white font-bold text-lg leading-snug mb-3 group-hover:text-[#FFC107] transition-colors">
        {article.title}
      </h2>

      <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">
        {article.excerpt}
      </p>

      <div className="flex items-center gap-3 text-xs text-gray-500 pt-4 border-t border-[#2A2A2A]">
        <span>{article.date}</span>
        <span>·</span>
        <span>อ่าน {article.readTime} นาที</span>
        <span className="ml-auto text-[#FFC107] group-hover:translate-x-0.5 transition-transform">
          อ่านต่อ →
        </span>
      </div>
    </Link>
  )
}
