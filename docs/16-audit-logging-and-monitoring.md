# 16. การบันทึกและตรวจสอบย้อนกลับ (Audit Logging & Monitoring)

## Immutable Audit Trail (`/monitoring/audit`)
ระบบบันทึกเหตุการณ์ทั้งหมดแบบ Append-Only (เริ่มต้น 105+ เหตุการณ์ และเพิ่มขึ้นทุกครั้งที่มีการใช้งานจริงใน Prototype) ครอบคลุม:
- `Login Simulation`, `Metadata Update`, `Data Access Request`, `Approval`, `Rejection`, `Return for Revision`, `API Request`, `Download Request`, `Download`, `Dashboard Publication`, `Policy Change`, `Data Lifecycle Change`, `Data Disposal`, `Quality Rule Execution`

## ฟิลด์หลักฐานเพื่อการตรวจสอบ (Audit Evidence)
ทุก Event เก็บ `id`, `timestamp`, `user`, `role`, `organization`, `action`, `objectId`, `previousValue`, `newValue`, `reason`, `ipAddress`, `sessionId`, `requestId`, `result` (`SUCCESS` / `MASKED` / `BLOCKED`) และสามารถส่งออกเป็นไฟล์ CSV เพื่อประกอบการตรวจสอบได้ทันที
