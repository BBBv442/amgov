# AMGOAL — ระบบธรรมาภิบาลข้อมูลเพื่อสนับสนุนภารกิจด้านการป้องกันและปราบปรามการฟอกเงิน

> **Govern Trusted Data. Enable Intelligence. Protect Information.**  
> **บริหารข้อมูลอย่างเป็นระบบ เชื่อมโยงข้อมูลอย่างปลอดภัย สร้าง Intelligence ที่เชื่อถือได้**

![Mode](https://img.shields.io/badge/Mode-Interactive%20Prototype%20%2F%20Mockup-blue)
![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages%20Static-brightgreen)
![Data](https://img.shields.io/badge/Data-DEMO%20SYNTHETIC%20ONLY-amber)

---

## 1. Project Overview
**AMGOAL (Anti-Money Laundering Governance & Open Analytics Layer)** เป็นต้นแบบระบบบริหารจัดการและธรรมาภิบาลข้อมูล (Enterprise Data Governance Platform Prototype) สำหรับการนำเสนอแนวคิดเชิงสถาปัตยกรรมและกระบวนการทำงานของสำนักงาน ปปง. (AMLO) ครอบคลุมตั้งแต่การขึ้นทะเบียนข้อมูล (Data Catalog & Metadata) การตรวจคุณภาพข้อมูล 7 มิติ สายธารข้อมูลแบบโต้ตอบ (Interactive Node Graph Lineage & Impact Analysis) วงจรชีวิตข้อมูล 14 ระยะ กระบวนการอนุมัติ 12 ขั้นตอนตามหลัก Least-Privilege RBAC (12 Roles) การคุ้มครองข้อมูลส่วนบุคคล (PDPA/DPIA) การแลกเปลี่ยนข้อมูลกับหน่วยงานภายนอกผ่าน API ความปลอดภัยสูง (mTLS / OAuth 2.0 Simulation) และการตรวจสอบย้อนกลับได้ทุกขั้นตอน (Immutable Audit Trail)

---

## 2. Key Features
- **Executive & Governance Dashboards**: KPI 12 ตัวชี้วัดแบบโต้ตอบ ตัวกรอง 4 มิติ กราฟ Recharts 10 แผนภาพ และ Governance Insights อัตโนมัติ
- **Data Management Suite**: Data Catalog (32 ชุดข้อมูลสมมติ), 15-Tab Asset Detail View, Asset Comparison, Asset Registry Form, Business Glossary, Data Dictionary (`FIU_SAMPLE_TRANSACTION`) และ Data Classification 4 ระดับ
- **Data Quality (7 Dimensions)**: 22 Quality Rules, Interactive Rule Builder, Data Profiling Simulation และ Quality Issue Manager (16 Issues)
- **Interactive Data Lineage & Node Graph**: แผนภาพสายธารข้อมูล 22 Nodes / 32 Edges พร้อมการซูม ค้นหา กรอง ดู Upstream/Downstream และ **Run Impact Analysis**
- **14-Stage Data Lifecycle & Retention**: วงจรชีวิตข้อมูล 14 ระยะพร้อม External Sharing Gate Enforcement และ Disposal Certificate Simulation
- **12-Stage Approval Workflow & 12-Role RBAC**: คำขออนุมัติ 15 รายการที่บังคับใช้สิทธิ์ตาม Role จริงใน Header พร้อม Timeline และ Append-Only Audit Logging
- **PDPA & Privacy Governance**: DPIA Risk Assessment (ระบุ `"For Legal / DPO Review"`), Role-Aware Data Masking Preview และ Breach Notification Drill Simulation
- **External Exchange, API Console & Download Governance**: 10 หน่วยงานภายนอกสมมติ, 20 API Endpoints, Interactive API Testing Console, Zero Trust Policy Rules และ Download Blocking สำหรับข้อมูล `RESTRICTED`
- **Dashboard Studio & Immutable Audit Log**: ตัวตรวจสอบ Governance Checklist ก่อนเผยแพร่ Dashboard และบันทึก Audit Events 105+ รายการพร้อมส่งออก CSV

---

## 3. Mockup & Synthetic Data Disclaimer
**DEMO DATA — NOT REAL AMLO DATA**  
แอปพลิเคชันนี้เป็น **Interactive Web Prototype / Static Mockup** ที่ทำงานฝั่ง Client-Side (React + Vite + Browser `localStorage`) ทั้งหมด:
- ไม่มีการเชื่อมต่อฐานข้อมูลจริงของสำนักงาน ปปง. หรือหน่วยงานรัฐ/สถาบันการเงินใด ๆ
- ข้อมูลทั้งหมดใช้รหัสสมมติ (`DEMO-ASSET-001`, `DEMO-CUST-0001`, `DEMO-TXN-00123`, `DEMO-ORG-001`) ไม่มีการใช้เลขบัตรประชาชน เลขบัญชีธนาคาร หรือข้อมูลลับทางราชการจริง

---

## 4. Legal & Compliance Notice
เอกสารและหน้าจอทั้งหมดของ AMGOAL มีวัตถุประสงค์เพื่อสาธิตแนวคิดการออกแบบระบบเท่านั้น:
- ระบบจำแนกความหมายระหว่าง **Legal Requirement**, **Internal Policy**, **Recommended Practice**, **Technical Control** และ **Prototype Simulation**
- **ระบบนี้ไม่ให้คำแนะนำทางกฎหมายอัตโนมัติ (No Legal Advice)** และ **ไม่รับรองความสอดคล้องทางกฎหมาย (No Legal Certification)** กับ พ.ร.บ. ปปง., พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA), มาตรฐาน FATF หรือ ISO ใด ๆ
- การกำหนดฐานกฎหมายและการประเมิน DPIA ในการใช้งานจริงต้องผ่านการพิจารณาโดยนิติกร (Legal Officer) และเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (DPO) ของหน่วยงานเสมอ

---

## 5. Architecture Summary
AMGOAL แบ่งสถาปัตยกรรมหน้าบ้านออกเป็น 4 ชั้นหลัก:
1. **Presentation Layer**: React 19 + Tailwind CSS + Recharts + Interactive SVG/HTML Lineage Graph
2. **Governance Engine Layer (`src/utils/amgoalEngine.ts`)**: Pure TypeScript functions สำหรับ RBAC, Sharing Gate, Impact Analysis (BFS), Quality Scoring, Masking และ CSV Export (ผ่าน Unit Test 7/7)
3. **State & Persistence Layer (`src/context/AmgoalContext.tsx`)**: จัดการสถานะจำลองร่วมกันและบันทึกลง `localStorage` พร้อมปุ่ม Reset Demo
4. **Routing & Static Hosting**: `HashRouter` + Vite `base: './'` เพื่อรองรับการเปิดผ่าน GitHub Pages Subpath ได้โดยตรง

---

## 6. Tech Stack
- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router (`HashRouter`)
- **Charts & Icons**: Recharts 3, Lucide React
- **Testing & CI/CD**: Node Test Runner (`tsx --test`), GitHub Actions (`deploy.yml`) -> GitHub Pages

---

## 7. Local Installation & Development
```bash
# 1. ติดตั้ง Dependencies
npm install

# 2. รันโหมดพัฒนา (http://localhost:3000)
npm run dev

# 3. ตรวจสอบ TypeScript และรัน Unit Tests
npm run lint
npm test

# 4. สร้าง Production Static Bundle
npm run build
```

---

## 8. GitHub Pages Deployment Instructions
1. Push โค้ดทั้งหมดขึ้น GitHub Repository (Branch `main`)
2. ไปที่ **Settings → Pages → Build and deployment** แล้วเลือก **Source: GitHub Actions**
3. Workflow ไฟล์ `.github/workflows/deploy.yml` จะทำงานอัตโนมัติเมื่อ Push โดยจะรัน `npm run lint`, `npm test`, `npm run build` และอัปโหลด `./dist` ขึ้น GitHub Pages
4. สามารถเปิดดูผ่าน URL `https://<username>.github.io/<repository>/` ได้ทันที (รองรับ Refresh ทุกหน้าเพราะใช้ `HashRouter` และ `base: './'`)

---

## 9. Demo User Roles & 5 Walkthrough Scenarios
สามารถสลับบทบาทผู้ใช้งานได้จากแถบ Header ด้านบน (12 Roles เช่น `Data Steward`, `Data Owner`, `Privacy Officer / DPO`, `Security Officer`, `Legal Officer`, `Executive`, `Data Analyst`, `Auditor`) และกดปุ่ม **"ชุดสาธิต (5 Scenarios)"**:
1. **Scenario 1**: ขึ้นทะเบียนชุดข้อมูลใหม่ (`/data/registry` → `/data/catalog` → `/monitoring/audit`)
2. **Scenario 2**: ตรวจและแก้ไขคุณภาพข้อมูล 7 มิติ (`/quality/dashboard` → `/quality/rules` → `/quality/issues`)
3. **Scenario 3**: อนุมัติแลกเปลี่ยนข้อมูลข้ามหน่วยงาน & PDPA (`/exchange/orgs` → `/security/privacy` → `/governance/approvals`)
4. **Scenario 4**: API Catalog, Zero Trust & API Console (`/services/apis` → `/services/security` → `/services/downloads`)
5. **Scenario 5**: Node Graph Lineage, 14-Stage Gate & Dashboard Studio (`/lineage` → `/lifecycle/overview` → `/analytics/studio`)

---

## 10. Project Structure
```text
├── .github/workflows/deploy.yml    # CI/CD Build, Test & GitHub Pages Deploy
├── docs/                           # เอกสารประกอบการใช้งานและสถาปัตยกรรม 20 ไฟล์
├── src/
│   ├── components/                 # UI Modules (Shell, Dashboard, Catalog, Lineage, Approvals, etc.)
│   ├── context/AmgoalContext.tsx   # Persistent Prototype State & Audit Triggering
│   ├── data/                       # Synthetic Seed Database (32 Assets, 10 Orgs, 20 APIs, 105 Audits)
│   ├── types/amgoal.ts             # TypeScript Domain Models
│   ├── utils/amgoalEngine.ts       # Pure Governance Logic & Unit Tests
│   └── App.tsx                     # HashRouter Configuration
├── index.html
├── package.json
└── vite.config.ts
```

---

## 11. Documentation Index (`/docs`)
| # | เอกสาร | รายละเอียด |
|---|--------|-----------|
| 01 | [System Overview](docs/01-system-overview.md) | ภาพรวมระบบและวัตถุประสงค์ |
| 02 | [Executive Summary](docs/02-executive-summary.md) | สรุปผู้บริหารและคุณค่าทางยุทธศาสตร์ |
| 03 | [System Architecture](docs/03-system-architecture.md) | สถาปัตยกรรมระบบและ Mermaid Diagram |
| 04 | [Data Governance Framework](docs/04-data-governance-framework.md) | กรอบธรรมาภิบาลข้อมูลและ 8 โดเมน |
| 05 | [International & Thai Standards](docs/05-international-and-thai-standards.md) | แนวคิดอ้างอิง FATF, FIU, DAMA, ISO และ PDPA |
| 06 | [Data Catalog & Metadata](docs/06-data-catalog-and-metadata.md) | แค็ตตาล็อกข้อมูล 15 แท็บและ ISO/IEC 11179 |
| 07 | [Data Classification & Security](docs/07-data-classification-and-security.md) | การจำแนกชั้นความลับ 4 ระดับ |
| 08 | [Data Quality Framework](docs/08-data-quality-framework.md) | กรอบคุณภาพข้อมูล 7 มิติและ Profiling |
| 09 | [Data Lifecycle & Retention](docs/09-data-lifecycle-and-retention.md) | วงจรชีวิตข้อมูล 14 ระยะและการทำลายข้อมูล |
| 10 | [Data Lineage & Node Graph](docs/10-data-lineage-and-node-graph.md) | สายธารข้อมูล 22 Nodes และการวิเคราะห์ผลกระทบ |
| 11 | [Approval Workflows & RBAC](docs/11-approval-workflows-and-rbac.md) | การอนุมัติ 12 ขั้นตอนและ RBAC 12 บทบาท |
| 12 | [PDPA & Privacy Governance](docs/12-pdpa-and-privacy-governance.md) | การคุ้มครองข้อมูลส่วนบุคคล DPIA และ Masking |
| 13 | [API Governance & Security](docs/13-api-governance-and-security.md) | Zero Trust, mTLS, OAuth 2.0 และ API Console |
| 14 | [Data Sharing & Inter-Agency](docs/14-data-sharing-and-inter-agency.md) | การแลกเปลี่ยนข้อมูลระหว่างรัฐและเอกชน |
| 15 | [Analytics & Dashboard Governance](docs/15-analytics-and-dashboard-governance.md) | Dashboard Studio และเกณฑ์อนุมัติก่อนเผยแพร่ |
| 16 | [Audit Logging & Monitoring](docs/16-audit-logging-and-monitoring.md) | บันทึกการตรวจสอบย้อนกลับแบบแก้ไขไม่ได้ |
| 17 | [User Manual (Thai)](docs/17-user-manual-thai.md) | คู่มือการใช้งานระบบภาษาไทยฉบับสมบูรณ์ |
| 18 | [Developer & Architecture Guide](docs/18-developer-and-architecture-guide.md) | คู่มือนักพัฒนาและโครงสร้างโค้ด |
| 19 | [GitHub Deployment & Mockup Guide](docs/19-github-deployment-and-mockup-guide.md) | คู่มือการติดตั้งและเผยแพร่ผ่าน GitHub Pages |
| 20 | [Glossary](docs/20-glossary.md) | พจนานุกรมคำศัพท์ไทย–อังกฤษ (100+ คำศัพท์) |

---

## 12. Future Production Architecture Roadmap
เมื่อพัฒนาจาก Mockup สู่ Production จริงในองค์กร ควรปรับเปลี่ยนส่วนประกอบดังนี้:
- **Backend & Identity**: เชื่อมต่อ IdP องค์กร (OIDC/SAML/LDAP + Hardware MFA) แทน Role Switcher จำลอง
- **API Gateway & KMS**: ติดตั้ง API Gateway จริงที่รองรับ mTLS, FAPI OAuth 2.0, Rate Limiting และ Hardware Security Module (HSM) สำหรับ Tokenization
- **Database & Immutable Log**: ใช้ PostgreSQL / Data Lakehouse พร้อม WORM (Write-Once-Read-Many) Storage สำหรับ Audit Trail และ SIEM Integration

## 13. License
Apache-2.0
