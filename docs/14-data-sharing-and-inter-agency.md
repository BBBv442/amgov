# 14. การแลกเปลี่ยนข้อมูลระหว่างหน่วยงาน (Data Sharing & Inter-Agency)

## โมเดลการเชื่อมโยงรัฐ–เอกชน–ต่างประเทศ (`/exchange/orgs`)

```mermaid
flowchart TB
    AMGOAL[AMGOAL Exchange Hub]
    AMGOAL <-->|Gov-Link mTLS| GOV[หน่วยงานรัฐ Alpha / Beta / Delta / Epsilon]
    AMGOAL <-->|STR/CTR & Travel Rule| FIN[สถาบันการเงิน Gamma & VASP Zeta]
    AMGOAL <-->|FIU Secure Channel| INT[Partner FIU Eta & Theta]
```

## การกำกับดูแลการแลกเปลี่ยนข้อมูล (20 Sharing Records)
- ทุกหน่วยงานภายนอก (10 องค์กรสมมติ) มีสถานะข้อตกลง MOU วันหมดอายุ ความเสี่ยง และสถานะการยืนยัน `mTLS Verified` / `Review Required`
- การแลกเปลี่ยนข้อมูลรองรับ 5 รูปแบบ: `Secure API`, `Secure File Transfer`, `Controlled Workspace`, `Approved Data Dashboard` และ `Federated Query Simulation`
- ต้องผ่านการตรวจฐานกฎหมาย (Placeholder สำหรับ Legal Officer) และ DPO Review ก่อนอนุมัติทุกครั้ง
