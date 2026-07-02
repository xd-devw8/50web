import Link from 'next/link'

const games = [
  {
    emoji: '🎰',
    title: 'สล็อตเกาหลี',
    desc:  'สล็อตออนไลน์ค่ายดัง PG, JILI, PP ภาพสวย แตกง่าย RTP สูง',
    href:  '/keyword/สล็อตเกาหลี',
    badge: 'ยอดฮิต',
    badgeColor: 'bg-red-500',
  },
  {
    emoji: '🃏',
    title: 'บาคาร่าเกาหลี',
    desc:  'บาคาร่าสด ถ่ายทอดจริง ดีลเลอร์มืออาชีพ เล่นง่าย อัตราจ่ายสูง',
    href:  '/keyword/บาคาร่าเกาหลี',
    badge: 'ยอดนิยม',
    badgeColor: 'bg-yellow-500',
  },
  {
    emoji: '⚽',
    title: 'แทงบอลเกาหลี',
    desc:  'K-League พรีเมียร์ลีก บุนเดสลีกา ราคาบอลดี สเต็ปได้ทุกคู่',
    href:  '/keyword/แทงบอลเกาหลี',
    badge: 'เปิดใหม่',
    badgeColor: 'bg-green-500',
  },
  {
    emoji: '🎲',
    title: 'คาสิโนเกาหลี',
    desc:  'รูเล็ต ไฮโล เสือมังกร ไพ่เสือมังกร เล่นสดกับดีลเลอร์จริง',
    href:  '/keyword/คาสิโนเกาหลี',
    badge: '',
    badgeColor: '',
  },
]

export default function GameCategories() {
  return (
    <section className="py-20 bg-[#0D0D0D] border-y border-[#2A2A2A]" aria-labelledby="games-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#FFC107] text-sm font-semibold uppercase tracking-wider mb-2">หมวดหมู่เกม</p>
          <h2 id="games-heading" className="text-3xl sm:text-4xl font-bold text-white">
            เกมพนันยอดนิยม
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {games.map(g => (
            <Link
              key={g.title}
              href={g.href}
              className="group relative flex flex-col p-6 rounded-xl bg-[#1E1E1E] border border-[#2A2A2A] hover:border-[#FFC107]/40 hover:-translate-y-1 transition-all duration-300"
            >
              {g.badge && (
                <span className={`absolute top-4 right-4 px-2 py-0.5 rounded-full text-xs font-bold text-white ${g.badgeColor}`}>
                  {g.badge}
                </span>
              )}
              <span className="text-4xl mb-4" aria-hidden="true">{g.emoji}</span>
              <h3 className="font-bold text-white text-lg mb-2 group-hover:text-[#FFC107] transition-colors">
                {g.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-1">{g.desc}</p>
              <span className="mt-4 text-[#FFC107] text-sm font-medium group-hover:translate-x-1 transition-transform inline-block">
                เล่นเลย →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
