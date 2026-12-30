# FLUKEBOOK

แพลตฟอร์มอีบุ๊กและนิยาย Modern Editorial Bookstore ใช้ Next.js App Router, TypeScript, Tailwind CSS 4 และ Lucide

## เริ่มใช้งาน

ใช้ Node.js 22.12 ขึ้นไปเพื่อให้ Tailwind โหลด ES modules และ React ตรวจสถานะ ArrayBuffer ได้ หากใช้ nvm ให้รัน `nvm use` ในโฟลเดอร์โปรเจกต์เพื่อเลือก Node.js 22 ตาม `.nvmrc`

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

โปรเจกต์ใช้ Next.js runtime เพื่ออ่านเซสชันและตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์ ใช้ `npm run build` และ `npm start` บนโฮสต์ที่รองรับ Next.js/Node.js หากเคยเผยแพร่ `out/` จากรุ่น static ให้ถอน static deployment เดิมก่อนใช้ระบบแอดมินรุ่นนี้

## หน้าและโครงสร้าง

| Route group | เส้นทาง | หน้าที่ |
| --- | --- | --- |
| `(storefront)` | `/` | Home, หนังสือคัดสรร, หมวดหมู่, carousel |
| `(storefront)` | `/store` | ค้นหา กรองหมวดหมู่ เรียงลำดับ |
| `(storefront)` | `/store/[id]` | รายละเอียด สารบัญ รีวิว ทดลองอ่าน ตะกร้า |
| `(storefront)` | `/novels`, `/novels/[id]` | นิยายสามเรื่อง และสารบัญเรื่องละ 12 ตอน |
| `(storefront)` | `/membership` | เปรียบเทียบแผน รายเดือน/ปี ยืนยันแผนสาธิต |
| `(storefront)` | `/login` | เข้าสู่ระบบด้วยอีเมลและรหัสผ่าน |
| `(storefront)` | `/register` | สมัครด้วยอีเมลและรหัสผ่าน แล้วเข้าสู่ระบบทันที |
| `(reader)` | `/read/[id]/[chapter]` | Reader ปรับตัวอักษร โหมดกลางคืน บุ๊กมาร์ก และเปลี่ยนตอน |
| `(member)` | `/library` | หนังสือที่มี รายการโปรด และอ่านต่อ |
| `(member)` | `/account` | ดูบัญชีที่เข้าสู่ระบบ แก้ไขการตั้งค่าอ่าน และออกจากระบบ |
| `(admin)` | URL จากเมนู Admin | ระบบจัดการตัวอย่างสำหรับบัญชีที่ได้รับสิทธิ์ |

- `src/components/` — ส่วนประกอบใช้ซ้ำ, layout, provider และ barrel exports
- `src/features/` — ส่วนแสดงผลแต่ละหน้า
- `src/hooks/use-dialog.ts` — จัดการ focus, Escape และ focus trap
- `src/lib/data.ts` — typed mock books, novels และ chapters
- `src/lib/api.ts` — typed HTTP adapter, ApiError และ services
- `src/app/globals.css` — tokens, Tailwind theme, ปกหนังสือ CSS, responsive styles

## Design tokens

Forest `#172B26`, Ivory `#F8F6F1`, Gold `#C7A879`, Sage `#E7EDE7` กำหนดเป็น CSS custom properties และ Tailwind theme เช่น `bg-forest`, `text-gold` ฟอนต์ Noto Sans Thai / Noto Serif Thai / DM Sans พร้อม system fallback

## การทดลองใช้งาน

เพิ่มหนังสือลงตะกร้าจากหน้ารายละเอียด แล้วเปิดไอคอนตะกร้าเพื่อยืนยันรายการสาธิต หนังสือจะปรากฏในชั้นหนังสือ จากนั้นเปิดอ่านและเปลี่ยนบท ความคืบหน้า รายการโปรด บุ๊กมาร์ก แผนสมาชิก และการตั้งค่าอ่านใช้ localStorage การซื้อเป็นรายการสาธิต

