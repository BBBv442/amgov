# 09. วงจรชีวิตข้อมูล 14 ระยะและการเก็บรักษา (Data Lifecycle & Retention)

## วงจรชีวิตข้อมูล 14 ระยะ (`/lifecycle/overview`)

```mermaid
flowchart LR
    P1[1. Planning] --> P2[2. Acquisition]
    P2 --> P3[3. Ingestion]
    P3 --> P4[4. Validation]
    P4 --> P5[5. Processing]
    P5 --> P6[6. Storage]
    P6 --> P7[7. Cataloging]
    P7 --> P8[8. Approval]
    P8 -->|Gate Check| P9[9. Sharing]
    P9 --> P10[10. Usage]
    P10 --> P11[11. Monitoring]
    P11 --> P12[12. Retention]
    P12 --> P13[13. Archiving]
    P13 --> P14[14. Disposal]
```

## External Sharing Gate Validation
ก่อนที่ชุดข้อมูลจะเปลี่ยนระยะเข้าสู่ **9. Data Sharing** ฟังก์ชัน `validateExternalSharingGate` จะตรวจสอบ:
- ความครบถ้วนของ Metadata >= 85%
- มีการกำหนด Data Owner และ Classification แล้ว
- คะแนนคุณภาพข้อมูล >= 80%
- ระบุวัตถุประสงค์การใช้งาน (`purposeOfUse`) และมีสถานะอนุมัติ `Approved`
- หากมีข้อมูลส่วนบุคคล ต้องมี Privacy Assessment สถานะ `Completed (For DPO Review)`

## Retention & Disposal Certificate Simulation (`/lifecycle/retention`)
- ชุดข้อมูลที่ติดสถานะ `Legal Hold` จะไม่สามารถออกใบรับรองการทำลายได้
- ชุดข้อมูลที่พร้อมทำลายสามารถกด **Issue Disposal Cert** เพื่อออกใบรับรองจำลองและบันทึก `Data Disposal` ลงใน Audit Log
