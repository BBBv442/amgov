# 12. การคุ้มครองข้อมูลส่วนบุคคล (PDPA & Privacy Governance)

## กลไกการคุ้มครองข้อมูลในระดับ Technical Control (`/security/privacy`)

```mermaid
flowchart TD
    REQ[Access Request / API Call] --> PII{มีข้อมูลส่วนบุคคลหรือไม่?}
    PII -- ไม่ใช่ --> ALLOW[ให้บริการตามชั้นความลับ]
    PII -- ใช่ --> MIN[ตรวจ Data Minimization & Purpose]
    MIN --> DPIA[ประเมินความเสี่ยง DPIA<br/>For Legal / DPO Review]
    DPIA --> MASK[Pseudonymization / Tokenization<br/>Role-Aware Dynamic Masking]
    MASK --> AUDIT[บันทึก Audit Trail]
```

## ข้อสังเกตสำคัญตาม PDPA
- ข้อมูลตัวอย่างทั้งหมดเป็น Synthetic Tokens (`DEMO-CUST-0001`) ไม่ใช่ข้อมูลส่วนบุคคลจริง
- ปุ่ม Unmask Preview ใน Data Dictionary จะเปิดเผยข้อมูลได้เฉพาะบทบาทที่มีสิทธิ์ `unmaskTokenizedPreview` (`Data Owner`, `Data Steward`, `DPO`)
- มีระบบจำลอง **Breach Notification Drill (72 Hours)** เพื่อซ้อมขั้นตอนการระงับ Token และจัดทำรายงานเบื้องต้นส่ง DPO
