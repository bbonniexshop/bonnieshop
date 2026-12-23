# Bonnie Shop

ร้านเติมเกมออนไลน์ด้วย Next.js + Supabase พร้อม deploy บน Vercel

## 1) ติดตั้ง
ต้องมี Node.js 20.9 ขึ้นไป และบัญชี GitHub, Supabase, Vercel

```bash
npm install
cp .env.example .env.local
npm run dev
```

เปิด http://localhost:3000

## 2) ตั้งค่า Supabase
โปรเจกต์ Supabase ของคุณ:
- Project URL: `https://nctmetgpqdrxvaomfgew.supabase.co`
- Publishable key: ใช้ค่าที่คุณให้ไว้ก่อนหน้านี้ (ขึ้นต้น `sb_publishable_`)

ใส่ค่าใน `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://nctmetgpqdrxvaomfgew.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ใส่_publishable_key_ของคุณ
```

จากนั้นไปที่ Supabase > SQL Editor > New query เปิดไฟล์ `supabase/schema.sql` คัดลอกทั้งหมด แล้วกด Run

## 3) เพิ่มสินค้า
ใน Supabase > Table Editor > products กด Insert row:
- game_id: เลือก UUID ของเกมจากตาราง games
- name: ชื่อแพ็กเกจ เช่น 100 Diamonds
- price: ราคาเป็นตัวเลข
- details: รายละเอียดแพ็กเกจ
- active: true

เพิ่มสินค้าแยกตามเกมตามต้องการ

## 4) สร้างแอดมิน
1. Supabase > Authentication > Users > Add user
2. สร้างอีเมลและรหัสผ่านสำหรับแอดมิน
3. คัดลอก UUID ของ user
4. SQL Editor รันคำสั่ง (แทน UUID):
```sql
insert into public.admin_users(user_id) values ('UUID-ของ-แอดมิน');
```
5. เข้า `/admin` เพื่อจัดการสถานะออเดอร์

## 5) Deploy ขึ้น Vercel
1. สร้าง GitHub repository ชื่อ `bonnie-shop`
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น GitHub
3. เข้า Vercel > Add New > Project > Import Git Repository
4. เลือก `bonnie-shop` แล้วกด Deploy
5. ใน Vercel > Project Settings > Environment Variables เพิ่ม:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. กด Redeploy
7. ตั้งชื่อโดเมนเป็น `bonnieshop.vercel.app` หากชื่อนี้ยังว่าง

## หมายเหตุสำคัญ
- ระบบนี้เป็นรุ่นเริ่มต้น: ลูกค้าสั่งซื้อแบบ guest ได้, ตรวจสอบออเดอร์ด้วยเลขออเดอร์และช่องทางติดต่อ, แอดมินเติมเกมด้วยตนเอง และอัปเดตสถานะออเดอร์
- ยังไม่ได้เชื่อม payment gateway อัตโนมัติ การชำระเงินให้แอดมินแจ้งช่องทางและตรวจสอบเองก่อนเปลี่ยนสถานะ
- อย่าใส่ Supabase `service_role` key ในตัวแปร `NEXT_PUBLIC_*` หรือในโค้ดหน้าเว็บเด็ดขาด
- หากมีออเดอร์แล้ว ให้ปิดสินค้า (`active=false`) แทนการลบสินค้าออกจากฐานข้อมูล
