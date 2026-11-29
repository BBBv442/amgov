# 19. คู่มือการติดตั้งและเผยแพร่ผ่าน GitHub Pages (GitHub Deployment & Mockup Guide)

## เหตุใดจึงเปิดผ่าน GitHub Pages ได้ทันที
1. ใช้ `HashRouter` จาก `react-router-dom` ทำให้การเปิดลิงก์ย่อยหรือกด Refresh ไม่เกิด HTTP 404 บน Static Hosting
2. ตั้งค่า `base: './'` ใน `vite.config.ts` เพื่อให้ Asset Paths ทำงานได้ในทุกชื่อ Repository Subpath
3. ไม่พึ่งพา Backend Server หรือ Database ภายนอก (ใช้ `localStorage` + Synthetic Seed Data)

## การแก้ไขปัญหา `https://<user>.github.io/src/main.tsx 404 Not Found`
สาเหตุที่พบ error นี้เกิดจากการตั้งค่า GitHub Pages เป็น **Deploy from a branch (`main` / `/root`)** ซึ่งเป็นการนำไฟล์ `index.html` ต้นฉบับ (ที่ยังเรียก `<script src="/src/main.tsx">`) ไปแสดงโดยตรงโดยไม่ได้ผ่านการ Build ด้วย Vite (`npm run build`)

**วิธีแก้ไข:**
1. ไปที่ GitHub Repository → **Settings → Pages → Build and deployment**
2. เปลี่ยน **Source** จาก `Deploy from a branch` เป็น **`GitHub Actions`**
3. ตรวจสอบในแท็บ **Actions** ว่า Workflow `Deploy AMGOAL Prototype to GitHub Pages` รันสำเร็จ (สีเขียว) ระบบจะนำโฟลเดอร์ `./dist` ที่ Build เป็น `./assets/index-*.js` แล้วไปขึ้นหน้าเว็บแทน

## ขั้นตอน CI/CD อัตโนมัติ (`.github/workflows/deploy.yml`)

```mermaid
flowchart LR
    PUSH[Push to main] --> CI[GitHub Actions Runner]
    CI --> LINT[npm run lint - tsc]
    LINT --> TEST[npm test - 7 Unit Tests]
    TEST --> BUILD[npm run build - Vite ./dist]
    BUILD --> PAGES[Deploy to GitHub Pages]
```

## ข้อจำกัดของ Mockup และแนวทางสู่ Production
- **ข้อจำกัด**: Role Switcher เป็นการจำลอง ไม่มี SSO/MFA จริง การทดสอบ API และ Disposal Certificate เป็นการจำลองฝั่งเบราว์เซอร์
- **Production Target**: เชื่อมต่อ IdP (OIDC/SAML), API Gateway + mTLS จริง, PostgreSQL/Data Lakehouse และ WORM Audit Storage
