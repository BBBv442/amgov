# 15. ธรรมาภิบาลการวิเคราะห์และแดชบอร์ด (Analytics & Dashboard Governance)

## Dashboard Studio (`/analytics/studio`)
AMGOAL ป้องกันการเผยแพร่ Dashboard ที่อาจเปิดเผยข้อมูลส่วนบุคคลหรือใช้ชุดข้อมูลที่ยังไม่มีคุณภาพผ่าน **Governance Validation Checklist**:
1. ยืนยันความครบถ้วนของ Metadata และ Quality Score
2. ยืนยันการอนุมัติจาก Data Owner
3. ยืนยันการใช้ข้อมูลรวมระดับ K-Anonymity และ PDPA Masking

หากเงื่อนไขทั้ง 3 ข้อยังไม่ถูกยืนยัน ปุ่ม **Publish Dashboard** จะถูกปิดใช้งานโดยอัตโนมัติ (ผู้ใช้สามารถเลือก **Submit for Approval** เข้าคิวรออนุมัติแทนได้)
