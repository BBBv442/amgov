# 07. การจำแนกชั้นความลับและความมั่นคง (Data Classification & Security)

AMGOAL รองรับการตั้งค่าชั้นความลับ 4 ระดับ (Configurable 4-Tier Classification):

| ระดับชั้นความลับ | คำอธิบาย | การดาวน์โหลด | การเชื่อม API | การปกปิดข้อมูล (Masking) |
|-------------------|----------|--------------|---------------|--------------------------|
| **PUBLIC** | ข้อมูลเปิดเผย/สถิติรวมไม่มี PII | อนุญาต CSV/JSON | Rate-limited Read | ไม่ต้อง Mask |
| **INTERNAL** | ข้อมูลปฏิบัติการและ Governance ภายใน | อนุญาตสำหรับ Role ภายใน + Log | OIDC / JWT Bearer | ปกปิดต่อบุคคลภายนอก |
| **CONFIDENTIAL** | ข้อมูลธุรกรรม/องค์กรแบบ Tokenized | ต้องผ่าน Owner + Steward | OAuth 2.0 + Scope | Mask ตัวตนต่อ Analyst/External |
| **RESTRICTED** | ข้อมูลอ่อนไหวสูงสุดเพื่อภารกิจข่าวกรอง | **ระงับอัตโนมัติ (Blocked)** จนกว่าอนุมัติครบ | mTLS + FAPI OAuth 2.0 | Pseudonymization เข้มงวด |
