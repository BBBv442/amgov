# 03. สถาปัตยกรรมระบบ AMGOAL (System Architecture)

## สถาปัตยกรรมภาพรวม (High-Level Prototype & Target Architecture)

```mermaid
flowchart LR
    EXT[1. External & Source Systems<br/>Banks · VASP · Gov Agencies · Partner FIUs] --> GW[2. Secure Ingestion & API Gateway<br/>mTLS · OAuth 2.0 · Zero Trust]
    GW --> DQ[3. 7-Dimension Quality & PDPA Engine<br/>Validation · Tokenization · Masking]
    DQ --> CAT[4. Data Catalog & Lifecycle Store<br/>32 Assets · Metadata · 14-Stage Gate]
    CAT --> WF[5. 12-Stage Approval & RBAC<br/>12 Roles · Least Privilege]
    WF --> OUT[6. Controlled Outputs<br/>API Console · BI Studio · Downloads]
    OUT --> AUD[(7. Immutable Audit Trail<br/>105+ Append-Only Events)]
```

## โครงสร้างภายใน Frontend Prototype
- **Presentation**: React 19 + Tailwind CSS + Recharts
- **Governance Logic (`src/utils/amgoalEngine.ts`)**: คำนวณคุณภาพ 7 มิติ, Gate Validation, RBAC Approval State Machine และ Impact Analysis BFS
- **Local Persistence (`AmgoalContext.tsx`)**: บันทึกการเปลี่ยนแปลงทั้งหมดลง `localStorage` ทำให้การสร้าง Asset, อนุมัติคำขอ หรือทดสอบ API คงอยู่แม้ Refresh หน้าจอ
