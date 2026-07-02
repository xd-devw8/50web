import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts } from '@/lib/api'
import ArticleCard from '@/components/blog/ArticleCard'
import { SITE_URL, SITE_NAME } from '@/config/theme'
import type { Article } from '@/lib/articles'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return [
    { slug: 'เว็บพนันเกาหลีเว็บไหนดี' },
    { slug: 'วิธีเล่นเว็บพนันเกาหลี' },
    { slug: 'เว็บพนันเกาหลีฝากถอนไว' },
    { slug: 'เว็บพนันเกาหลีไม่มีขั้นต่ำ' },
    { slug: 'สมัครเว็บพนันเกาหลี' },
    { slug: 'เว็บพนันเกาหลีแจกเครดิตฟรี' },
    { slug: 'เว็บพนันเกาหลีระบบออโต้' },
    { slug: 'รีวิวเว็บพนันเกาหลี' },
    { slug: 'สล็อตเกาหลี' },
    { slug: 'บาคาร่าเกาหลี' },
    { slug: 'แทงบอลเกาหลี' },
    { slug: 'คาสิโนเกาหลี' },
  ]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const keyword  = decodeURIComponent(slug)
  const url      = `${SITE_URL}/keyword/${slug}`

  return {
    title:       `${keyword} - อัปเดตล่าสุด 2024 | ${SITE_NAME}`,
    description: `อ่านข้อมูลเกี่ยวกับ ${keyword} พร้อมรีวิวและคำแนะนำสำหรับคนไทยในเกาหลี เว็บพนันเกาหลีที่ดีที่สุด ฝากถอนออโต้ ไม่มีขั้นต่ำ`,
    keywords:    [keyword, 'เว็บพนันเกาหลี', 'พนันออนไลน์เกาหลี', 'คนไทยในเกาหลี'],
    alternates:  { canonical: url },
    openGraph: {
      url,
      type:        'website',
      title:       `${keyword} | ${SITE_NAME}`,
      description: `อ่านข้อมูลเกี่ยวกับ ${keyword} พร้อมรีวิวและคำแนะนำสำหรับคนไทยในเกาหลี`,
    },
  }
}

const keywordContent: Record<string, { heading: string; body: string }> = {
  'สล็อตเกาหลี': {
    heading: 'สล็อตเกาหลี — สล็อตออนไลน์ยอดนิยมสำหรับคนไทย',
    body: 'สล็อตเกาหลีคือเกมสล็อตออนไลน์ที่ให้บริการบนเว็บพนันเกาหลี รองรับภาษาไทยและการฝากถอนผ่านธนาคารไทย ค่ายเกมชั้นนำ ได้แก่ PG Soft, JILI, Pragmatic Play มีเกมให้เลือกกว่า 1,000 เกม RTP สูงถึง 97% แตกง่าย ได้เงินจริง เล่นได้ทุกอุปกรณ์ไม่ต้องโหลดแอป',
  },
  'บาคาร่าเกาหลี': {
    heading: 'บาคาร่าเกาหลี — บาคาร่าสดออนไลน์สำหรับคนไทยในเกาหลี',
    body: 'บาคาร่าเกาหลีคือการเล่นบาคาร่าออนไลน์สดผ่านเว็บพนันเกาหลี ถ่ายทอดสดจากสตูดิโอจริง ดีลเลอร์มืออาชีพ มีหลายโต๊ะให้เลือก อัตราจ่ายสูง เล่นง่าย ฝากถอนออโต้ภายใน 1 นาที รองรับการเดิมพันขั้นต่ำ 1 บาท เหมาะสำหรับทั้งมือใหม่และผู้เล่นระดับ VIP',
  },
  'แทงบอลเกาหลี': {
    heading: 'แทงบอลเกาหลี — เดิมพันฟุตบอลออนไลน์สำหรับคนไทย',
    body: 'แทงบอลเกาหลีคือการเดิมพันฟุตบอลออนไลน์ผ่านเว็บพนันเกาหลี ครอบคลุมทุกลีกทั่วโลก ทั้ง K-League พรีเมียร์ลีก ลาลีกา บุนเดสลีกา และอีสปอร์ต ราคาบอลดีที่สุด มีบอลสเต็ป บอลสด และบอลชุด อัปเดตราคาบอลแบบ Real-time ตลอด 24 ชั่วโมง',
  },
  'คาสิโนเกาหลี': {
    heading: 'คาสิโนเกาหลี — คาสิโนออนไลน์สดสำหรับคนไทย',
    body: 'คาสิโนเกาหลีให้บริการเกมคาสิโนสดออนไลน์ครบทุกประเภท ทั้งรูเล็ต ไฮโล เสือมังกร ไพ่ป๊อกเด้ง ไพ่เสือมังกร เล่นสดกับดีลเลอร์จริง ถ่ายทอดสด HD ไม่มีกระตุก เปิดบริการตลอด 24 ชั่วโมง ฝากถอนออโต้ รองรับทุกธนาคารไทย',
  },
}

