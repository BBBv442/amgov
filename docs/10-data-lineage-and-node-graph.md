# 10. สายธารข้อมูลและแผนภาพโหนดกราฟ (Data Lineage & Node Graph)

## แผนภาพสายธารข้อมูลเชิงโต้ตอบ (`/lineage`)
แสดงการไหลของข้อมูลตั้งแต่แหล่งภายนอกจนถึง API, Dashboard และผู้ใช้งานปลายทาง (22 Nodes / 32 Edges):

```mermaid
flowchart LR
    ORG[External Org / Source<br/>LN-01..LN-05] --> ING[mTLS Ingestion & Hub<br/>LN-06..LN-08]
    ING --> VAL[7-Dim Quality & PDPA Masking<br/>LN-09..LN-11]
    VAL --> ASSET[Catalog & Data Assets<br/>LN-12..LN-15]
    ASSET --> API[API Gateway Endpoints<br/>LN-16..LN-17]
    ASSET --> BI[Executive Dashboards<br/>LN-18]
    ASSET --> ARC[Archive & Disposal<br/>LN-19, LN-22]
    API --> CON[External & Internal Consumers<br/>LN-20..LN-21]
    BI --> CON
```

## การวิเคราะห์ผลกระทบ (Run Impact Analysis)
เมื่อผู้ใช้เลือก Node ใด ๆ (เช่น `LN-13 FIU_SAMPLE_TRANSACTION`) แล้วกด **Run Impact Analysis** ระบบจะใช้อัลกอริทึม BFS (`computeImpactAnalysis`) หา Upstream Nodes, Downstream Nodes, APIs ที่ได้รับผลกระทบ, Dashboards ที่ได้รับผลกระทบ, Consumers ที่เกี่ยวข้อง และประเมินระดับความเสี่ยง (`Low` / `Medium` / `High`) ทันที