นิยายเรื่องสั้น **ร้านหนังสือในวันที่ฝนพรำ** เปิดได้ที่ `/read/rain/1` มี Read, Cinema และ Audio ที่ใช้เวลาและตำแหน่งฉากร่วมกัน รองรับลิงก์ `?mode=read`, `?mode=cinema` หรือ `?mode=audio` และ `?scene=awning`, `?scene=letter` หรือ `?scene=tomorrow` เก็บตำแหน่งและการตั้งค่าในอุปกรณ์เดียวกัน การเล่นบนหน้าจอล็อกและปุ่มจากอุปกรณ์เสียงขึ้นกับเบราว์เซอร์และระบบปฏิบัติการ

ไฟล์ภาพและเสียงอยู่ใน `public/stories/rain/` ภาพใช้ ImageGen ในตัวจากโจทย์ภาพประกอบกวอชของหน้าร้านใต้ฝน เคาน์เตอร์กับจดหมาย หน้าต่างกับโคมไฟ และตัวละครมินกับธีร์บนพื้นโปร่งใส ดนตรีและเอฟเฟกต์ต้นฉบับสร้างด้วย Sound

หนังสือ PDF **ปล่อยวาง อย่างอ่อนโยน** อยู่ในชั้นหนังสือของบัญชีแอดมิน เปิดอ่านทั้ง 73 หน้าได้ที่ `/read/gentle-letting-go` เมื่อเข้าสู่ระบบ ตัวอ่านจดจำหน้าล่าสุดในเครื่องและปรับซูมได้ ไฟล์จริงและปกอยู่ใน `content/ebooks/gentle-letting-go/` และเซิร์ฟเวอร์ตรวจสิทธิ์ก่อนส่งไฟล์

หน้าตัวอ่านเปิดให้ทดลองบทแรกสำหรับหนังสือที่ยังไม่มีในชั้น ส่วนนิยายตัวอย่างอ่านได้ครบทุกตอน การจำกัดการอ่านยังเป็นระบบสาธิตฝั่ง UI

Admin จำกัดการเข้าถึงตามบัญชีที่ได้รับสิทธิ์ ส่วนการเพิ่ม แก้ไข และเปลี่ยนสถานะหนังสือใน Dashboard ยังใช้ localStorage แยกจากแค็ตตาล็อกจริง

## ตั้งค่าการเข้าสู่ระบบและสิทธิ์แอดมิน

1. ตั้ง `NEXT_PUBLIC_SUPABASE_URL` และ `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` ตาม `.env.example`
2. สร้างผู้ใช้พร้อมอีเมลและรหัสผ่านใน Supabase Dashboard → Authentication → Users แล้วคัดลอก User UID ของบัญชีที่ต้องการให้สิทธิ์ Admin ไปใส่ `FLUKEBOOK_ADMIN_USER_IDS` คั่นด้วยจุลภาคหากมีหลายบัญชี
3. ตั้ง `FLUKEBOOK_ADMIN_SLUG` เป็นค่าสุ่ม 20–100 ตัวอักษร (ตัวอักษรอังกฤษ ตัวเลข `_` และ `-`) เช่นค่าจาก `node -p "require('node:crypto').randomBytes(24).toString('hex')"` แล้วเริ่มเซิร์ฟเวอร์ใหม่

เก็บรายการ UID กับ slug ใน `.env.local` หรือ environment ฝั่งเซิร์ฟเวอร์ หลังเข้าสู่ระบบ เมนู Admin จะปรากฏเฉพาะบัญชีที่อยู่ในรายการ เซิร์ฟเวอร์ตรวจเซสชัน Supabase และ UID ทุกครั้งที่เปิดหน้าแอดมิน จากนั้นส่ง 404 เมื่อ path หรือสิทธิ์ไม่ตรง

