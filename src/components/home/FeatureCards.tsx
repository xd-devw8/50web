const features = [
  {
    icon: '⚡',
    title: 'ฝากถอนไว',
    desc:  'ระบบออโต้ ฝาก-ถอนภายใน 1 นาที ไม่ต้องรอแอดมิน รองรับทุกธนาคาร',
    color: 'text-yellow-400',
    bg:    'bg-yellow-500/10 border-yellow-500/20',
  },
  {
    icon: '🎯',
    title: 'ไม่มีขั้นต่ำ',
    desc:  'เริ่มเล่นได้ตั้งแต่ 1 บาท เหมาะสำหรับมือใหม่และผู้เล่นทุกระดับ',
    color: 'text-green-400',
    bg:    'bg-green-500/10 border-green-500/20',
  },
  {
    icon: '🔒',
    title: 'ปลอดภัย 100%',
    desc:  'ระบบเข้ารหัส SSL ข้อมูลลูกค้าปลอดภัย ไม่มีการรั่วไหล',
    color: 'text-blue-400',
    bg:    'bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: '🎁',
    title: 'โปรโมชั่นเด็ด',
    desc:  'เครดิตฟรีทุกวัน โบนัสสมาชิกใหม่ คืนยอดเสีย ทุกวันไม่หยุด',
    color: 'text-red-400',
    bg:    'bg-red-500/10 border-red-500/20',
  },
  {
    icon: '📱',
    title: 'รองรับมือถือ',
    desc:  'เล่นได้ทุกอุปกรณ์ iOS, Android ไม่ต้องโหลดแอป เข้าผ่านเบราว์เซอร์',
    color: 'text-purple-400',
    bg:    'bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: '🎮',
    title: 'เกมครบ',
    desc:  'สล็อต บาคาร่า รูเล็ต ไฮโล แทงบอล มากกว่า 1,000 เกมให้เลือก',
    color: 'text-orange-400',
    bg:    'bg-orange-500/10 border-orange-500/20',
  },
]

export default function FeatureCards() {
  return (
    <section className="py-20 bg-[#121212]" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#D32F2F] text-sm font-semibold uppercase tracking-wider mb-2">ทำไมต้องเลือกเรา</p>
          <h2 id="features-heading" className="text-3xl sm:text-4xl font-bold text-white mb-3">
            จุดเด่น{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #FFC107, #FF8F00)' }}>
              เว็บพนันเกาหลี
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            เว็บพนันออนไลน์เกาหลีที่เปิดมาสำหรับคนไทยโดยเฉพาะ บริการดี จ่ายจริง ไม่โกง
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <article
              key={f.title}
              className={`p-6 rounded-xl border ${f.bg} hover:-translate-y-1 transition-all duration-300 cursor-default`}
            >
              <div className="text-3xl mb-4" aria-hidden="true">{f.icon}</div>
              <h3 className={`font-bold text-lg mb-2 ${f.color}`}>{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
