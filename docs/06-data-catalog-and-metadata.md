# 06. แค็ตตาล็อกข้อมูลและเมทาดาทา (Data Catalog & Metadata)

## คุณสมบัติของ Data Catalog (`/data/catalog`)
- รองรับชุดข้อมูลจำลอง 32+ รายการ พร้อมระบบค้นหา กรองตาม Domain, Classification, Lifecycle Stage และ Favorites
- **Asset Comparison**: เปรียบเทียบคุณสมบัติของชุดข้อมูลได้พร้อมกันสูงสุด 3 รายการ
- **15-Tab Data Asset Detail**: เจาะลึกทุกมิติของชุดข้อมูลในหน้าเดียว ได้แก่ Overview, Business Metadata, Technical Metadata, Data Dictionary, Classification & Security, Data Quality, Data Lineage, Data Lifecycle, Ownership & Stewardship, Privacy & PDPA, Sharing & Access Rules, Connected APIs, Connected Dashboards, Retention & Disposal และ Audit History

## มาตรฐานฟิลด์ตัวอย่าง (`FIU_SAMPLE_TRANSACTION`)
ชุดข้อมูล `DEMO-ASSET-001` แสดงตัวอย่างโครงสร้างฟิลด์ที่ถูกปกปิดตัวตน (Tokenized) เช่น `transaction_id`, `customer_reference_token`, `amount_band`, `currency_code`, `source_institution_code`, `risk_score_band` และ `classification_level` โดยระบบจะ Mask ค่าตัวอย่างอัตโนมัติหากบทบาทผู้ใช้งานไม่มีสิทธิ์ `unmaskTokenizedPreview`
