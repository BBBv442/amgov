# AMGOAL — ระบบธรรมาภิบาลข้อมูล สำนักงาน ปปง. (AMLO Data Governance Mockup)

**AMGOAL** เป็นเว็บแอปพลิเคชันต้นแบบ (Interactive Mockup) สำหรับระบบธรรมาภิบาลข้อมูลทางการเงินของ **สำนักงานป้องกันและปราบปรามการฟอกเงิน (สำนักงาน ปปง.)** ออกแบบให้สอดคล้องกับมาตรฐานสากล **FATF Recommendations**, แนวปฏิบัติที่ดีของหน่วยข่าวกรองทางการเงินต่างประเทศ (**FinCEN, AUSTRAC, FINTRAC, Egmont Group**) และ **พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)**

## คุณสมบัติหลักของระบบ
1. **ภาพรวมธรรมาภิบาลข้อมูล (Executive Overview):** สรุปคะแนนคุณภาพข้อมูล 6 มิติ คำขอรออนุมัติ ปริมาณการเรียกใช้ API ความปลอดภัยสูง และตารางเปรียบเทียบมาตรฐาน FATF / FIU / PDPA
2. **Node Graph เส้นทางและการเรียกใช้ข้อมูล (Data Lineage & Usage Graph):** แผนภาพ Interactive Node Graph แสดงการไหลของข้อมูลจากหน่วยงานต้นทาง (ธนาคารพาณิชย์, VASP, DOPA/DBD, Egmont FIU) ผ่านแกนกลาง Quality Gate และ PDPA Vault ไปสู่ช่องทางใช้งาน 3 รูปแบบ:
   - **API Call** (mTLS 1.3 + OAuth 2.0 FAPI + HMAC-SHA256)
   - **File Download** (Encrypted AES-256 / PGP + Watermark + Approval ID)
   - **Dashboard Analytics** (Aggregated & K-Anonymized Zero-PII)
3. **การตรวจสอบคุณภาพข้อมูล 6 มิติและ PDPA Masking:** รันกฎการตรวจสอบคุณภาพข้อมูลอัตโนมัติ พร้อมจำลองการปกปิดข้อมูลส่วนบุคคลตามสิทธิ์ผู้ใช้งาน (`Data Steward`, `DPO`, `FIU Analyst`)
4. **วงจรชีวิตข้อมูลและการอนุมัติ (Lifecycle & Dual-Approval):** จัดการชุดข้อมูลครบ 5 ระยะ พร้อมคิวอนุมัติคำขอใช้ข้อมูลระหว่างหน่วยงานรัฐ-เอกชน ที่บันทึกลง Audit Trail ทันที
5. **API Security & Immutable Audit Trail:** ทะเบียน API ความปลอดภัยสูง พร้อมปุ่มจำลองการเรียกใช้ API และระบบค้นหา/ส่งออกประวัติการตรวจสอบย้อนกลับเป็นไฟล์ CSV
6. **เอกสารประกอบการใช้งานฉบับสมบูรณ์:** มีคู่มือการใช้งานภายในแอปพลิเคชันและในโฟลเดอร์ `docs/USER_GUIDE.md`

---

## การติดตั้งและเปิดใช้งานบนเครื่อง (Local Development)

```bash
# 1. ติดตั้งแพ็กเกจที่จำเป็น
npm install

# 2. เปิดเซิร์ฟเวอร์พัฒนาที่ http://localhost:3000
npm run dev

# 3. รัน Unit Tests ตรวจสอบตรรกะธรรมาภิบาลและ PDPA Masking
npx --yes tsx --test src/utils/governanceLogic.test.ts

# 4. สร้างไฟล์ Static Build สำหรับนำไปโฮสต์
npm run build
```

## การนำเสนอผ่าน GitHub Pages (Zero-Backend Static Hosting)
โปรเจกต์นี้ตั้งค่า `base: './'` ใน `vite.config.ts` และจัดเก็บสถานะการทดลองใช้งานไว้ใน `localStorage` ของเบราว์เซอร์ จึงสามารถเปิดผ่าน **GitHub Pages** ได้ทันทีโดยไม่ต้องมีฐานข้อมูลหรือ Server:

1. สร้าง Repository บน GitHub และ Push โค้ดขึ้น Branch `main`
2. ไปที่ **Settings → Pages → Build and deployment** แล้วเลือก Source เป็น **GitHub Actions**
3. ไฟล์ `.github/workflows/deploy-pages.yml` จะทำการ Build (`npm run build`) และเผยแพร่โฟลเดอร์ `dist/` ขึ้น GitHub Pages ให้อัตโนมัติ

ดูคู่มือการใช้งานโดยละเอียดเพิ่มเติมได้ที่ [docs/USER_GUIDE.md](docs/USER_GUIDE.md)
