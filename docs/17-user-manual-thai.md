# 17. คู่มือการใช้งานระบบภาษาไทยฉบับสมบูรณ์ (User Manual - Thai)

## 1. การเริ่มต้นใช้งานและสลับบทบาท
1. เปิดระบบ AMGOAL ที่หน้าแรก (**Executive Dashboard**) เพื่อดู KPI 12 ตัวชี้วัด กราฟ 10 แผนภาพ และ Governance Insights
2. ใช้ตัวเลือก **บทบาทผู้ใช้งาน (12 Roles)** บน Header ด้านบนเพื่อทดสอบสิทธิ์ที่แตกต่างกัน เช่น `Data Steward`, `Data Owner`, `Privacy Officer / DPO`, `Security Officer`, `Executive`
3. กดปุ่ม **"ชุดสาธิต (5 Scenarios)"** เพื่อเปิดทางลัดเข้าสู่สถานการณ์สาธิตทีละขั้นตอน

## 2. การค้นหาและขึ้นทะเบียนชุดข้อมูล
- ไปที่ **Data Catalog** (`/data/catalog`) เพื่อค้นหา กรอง เปรียบเทียบสูงสุด 3 ชุดข้อมูล และคลิกเปิดหน้า **15-Tab Asset Detail**
- ไปที่ **ลงทะเบียนชุดข้อมูล** (`/data/registry`) เพื่อกรอกข้อมูลชุดข้อมูลใหม่ ระบบจะเพิ่มเข้า Catalog พร้อมสร้างคำขออนุมัติและบันทึก Audit Log

## 3. การตรวจคุณภาพข้อมูลและสายธารข้อมูล
- ไปที่ **Quality Rules** (`/quality/rules`) เพื่อกด **Run Validation** หรือสร้างกฎใหม่ใน Rule Builder
- ไปที่ **Node Graph & Lineage** (`/lineage`) คลิกเลือก Node แล้วกด **Run Impact Analysis** เพื่อดู API/Dashboard ปลายทางที่ได้รับผลกระทบ

## 4. การอนุมัติคำขอและทดสอบ API
- ไปที่ **Approval Queue** (`/governance/approvals`) สลับ Role ให้ตรงกับขั้นตอนปัจจุบัน (เช่น `Data Steward` สำหรับ `steward_review`) แล้วกด **Approve / Return / Reject**
- ไปที่ **API Catalog & Console** (`/services/apis`) เลือก Endpoint แล้วกด **Send Simulated Request** เพื่อดูผล JSON จำลองและ Audit ID

## 5. การรีเซ็ตข้อมูลสาธิต
กดปุ่ม **Reset Demo** บน Header ด้านขวาบนเพื่อล้างข้อมูลที่แก้ไขใน `localStorage` และกลับสู่ชุดข้อมูลเริ่มต้นทั้งหมด