function getContent(keyword: string) {
  return keywordContent[keyword] ?? {
    heading: `${keyword} — ข้อมูลครบสำหรับคนไทยในเกาหลี`,
    body:    `${keyword} คือบริการที่รองรับผ่านเว็บพนันเกาหลีชั้นนำ ให้บริการคนไทยในเกาหลีใต้โดยเฉพาะ ระบบฝากถอนออโต้ ไม่มีขั้นต่ำ บริการลูกค้า 24 ชั่วโมง ปลอดภัย 100% สมัครฟรีรับเครดิตทันที`,
  }
}

export default async function KeywordPage({ params }: Props) {
  const { slug }  = await params
  const keyword   = decodeURIComponent(slug)
  const { heading, body } = getContent(keyword)
  const url = `${SITE_URL}/keyword/${slug}`

  let relatedPosts: Article[] = []
  try {
    const all = await getPosts()
    relatedPosts = all.slice(0, 3)
  } catch { /* no-op */ }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type':    'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: keyword,   item: url },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <div
        className="pt-24 pb-16 border-b border-[#2A2A2A]"
        style={{ background: 'linear-gradient(to bottom, #1A0000, #121212)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="breadcrumb">
            <Link href="/" className="hover:text-gray-300 transition-colors">หน้าแรก</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-400">{keyword}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            {heading}
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">{body}</p>

          <Link
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#FFC107] text-black font-bold rounded-xl hover:bg-[#FFD54F] transition-colors"
          >
            สมัครเลย — รับเครดิตฟรี
          </Link>
        </div>
      </div>

      {/* Features grid */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-white mb-8">ทำไมต้องเลือก {SITE_NAME}?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {[
            { icon: '⚡', title: 'ฝากถอนออโต้',     desc: 'ภายใน 1 นาที ไม่ต้องรอแอดมิน' },
            { icon: '🎯', title: 'ไม่มีขั้นต่ำ',   desc: 'เริ่มเล่นได้ตั้งแต่ 1 บาท' },
            { icon: '🎁', title: 'เครดิตฟรี',       desc: 'รับเครดิตฟรีทุกวัน ไม่มีเงื่อนไข' },
            { icon: '🔒', title: 'ปลอดภัย 100%',   desc: 'SSL 256-bit ข้อมูลไม่รั่วไหล' },
          ].map(f => (
            <div key={f.title} className="flex items-start gap-4 p-5 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl">
              <span className="text-2xl" aria-hidden="true">{f.icon}</span>
              <div>
                <p className="text-white font-semibold">{f.title}</p>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-kw-heading">
            <h2 id="related-kw-heading" className="text-2xl font-bold text-white mb-8">
              บทความที่เกี่ยวข้องกับ{keyword}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {relatedPosts.map((a: Article) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </section>
        )}

        {/* Internal links */}
        <div className="p-6 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl">
          <p className="text-white font-semibold mb-4">หน้าที่เกี่ยวข้อง</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'เว็บพนันเกาหลีเว็บไหนดี',    href: '/keyword/เว็บพนันเกาหลีเว็บไหนดี' },
              { label: 'สมัครเว็บพนันเกาหลี',         href: '/keyword/สมัครเว็บพนันเกาหลี' },
              { label: 'เว็บพนันเกาหลีแจกเครดิตฟรี', href: '/keyword/เว็บพนันเกาหลีแจกเครดิตฟรี' },
              { label: 'รีวิวเว็บพนันเกาหลี',         href: '/keyword/รีวิวเว็บพนันเกาหลี' },
              { label: 'บทความทั้งหมด',                href: '/blog' },
            ].map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm rounded-lg bg-[#121212] border border-[#2A2A2A] text-gray-400 hover:border-[#FFC107]/50 hover:text-[#FFC107] transition-all"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
