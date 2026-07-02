'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SITE_NAME } from '@/config/theme'

const navLinks = [
  { label: 'หน้าแรก',  href: '/' },
  { label: 'บทความ',   href: '/blog' },
  { label: 'สล็อต',    href: '/keyword/สล็อตเกาหลี' },
  { label: 'บาคาร่า',  href: '/keyword/บาคาร่าเกาหลี' },
  { label: 'แทงบอล',  href: '/keyword/แทงบอลเกาหลี' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#121212]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-[#D32F2F] flex items-center justify-center text-white font-bold text-base group-hover:bg-[#EF5350] transition-colors">
            ♠
          </div>
          <span className="font-bold text-white text-lg tracking-tight">{SITE_NAME}</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="เมนูหลัก">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="#"
            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white border border-[#2A2A2A] hover:border-[#FFC107]/50 rounded-lg transition-all duration-200"
          >
            เข้าสู่ระบบ
          </Link>
          <Link
            href="#"
            className="px-4 py-2 text-sm font-semibold text-black bg-[#FFC107] hover:bg-[#FFD54F] rounded-lg transition-colors"
          >
            สมัครเลย
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
          aria-label="เปิด/ปิดเมนู"
          aria-expanded={open}
        >
          <span className={`block h-0.5 w-5 bg-gray-400 transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-5 bg-gray-400 transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-5 bg-gray-400 transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-white/5 bg-[#1E1E1E] px-4 py-4 flex flex-col gap-1" aria-label="เมนูมือถือ">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2">
            <Link
              href="#"
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm font-medium text-center text-gray-300 border border-[#2A2A2A] rounded-lg hover:bg-white/5 transition-all"
            >
              เข้าสู่ระบบ
            </Link>
            <Link
              href="#"
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm font-semibold text-center text-black bg-[#FFC107] hover:bg-[#FFD54F] rounded-lg transition-colors"
            >
              สมัครเลย — รับเครดิตฟรี
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
