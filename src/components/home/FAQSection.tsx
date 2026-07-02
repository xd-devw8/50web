'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'เว็บพนันเกาหลีเล่นเว็บไหนดี?',
    a: 'เว็บพนันเกาหลีที่ดีควรมีใบอนุญาต ระบบฝากถอนออโต้ ไม่มีขั้นต่ำ และมีบริการลูกค้า 24 ชั่วโมง เว็บของเราตรงตามทุกเกณฑ์ พร้อมโปรโมชั่นเครดิตฟรีสำหรับสมาชิกใหม่ทุกคน',
  },
  {
    q: 'เว็บพนันเกาหลีถูกกฎหมายไหม?',
    a: 'การพนันออนไลน์อยู่ภายใต้กฎระเบียบของแต่ละประเทศ เว็บของเราดำเนินการภายใต้ใบอนุญาตสากลและให้บริการเพื่อความบันเทิงเท่านั้น ผู้ใช้ควรตรวจสอบกฎหมายในพื้นที่ของตนก่อนเล่น',
  },
  {
    q: 'วิธีสมัครเว็บพนันเกาหลี?',
    a: 'สมัครง่ายมาก! กดปุ่ม "สมัครเลย" กรอกเบอร์โทรศัพท์และรหัสผ่าน ยืนยัน OTP รับเครดิตฟรีทันที ใช้เวลาไม่ถึง 2 นาที สามารถเล่นได้เลย',
  },
  {
    q: 'เว็บพนันเกาหลีฝากถอนยังไง?',
    a: 'ระบบฝากถอนออโต้ 100% รองรับทุกธนาคารไทยและ PromptPay ฝากขั้นต่ำไม่มี ถอนภายใน 1-5 นาที ไม่ต้องรอแอดมิน ทำรายการได้ตลอด 24 ชั่วโมง',
  },
  {
    q: 'เว็บพนันเกาหลีมีเกมอะไรบ้าง?',
    a: 'ครบทุกประเภท! สล็อตออนไลน์กว่า 1,000 เกม บาคาร่าสด รูเล็ต ไฮโล เสือมังกร แทงบอลทุกลีก ทั้ง K-League พรีเมียร์ลีก และอีสปอร์ต',
  },
  {
    q: 'เว็บพนันเกาหลีถอนเงินเข้าบัญชีไทยได้ไหม?',
    a: 'ได้เลยครับ! ถอนเงินเข้าบัญชีธนาคารไทยได้ทุกธนาคาร ทั้ง กรุงเทพ กสิกร ไทยพาณิชย์ กรุงไทย ออมสิน และ PromptPay อัตโนมัติ ไม่มีค่าธรรมเนียม',
  },
  {
    q: 'เว็บพนันเกาหลีแจกเครดิตฟรีไหม?',
    a: 'แจกทุกวัน! สมาชิกใหม่รับเครดิตฟรีทันที สมาชิกเก่ามีโบนัสฝากเงิน คืนยอดเสีย และโปรโมชั่นพิเศษทุกสัปดาห์ ติดตามโปรล่าสุดได้ที่หน้าโปรโมชั่น',
  },
  {
    q: 'เว็บพนันเกาหลีปลอดภัยไหม?',
    a: 'ปลอดภัย 100%! ใช้ระบบเข้ารหัส SSL 256-bit ข้อมูลส่วนตัวไม่มีการเผยแพร่ ระบบยืนยันตัวตน 2 ขั้นตอน และมีทีมรักษาความปลอดภัยตลอด 24 ชั่วโมง',
  },
  {
    q: 'คนไทยในเกาหลีเล่นเว็บพนันไหน?',
    a: 'คนไทยในเกาหลีใต้นิยมเล่นเว็บพนันออนไลน์ที่รับ Baht โดยตรง ฝากถอนง่าย มีแอดมินภาษาไทย เว็บของเราเปิดให้บริการมากกว่า 5 ปี มีฐานลูกค้าคนไทยในเกาหลีมากกว่า 50,000 คน',
  },
  {
    q: 'เว็บพนันเกาหลีขั้นต่ำกี่บาท?',
    a: 'ไม่มีขั้นต่ำในการเล่น! เริ่มเดิมพันได้ตั้งแต่ 1 บาท สำหรับการฝากเงินครั้งแรก ไม่มีขั้นต่ำเช่นกัน เหมาะสำหรับมือใหม่ที่อยากทดลองก่อนลงทุนจริง',
  },
]

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-20 bg-[#0D0D0D] border-t border-[#2A2A2A]" aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <p className="text-[#FFC107] text-sm font-semibold uppercase tracking-wider mb-2">FAQ</p>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold text-white">
            คำถามที่พบบ่อย
          </h2>
          <p className="text-gray-400 mt-3">เกี่ยวกับ เว็บพนันเกาหลี สำหรับคนไทย</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl border transition-all duration-200 ${
                open === i ? 'border-[#D32F2F]/50 bg-[#1E1E1E]' : 'border-[#2A2A2A] bg-[#1A1A1A]'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={open === i}
              >
                <span className="font-semibold text-white text-sm sm:text-base">{faq.q}</span>
                <span
                  className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border transition-all duration-200 ${
                    open === i
                      ? 'bg-[#D32F2F] border-[#D32F2F] text-white rotate-45'
                      : 'border-[#2A2A2A] text-gray-400'
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>

              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-gray-300 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
