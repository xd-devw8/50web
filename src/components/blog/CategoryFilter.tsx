'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface Props {
  active:     string
  categories: string[]
}

export default function CategoryFilter({ active, categories }: Props) {
  const router = useSearchParams()
  const nav    = useRouter()

  function select(cat: string) {
    const params = new URLSearchParams(router.toString())
    if (cat === 'ทั้งหมด') {
      params.delete('category')
    } else {
      params.set('category', cat)
    }
    nav.push(`/blog?${params.toString()}`)
  }

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="กรองตามหมวดหมู่">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => select(cat)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            active === cat
              ? 'bg-[#D32F2F] text-white'
              : 'bg-[#1E1E1E] text-gray-400 border border-[#2A2A2A] hover:border-[#FFC107]/50 hover:text-white'
          }`}
          aria-pressed={active === cat}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
