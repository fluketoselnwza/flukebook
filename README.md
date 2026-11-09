# FLUKEBOOK

แพลตฟอร์มอีบุ๊กและนิยาย Modern Editorial Bookstore ใช้ Next.js App Router, TypeScript, Tailwind CSS 4 และ Lucide

## เริ่มใช้งาน

ต้องใช้ Node.js 20.9 ขึ้นไป แนะนำ Node.js 22

```bash
npm ci
npm run dev
```

เปิด http://127.0.0.1:3000

```bash
npm run typecheck
npm run build
npm run test:smoke
npm start
```

โปรเจกต์ใช้ static export เพื่อเผยแพร่เดโมได้ง่าย ผลลัพธ์อยู่ใน `out/` โดย `npm start` จะเปิด static preview server ที่รวมไว้ในโปรเจกต์ การเชื่อมต่อ backend จะทำผ่าน client service layer

## หน้าและโครงสร้าง

| Route group | เส้นทาง | หน้าที่ |
| --- | --- | --- |
| `(storefront)` | `/` | Home, หนังสือคัดสรร, หมวดหมู่, carousel |
| `(storefront)` | `/store` | ค้นหา กรองหมวดหมู่ เรียงลำดับ |
| `(storefront)` | `/store/[id]` | รายละเอียด สารบัญ รีวิว ทดลองอ่าน ตะกร้า |
| `(storefront)` | `/novels`, `/novels/[id]` | นิยายสามเรื่อง และสารบัญเรื่องละ 12 ตอน |
| `(storefront)` | `/membership` | เปรียบเทียบแผน รายเดือน/ปี ยืนยันแผนสาธิต |
| `(reader)` | `/read/[id]/[chapter]` | Reader ปรับตัวอักษร โหมดกลางคืน บุ๊กมาร์ก และเปลี่ยนตอน |
| `(member)` | `/library` | หนังสือที่มี รายการโปรด และอ่านต่อ |
| `(member)` | `/account` | แก้ไขชื่อ อีเมล และการแจ้งเตือน |
| `(admin)` | `/admin` | ข้อมูลสรุป กราฟ ค้นหา เปลี่ยนสถานะหนังสือ และสมาชิกตัวอย่าง |

- `src/components/` — ส่วนประกอบใช้ซ้ำ, layout, provider และ barrel exports
- `src/features/` — ส่วนแสดงผลแต่ละหน้า
- `src/hooks/use-dialog.ts` — จัดการ focus, Escape และ focus trap
- `src/lib/data.ts` — typed mock books, novels และ chapters
- `src/lib/api.ts` — typed HTTP adapter, ApiError และ services
- `src/app/globals.css` — tokens, Tailwind theme, ปกหนังสือ CSS, responsive styles

## Design tokens

Forest `#172B26`, Ivory `#F8F6F1`, Gold `#C7A879`, Sage `#E7EDE7` กำหนดเป็น CSS custom properties และ Tailwind theme เช่น `bg-forest`, `text-gold` ฟอนต์ Noto Sans Thai / Noto Serif Thai / DM Sans พร้อม system fallback

## การทดลองใช้งาน

เพิ่มหนังสือลงตะกร้าจากหน้ารายละเอียด แล้วเปิดไอคอนตะกร้าเพื่อยืนยันรายการสาธิต หนังสือจะปรากฏในชั้นหนังสือ จากนั้นเปิดอ่านและเปลี่ยนบท ความคืบหน้าจะถูกบันทึกในอุปกรณ์ รายการโปรด บุ๊กมาร์ก แผนสมาชิก และโปรไฟล์ใช้ localStorage ไม่มีการเก็บเงินหรือสร้างบัญชีจริง

หน้าตัวอ่านเปิดให้ทดลองบทแรกสำหรับหนังสือที่ยังไม่มีในชั้น ส่วนนิยายตัวอย่างอ่านได้ครบทุกตอน การจำกัดการอ่านนี้เป็นเพียง UI สาธิต เนื้อหาของ static export ไม่ได้รับการป้องกันด้วยระบบสิทธิ์

Admin เป็นพื้นที่สาธิตสาธารณะ ไม่ใช่ระบบหลังบ้านที่มีการยืนยันตัวตน สามารถเพิ่ม แก้ไข และเปลี่ยนสถานะหนังสือใน Admin โดยเก็บใน localStorage แยกจากข้อมูล storefront

## เชื่อม Backend ภายหลัง

คัดลอก `.env.example` เป็น `.env.local` และตั้ง `NEXT_PUBLIC_API_URL` เช่น `https://api.example.com` อะแดปเตอร์จะใช้ HTTP แทน mock เมื่อกำหนดค่านี้ ต้อง build ใหม่หลังเปลี่ยน public environment variables

| Service | Endpoint | ผลลัพธ์ที่คาดหวัง |
| --- | --- | --- |
| bookService.list | GET `/books` | `Book[]` |
| bookService.get | GET `/books/:id` | `Book` |
| novelService.list | GET `/novels` | Novel list |
| novelService.chapters | GET `/novels/:id/chapters` | Chapter list |
| accountService.get/update | GET/PATCH `/account` | `Profile` |
| libraryService.list | GET `/library` | Book ID array |
| libraryService.saveProgress | PUT `/library/progress` | `{ bookId, chapter }` |

ปัจจุบัน Store ใช้ bookService.list พร้อม loading/error/retry ส่วนหน้าอื่นใช้ typed mock และ localStorage โดยตรง เตรียม methods ไว้สำหรับเปลี่ยน adapter ในขั้นต่อไป ก่อนใช้งานจริงต้องเพิ่ม authentication, authorization ที่ server, validation, payment provider, chapter delivery และ database persistence

Static routes สร้างจาก mock data ขณะ build เมื่อเปลี่ยนไปใช้เนื้อหาแบบ dynamic ควรถอด `output: 'export'`, ปรับ generateStaticParams ตามแหล่งข้อมูล และ deploy บน Next.js runtime

## Accessibility และ states

มี `lang="th"`, semantic landmarks, skip link, labels, focus-visible, keyboard focus trap, Escape และคืน focus สำหรับ dialog, live toast, reduced-motion, loading skeleton, empty search/library/cart, route error boundary และหน้า 404 รองรับ responsive ตั้งแต่มือถือถึง desktop

## การตรวจสอบ

ใช้ `npm run typecheck` และ `npm run build` เพื่อตรวจ TypeScript และ static routes `npm run test:smoke` ตรวจหน้า HTML, ลิงก์ภายใน, local assets และ lang attribute จากผล build การตรวจเบราว์เซอร์อัตโนมัติอาจต้องใช้ Browser plugin ที่เชื่อมต่อได้ในเครื่องผู้ใช้งาน
