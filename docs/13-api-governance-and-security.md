# 13. ธรรมาภิบาลและความมั่นคง API (API Governance & Security)

## ลำดับการตรวจสอบ Zero Trust API Call (Sequence Diagram)

```mermaid
sequenceDiagram
    participant C as External / Internal Consumer
    participant GW as Zero Trust API Gateway (Sim)
    participant AUTH as OAuth 2.0 + mTLS Verifier
    participant POL as Masking & Scope Engine
    participant AUD as Immutable Audit Log
    C->>GW: Request + mTLS Cert + Bearer Token
    GW->>AUTH: Verify Cert & Scope Binding
    AUTH-->>GW: Token Valid (Scope Verified)
    GW->>POL: Fetch Asset & Apply Role Masking
    POL-->>GW: Masked / Tokenized Payload
    GW->>AUD: Append Audit Event (Latency + Result)
    GW-->>C: HTTP 200 JSON Response
```

## API Catalog & Testing Console (`/services/apis`)
- รวบรวม API จำลอง 20 Endpoints พร้อมเอกสารจำเพาะ 8 แท็บ
- ผู้ใช้สามารถทดสอบส่งคำขอผ่าน **API Testing Console** เพื่อดูผลลัพธ์ JSON จำลอง ค่า Latency และรหัส Audit ID ที่ถูกบันทึกทันที
- สามารถปรับแต่งกฎความปลอดภัยใน `/services/security` และทดสอบการบล็อกดาวน์โหลด `RESTRICTED` ใน `/services/downloads`
