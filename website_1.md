# Next.js App Router Specification: Website #1

## 1. Project Overview
**Primary Keyword:** เว็บพนันเกาหลี
**Search Intent:** Navigational / Transactional
**Difficulty:** Hard
**เหตุผลที่เลือก Keyword นี้:** เป็น Keyword หลักที่มี Volume สูงสุด และเป็นคำแรกที่คนไทยในเกาหลีนึกถึงเมื่อต้องการหาเว็บเล่น

## 2. Keyword Strategy & Content Strategy
- **Primary Keyword:** เว็บพนันเกาหลี (ใช้เป็นแกนหลักของหน้า Home และ Title หลัก)
- **Secondary Keywords:** เว็บพนันออนไลน์เกาหลี, เว็บพนันคนไทยเกาหลี, เล่นพนันเกาหลี, เว็บพนันเชื่อถือได้เกาหลี, เว็บพนันอันดับ1เกาหลี (กระจายใน H2, H3 และเนื้อหาหลัก)
- **Long-tail Keywords:** เว็บพนันเกาหลีเว็บไหนดี, วิธีเล่นเว็บพนันเกาหลี, เว็บพนันเกาหลีฝากถอนไว, เว็บพนันเกาหลีไม่มีขั้นต่ำ, เว็บพนันเกาหลีสำหรับคนไทย, รีวิวเว็บพนันเกาหลี, เว็บพนันเกาหลีถูกกฎหมายไหม, สมัครเว็บพนันเกาหลี, เว็บพนันเกาหลีแจกเครดิตฟรี, เว็บพนันเกาหลีระบบออโต้ (ใช้สร้างบทความ Blog และหน้า Landing Page เฉพาะ)
- **LSI Keywords:** การพนันเกาหลี, คาสิโนเกาหลี, แทงบอลเกาหลี, สล็อตเกาหลี, บาคาร่าเกาหลี, ฝากถอนเกาหลี, โปรโมชั่นเกาหลี, เครดิตฟรีเกาหลี, เว็บตรงเกาหลี, โทบัก (แทรกในเนื้อหาเพื่อเพิ่ม Contextual Relevance)
- **FAQ Keywords:** เว็บพนันเกาหลีเล่นเว็บไหนดี?, เว็บพนันเกาหลีถูกกฎหมายไหม?, วิธีสมัครเว็บพนันเกาหลี?, เว็บพนันเกาหลีฝากถอนยังไง?, เว็บพนันเกาหลีมีเกมอะไรบ้าง?, คนไทยในเกาหลีเล่นเว็บพนันไหน?, เว็บพนันเกาหลีแจกเครดิตฟรีไหม?, เว็บพนันเกาหลีขั้นต่ำกี่บาท?, เว็บพนันเกาหลีถอนเงินเข้าบัญชีไทยได้ไหม?, เว็บพนันเกาหลีปลอดภัยไหม? (ใช้ทำ FAQ Section พร้อม Schema Markup)
- **Facebook Ads Interest:** Online gambling, Casino, Sports betting, Online casino, Gambling, Slot machine, Baccarat, Roulette, Poker, South Korea (ใช้เป็นแนวทางในการทำ Content ให้ตรงกับความสนใจของกลุ่มเป้าหมาย)

## 3. Site Structure & Pages
โครงสร้างหน้าเว็บประกอบด้วย:
1. **Home Page (`/`)**: หน้าหลัก เน้น Primary Keyword "เว็บพนันเกาหลี" รวมจุดเด่น โปรโมชั่น และทางเข้าเล่น
2. **Blog Listing Page (`/blog`)**: หน้ารวมบทความทั้งหมด แบ่งหมวดหมู่ตาม Long-tail Keywords
3. **Blog Detail Page (`/blog/[slug]`)**: หน้าอ่านบทความ เน้นให้ความรู้ รีวิว และตอบคำถาม FAQ
4. **Keyword Landing Page (`/keyword/[slug]`)**: หน้า Landing page สำหรับดัก Keyword เฉพาะ เช่น "เว็บพนันเกาหลีเว็บไหนดี"

## 4. Component List
- **Layout Components:**
  - `Navbar`: เมนูนำทางหลัก (Sticky, Responsive)
  - `Footer`: ข้อมูลติดต่อ, ลิงก์สำคัญ, และ SEO text
- **UI Components:**
  - `HeroSection`: แบนเนอร์หลักพร้อม Call-to-Action (CTA)
  - `FeatureCards`: แสดงจุดเด่น (ฝากถอนไว, ไม่มีขั้นต่ำ)
  - `GameCategories`: หมวดหมู่เกม (สล็อต, บาคาร่า, แทงบอล)
  - `BlogCard`: การ์ดแสดงพรีวิวบทความ
  - `FAQAccordion`: แสดงคำถาม-คำตอบที่พบบ่อย
  - `Breadcrumbs`: สำหรับ Navigation และ SEO
  - `TableOfContents`: สำหรับหน้าบทความยาวๆ

