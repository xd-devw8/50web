import type { Metadata } from 'next'
import HeroSection     from '@/components/home/HeroSection'
import FeatureCards    from '@/components/home/FeatureCards'
import GameCategories  from '@/components/home/GameCategories'
import ArticleSection  from '@/components/home/ArticleSection'
import FAQSection      from '@/components/home/FAQSection'
import { SITE_URL, SITE_NAME, SITE_DESC } from '@/config/theme'

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  openGraph:  { url: SITE_URL, type: 'website' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name:    'เว็บพนันเกาหลีเล่นเว็บไหนดี?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:    'เว็บพนันเกาหลีที่ดีควรมีใบอนุญาต ระบบฝากถอนออโต้ ไม่มีขั้นต่ำ และมีบริการลูกค้า 24 ชั่วโมง',
      },
    },
    {
      '@type': 'Question',
      name:    'เว็บพนันเกาหลีฝากถอนยังไง?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:    'ระบบฝากถอนออโต้ 100% รองรับทุกธนาคารไทยและ PromptPay ฝากขั้นต่ำไม่มี ถอนภายใน 1-5 นาที',
      },
    },
    {
      '@type': 'Question',
      name:    'เว็บพนันเกาหลีมีเกมอะไรบ้าง?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:    'สล็อตออนไลน์กว่า 1,000 เกม บาคาร่าสด รูเล็ต ไฮโล เสือมังกร แทงบอลทุกลีก',
      },
    },
    {
      '@type': 'Question',
      name:    'เว็บพนันเกาหลีปลอดภัยไหม?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:    'ปลอดภัย 100% ใช้ระบบเข้ารหัส SSL 256-bit ข้อมูลส่วนตัวไม่มีการเผยแพร่',
      },
    },
  ],
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE_URL },
  ],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <HeroSection />
      <FeatureCards />
      <GameCategories />
      <ArticleSection />
      <FAQSection />
    </>
  )
}
