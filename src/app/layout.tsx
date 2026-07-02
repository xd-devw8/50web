import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { SITE_NAME, SITE_URL, SITE_DESC } from '@/config/theme'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} อันดับ 1 สำหรับคนไทย ฝากถอนไว ไม่มีขั้นต่ำ`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESC,
  keywords: [
    'เว็บพนันเกาหลี', 'เว็บพนันออนไลน์เกาหลี', 'เว็บพนันคนไทยเกาหลี',
    'เล่นพนันเกาหลี', 'เว็บพนันเชื่อถือได้เกาหลี', 'เว็บพนันอันดับ1เกาหลี',
    'คาสิโนเกาหลี', 'สล็อตเกาหลี', 'บาคาร่าเกาหลี', 'แทงบอลเกาหลี',
  ],
  authors: [{ name: `ทีม${SITE_NAME}`, url: SITE_URL }],
  creator:   SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: { 'th-TH': SITE_URL },
  },
  openGraph: {
    type:        'website',
    locale:      'th_TH',
    url:         SITE_URL,
    siteName:    SITE_NAME,
    title:       `${SITE_NAME} อันดับ 1 สำหรับคนไทย ฝากถอนไว ไม่มีขั้นต่ำ`,
    description: SITE_DESC,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       `${SITE_NAME} อันดับ 1 สำหรับคนไทย`,
    description: SITE_DESC,
    images:      ['/og-image.png'],
  },
  icons: {
    icon:     '/favicon.svg',
    shortcut: '/favicon.svg',
    apple:    '/apple-touch-icon.png',
  },
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'WebSite',
  name:        SITE_NAME,
  description: SITE_DESC,
  url:         SITE_URL,
  inLanguage:  'th',
  publisher: {
    '@type': 'Organization',
    name:    SITE_NAME,
    url:     SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url:     `${SITE_URL}/favicon.svg`,
    },
  },
  potentialAction: {
    '@type':  'SearchAction',
    target:   { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/blog?category={search_term}` },
    'query-input': 'required name=search_term',
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'Organization',
  name:        SITE_NAME,
  url:         SITE_URL,
  logo:        `${SITE_URL}/favicon.svg`,
  description: SITE_DESC,
  contactPoint: {
    '@type':       'ContactPoint',
    contactType:   'customer service',
    availableLanguage: 'Thai',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="bg-[#121212] text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