หน้า `/login` มีลิงก์สมัครสมาชิกไปยัง `/register` เปิดการสมัครด้วยอีเมลใน Supabase Auth แล้วปิด **Confirm email** ที่ Authentication → Sign In / Providers → Email เมื่อสมัครสำเร็จ ผู้ใช้จะเข้าหน้าบัญชีทันที

## เชื่อม Backend ภายหลัง

### แค็ตตาล็อก Supabase

1. เปิด SQL Editor ของโปรเจกต์ Supabase แล้วรันไฟล์ [migration แค็ตตาล็อก](supabase/migrations/20261228000000_create_flukebook_catalog.sql) หนึ่งครั้ง เพื่อสร้างตาราง `flukebook_books` และเพิ่มหนังสือเดโม 6 เล่ม
2. ตั้ง `NEXT_PUBLIC_SUPABASE_URL` เป็น Project URL และ `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` เป็น Publishable key (`sb_publishable_…`) ใน `.env.local` หรือ environment ของระบบ build
3. เปิด `/store` จาก `npm run dev` หรือ build ใหม่ก่อนเผยแพร่

ถ้าโปรเจกต์จำกัดตารางที่เปิดให้ Data API ให้เปิด `public.flukebook_books` ที่ Integrations → Data API → Settings

หน้าร้านอ่านเฉพาะหนังสือที่เผยแพร่แล้วและมีเส้นทางจาก `src/lib/data.ts` ผ่าน Supabase Data API ผู้เข้าชมอ่านแค็ตตาล็อกได้ผ่าน RLS ส่วนการแก้ไขข้อมูลให้ทำผ่าน Supabase Dashboard หน้ารายละเอียด ตัวอ่าน ตะกร้า และข้อมูลใน Admin ยังใช้ระบบเดโม การเพิ่ม ID หนังสือใหม่ในแค็ตตาล็อกต้องเพิ่มใน `src/lib/data.ts` และ build ใหม่ด้วย

### HTTP API สำหรับ backend อื่น

คัดลอก `.env.example` เป็น `.env.local` และตั้ง `NEXT_PUBLIC_API_URL` เช่น `https://api.example.com` อะแดปเตอร์จะใช้ HTTP แทน mock เมื่อกำหนดค่านี้ ต้อง build ใหม่หลังเปลี่ยน public environment variables

`NEXT_PUBLIC_API_URL` มีผลก่อนการตั้งค่า Supabase ถ้าไม่มีทั้ง API URL และ Publishable key หน้าร้านจะใช้ข้อมูลเดโม

| Service | Endpoint | ผลลัพธ์ที่คาดหวัง |
| --- | --- | --- |
| bookService.list | GET `/books` | `Book[]` |
| bookService.get | GET `/books/:id` | `Book` |
| novelService.list | GET `/novels` | Novel list |
| novelService.chapters | GET `/novels/:id/chapters` | Chapter list |
| accountService.get/update | GET/PATCH `/account` | `Profile` |
| libraryService.list | GET `/library` | Book ID array |
| libraryService.saveProgress | PUT `/library/progress` | `{ bookId, chapter }` |

ปัจจุบัน Store ใช้ bookService.list พร้อม loading/error/retry การซื้อและตัวอ่านยังต้องเชื่อมบริการชำระเงิน การจัดส่งเนื้อหา และฐานข้อมูลเพื่อใช้จริง

## Accessibility และ states

มี `lang="th"`, semantic landmarks, skip link, labels, focus-visible, keyboard focus trap, Escape และคืน focus สำหรับ dialog, live toast, reduced-motion, loading skeleton, empty search/library/cart, route error boundary และหน้า 404 รองรับ responsive ตั้งแต่มือถือถึง desktop

## การตรวจสอบ

ใช้ `npm run typecheck` และ `npm run build` เพื่อตรวจ TypeScript และเส้นทาง ใช้ `npm run test:smoke` หลัง build เพื่อตรวจหน้าเว็บ ไฟล์ประกอบ และสิทธิ์เข้าหน้าบัญชีกับหน้าแอดมินในฐานะผู้เยี่ยมชม
