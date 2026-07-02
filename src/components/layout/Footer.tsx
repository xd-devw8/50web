import Link from 'next/link'
import { SITE_NAME, SITE_URL } from '@/config/theme'

const links = {
  บทความ: [
    { label: 'บทความทั้งหมด',               href: '/blog' },
    { label: 'เว็บพนันเกาหลีเว็บไหนดี',      href: '/keyword/เว็บพนันเกาหลีเว็บไหนดี' },
    { label: 'วิธีเล่นเว็บพนันเกาหลี',        href: '/keyword/วิธีเล่นเว็บพนันเกาหลี' },
    { label: 'เว็บพนันเกาหลีแจกเครดิตฟรี',  href: '/keyword/เว็บพนันเกาหลีแจกเครดิตฟรี' },
  ],
  เกมยอดนิยม: [
    { label: 'สล็อตเกาหลี',  href: '/keyword/สล็อตเกาหลี' },
    { label: 'บาคาร่าเกาหลี', href: '/keyword/บาคาร่าเกาหลี' },
    { label: 'แทงบอลเกาหลี', href: '/keyword/แทงบอลเกาหลี' },
    { label: 'คาสิโนเกาหลี', href: '/keyword/คาสิโนเกาหลี' },
  ],
}

const seoText = `${SITE_NAME} รวบรวมข้อมูลเว็บพนันออนไลน์สำหรับคนไทยในเกาหลีใต้ ครอบคลุม สล็อตเกาหลี บาคาร่าเกาหลี แทงบอลเกาหลี ฝากถอนออโต้ ไม่มีขั้นต่ำ ปลอดภัย 100%`

export default function Footer() {
  return (
    <footer className="border-t border-[#2A2A2A] bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#D32F2F] flex items-center justify-center text-white font-bold text-base">♠</div>
              <span className="font-bold text-white text-lg">{SITE_NAME}</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{seoText}</p>
            <p className="text-gray-600 text-xs">เนื้อหาบนเว็บไซต์นี้มีไว้เพื่อข้อมูลเท่านั้น</p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="text-white font-semibold text-sm mb-4">{group}</p>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-gray-400 text-sm hover:text-[#FFC107] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* SEO text block */}
        <div className="py-6 border-t border-[#2A2A2A] mb-6">
          <p className="text-gray-600 text-xs leading-relaxed">
            <strong className="text-gray-500">เว็บพนันเกาหลี</strong> | เว็บพนันออนไลน์เกาหลี | เว็บพนันคนไทยเกาหลี |
            เล่นพนันเกาหลี | เว็บพนันเชื่อถือได้เกาหลี | เว็บพนันอันดับ1เกาหลี |
            การพนันเกาหลี | คาสิโนเกาหลี | แทงบอลเกาหลี | สล็อตเกาหลี | บาคาร่าเกาหลี | โทบัก
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p className="text-gray-700 text-xs">{SITE_URL}</p>
        </div>
      </div>
    </footer>
  )
}
