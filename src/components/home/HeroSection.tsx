import Link from 'next/link'

export default function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{
        minHeight: 'calc(100vh - 64px)',
        marginTop: '64px',
        background: 'radial-gradient(ellipse at top, #3D0000 0%, #1A0000 40%, #121212 100%)',
      }}
      aria-label="Hero"
    >
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#D32F2F 1px, transparent 1px), linear-gradient(90deg, #D32F2F 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D32F2F]/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#FFC107]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">

        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D32F2F]/20 border border-[#D32F2F]/40 text-[#EF5350] text-sm font-semibold mb-8">
          <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" aria-hidden="true" />
          เปิดให้บริการ 24 ชั่วโมง
        </span>

        {/* H1 — Primary Keyword */}
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          <span className="block">เว็บพนันเกาหลี</span>
          <span
            className="block text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(135deg, #FFC107, #FF8F00)' }}
          >
            อันดับ 1 สำหรับคนไทย
          </span>
        </h1>

        {/* Subtitle with Secondary Keyword */}
        <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
          เว็บพนันออนไลน์เกาหลีที่<strong className="text-white">คนไทยในเกาหลี</strong>เชื่อใจมากที่สุด
          ฝากถอนออโต้ ไม่มีขั้นต่ำ รับเครดิตฟรีทันที สล็อต บาคาร่า แทงบอล ครบจบในที่เดียว
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="#"
            className="w-full sm:w-auto px-8 py-4 text-base font-bold text-black bg-[#FFC107] hover:bg-[#FFD54F] rounded-xl transition-all duration-200 shadow-lg shadow-[#FFC107]/20 hover:shadow-[#FFC107]/40 hover:-translate-y-0.5"
          >
            สมัครเลย — รับเครดิตฟรี
          </Link>
          <Link
            href="/blog"
            className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-xl transition-all duration-200"
          >
            อ่านรีวิว →
          </Link>
        </div>

        {/* Trust stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {[
            { value: 'ออโต้',  label: 'ฝากถอน' },
            { value: '0 บาท',  label: 'ขั้นต่ำ' },
            { value: '5 นาที', label: 'รับเครดิต' },
            { value: '24/7',   label: 'บริการ' },
          ].map(stat => (
            <div key={stat.label} className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-xl sm:text-2xl font-bold text-[#FFC107]">{stat.value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
