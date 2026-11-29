# 04. กรอบธรรมาภิบาลข้อมูลและ 8 โดเมนหลัก (Data Governance Framework)

AMGOAL แบ่งโครงสร้างการกำกับดูแลข้อมูลออกเป็น 8 โดเมนหลัก (Data Domains) โดยมี Data Owner และ Data Steward รับผิดชอบร่วมกัน:

| รหัส | โดเมน (Domain) | ระดับความเสี่ยง | เป้าหมาย Quality KPI |
|------|----------------|-----------------|----------------------|
| DOM-01 | Financial Information (ข้อมูลทางการเงิน) | High | 95% |
| DOM-02 | Identity Information (ข้อมูลยืนยันตัวตน Tokenized) | High | 96% |
| DOM-03 | Transaction Information (ข้อมูลธุรกรรมจำลอง) | High | 94% |
| DOM-04 | Organization Information (นิติบุคคลและ UBO) | Medium | 93% |
| DOM-05 | Regulatory Information (ข้อมูลกำกับดูแล) | Medium | 95% |
| DOM-06 | Risk Analysis Data (ข้อมูลวิเคราะห์ความเสี่ยง) | High | 92% |
| DOM-07 | Investigation Support Information (สนับสนุนการตรวจสอบ) | High | 95% |
| DOM-08 | External Reference Data (ข้อมูลอ้างอิงสากล) | Low | 98% |

## ความสัมพันธ์ของโมเดลข้อมูลหลัก (Entity Relationship Diagram)

```mermaid
erDiagram
    DATA_DOMAIN ||--o{ DATA_ASSET : contains
    DATA_ASSET ||--o{ DATA_DICTIONARY_FIELD : defines
    DATA_ASSET ||--o{ QUALITY_RULE : validated_by
    DATA_ASSET ||--o{ APPROVAL_REQUEST : governed_by
    DATA_ASSET ||--o{ API_ENDPOINT : exposed_via
    EXTERNAL_ORG ||--o{ DATA_SHARING_RECORD : participates_in
    DATA_ASSET ||--o{ DATA_SHARING_RECORD : shared_through
    APPROVAL_REQUEST ||--o{ AUDIT_EVENT : logs
```