## 5. Root Config & Theme
สร้างไฟล์ `tailwind.config.js` หรือ `theme.ts` สำหรับ Custom สี เพื่อให้ปรับเปลี่ยน Theme ได้ง่าย:
```typescript
// theme.config.ts
export const theme = {
  colors: {
    primary: '#D32F2F', // สีหลัก (เช่น แดง/ทอง สำหรับคาสิโน)
    secondary: '#FFC107', // สีรอง
    background: '#121212', // สีพื้นหลัง (Dark mode นิยมในเว็บพนัน)
    text: '#FFFFFF', // สีตัวอักษร
    accent: '#4CAF50', // สีปุ่มเน้นย้ำ (เช่น ปุ่มสมัคร)
  }
}
```

## 6. SEO Specification
- **Meta Title & Description Pattern:**
  - *Home:* `เว็บพนันเกาหลี อันดับ 1 สำหรับคนไทย ฝากถอนไว ไม่มีขั้นต่ำ` | `รวมเว็บพนันเกาหลีที่ดีที่สุด เล่นง่าย ได้เงินจริง รองรับระบบออโต้ สมัครเลยรับเครดิตฟรี`
  - *Blog/Keyword:* `[Keyword] - อัปเดตล่าสุด 2024 | ชื่อแบรนด์` | `อ่านข้อมูลเกี่ยวกับ [Keyword] พร้อมรีวิวและคำแนะนำสำหรับคนไทยในเกาหลี...`
- **Open Graph Tags:** กำหนด `og:title`, `og:description`, `og:image`, `og:type` (website/article) ทุกหน้า
- **Schema Markup (JSON-LD):**
  - `Organization` / `WebSite` สำหรับหน้า Home
  - `Article` สำหรับหน้า Blog Detail
  - `FAQPage` สำหรับหน้าที่มี FAQ Section
- **Sitemap Strategy:** สร้าง `sitemap.xml` อัตโนมัติ (Dynamic Sitemap) ครอบคลุมทุกหน้า (Home, Blog, Keyword)
- **Internal Linking Strategy:**
  - ลิงก์จาก Home ไปยัง Keyword Landing Pages ที่สำคัญ
  - ลิงก์จาก Blog กลับมาที่ Home หรือหน้าสมัครสมาชิก (Contextual Links)
  - ใช้ Breadcrumbs ทุกหน้าย่อย
- **H1, H2 Structure:**
  - 1 หน้ามี `<h1>` เพียง 1 แท็ก (ต้องมี Primary/Secondary Keyword)
  - ใช้ `<h2>`, `<h3>` ลำดับความสำคัญของเนื้อหาอย่างถูกต้อง ห้ามข้ามระดับ

## 7. Responsive Design Requirements
- **Mobile First:** ออกแบบโดยคำนึงถึง Mobile ก่อน (ผู้ใช้ส่วนใหญ่มาจากมือถือ)
- **Mobile (320px - 767px):** Navbar เป็น Hamburger Menu, Layout เป็น 1 คอลัมน์, ปุ่ม CTA ขนาดใหญ่กดง่าย
- **Tablet (768px - 1023px):** ปรับ Grid เป็น 2 คอลัมน์, แสดงผลเนื้อหาให้พอดีหน้าจอ
- **Desktop (1024px ขึ้นไป):** แสดง Navbar เต็มรูปแบบ, Grid 3-4 คอลัมน์, มี Sidebar สำหรับหน้า Blog

## 8. Folder Structure (Next.js App Router)
```text
src/
├── app/
│   ├── layout.tsx           # Root Layout (Navbar, Footer, Theme Provider)
│   ├── page.tsx             # Home Page
│   ├── blog/
│   │   ├── page.tsx         # Blog Listing Page
│   │   └── [slug]/
│   │       └── page.tsx     # Blog Detail Page
│   ├── keyword/
│   │   └── [slug]/
│   │       └── page.tsx     # Keyword Landing Page
│   ├── sitemap.ts           # Dynamic Sitemap
│   └── robots.txt           # Robots.txt
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── HeroSection.tsx
│   │   ├── FAQAccordion.tsx
│   │   └── ...
│   └── seo/
│       └── SchemaMarkup.tsx
├── config/
│   └── theme.ts             # Root Config สำหรับสี
├── lib/
│   └── utils.ts             # Helper functions
└── public/
    └── images/              # Static assets
```
