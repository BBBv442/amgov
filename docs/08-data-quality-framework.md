# 08. กรอบคุณภาพข้อมูล 7 มิติ (Data Quality Framework)

AMGOAL ประเมินคุณภาพข้อมูลผ่าน 7 มิติ (7 Quality Dimensions) ด้วยฟังก์ชัน `computeQuality7Score` ใน `src/utils/amgoalEngine.ts`:

1. **Accuracy** (ความถูกต้อง)
2. **Completeness** (ความครบถ้วน)
3. **Consistency** (ความสอดคล้องข้ามระบบ)
4. **Validity** (ความถูกต้องตามรูปแบบ/ช่วงค่า)
5. **Uniqueness** (ไม่ซ้ำซ้อน)
6. **Timeliness** (ความทันเวลาตาม SLA)
7. **Integrity** (ความสมบูรณ์เชิงอ้างอิง/ความน่าเชื่อถือ)

## กฎคุณภาพและ Issue Management
- มีกฎคุณภาพเริ่มต้น 22 กฎ (`/quality/rules`) พร้อม **Interactive Rule Builder** และปุ่ม **Run Validation**
- เมื่อกฎไม่ผ่าน Threshold (ค่าเริ่มต้น 95%) ระบบจะติดตามประเด็นใน **Quality Issue Manager** (`/quality/issues`) เพื่อให้ Data Steward แก้ไขและบันทึก Resolution Note ลงใน Audit Trail
