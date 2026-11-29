import type {
  ClassificationConfig,
  DataAsset,
  DataDictionaryField,
  DataDomain,
  BusinessGlossaryTerm,
  QualityDimension7,
  QualityIssue,
  QualityRule,
} from '../types/amgoal';
import { computeQuality7Score } from '../utils/amgoalEngine';

export const CLASSIFICATION_CONFIGS: ClassificationConfig[] = [
  {
    level: 'PUBLIC',
    labelTh: 'ข้อมูลเปิดเผย (PUBLIC)',
    description: 'Open reference data and aggregate statistical indicators containing no personal or confidential records.',
    handlingRequirements: 'No special encryption required beyond standard transport security.',
    accessRules: 'Open access where authorized across internal and external users.',
    downloadRules: 'Allowed in CSV/JSON with attribution.',
    apiRules: 'Public rate-limited read endpoints allowed.',
    maskingRules: 'None required (no PII present).',
    sharingRules: 'Permitted under open data policy.',
    retentionRules: 'Standard archival schedule (5 years).',
  },
  {
    level: 'INTERNAL',
    labelTh: 'ใช้ภายในองค์กร (INTERNAL)',
    description: 'Operational governance, aggregate metrics, and internal administrative metadata.',
    handlingRequirements: 'Authenticated session required; avoid uncontrolled external distribution.',
    accessRules: 'Authenticated internal AMGOAL roles.',
    downloadRules: 'Permitted for internal roles with audit logging.',
    apiRules: 'Authenticated OIDC / JWT Bearer (Simulated).',
    maskingRules: 'Operational identifiers masked for external observers.',
    sharingRules: 'Internal divisions only; external sharing requires Data Owner approval.',
    retentionRules: 'Retain 7 years per administrative schedule.',
  },
  {
    level: 'CONFIDENTIAL',
    labelTh: 'ข้อมูลลับ (CONFIDENTIAL)',
    description: 'Sensitive operational datasets or tokenized customer reference datasets requiring purpose limitation.',
    handlingRequirements: 'Encrypt at rest and in transit; access strictly on need-to-know basis.',
    accessRules: 'Authorized roles only; explicit Purpose of Use required.',
    downloadRules: 'Restricted; requires Data Owner + Steward approval and watermarked export.',
    apiRules: 'OAuth 2.0 + Scope enforcement + field-level masking.',
    maskingRules: 'Personal & financial tokens masked for Analyst and External roles.',
    sharingRules: 'Requires formal Data Sharing Agreement (MOU) & Privacy Review.',
    retentionRules: 'Retain 10 years or per applicable legal review schedule.',
  },
  {
    level: 'RESTRICTED',
    labelTh: 'ข้อมูลลับที่สุด (RESTRICTED)',
    description: 'Highest-sensitivity synthetic intelligence simulation assets; strict dual-control and enhanced audit.',
    handlingRequirements: 'Zero Trust isolation, dual authorization, enhanced immutable audit logging.',
    accessRules: 'Explicit multi-stage authorization (Owner + Security + DPO + Legal/Executive).',
    downloadRules: 'Unrestricted download DISABLED. Controlled package export only after full approval.',
    apiRules: 'mTLS + FAPI OAuth 2.0 + strict IP allowlist + scope binding.',
    maskingRules: 'Strict pseudonymization/tokenization mandatory; raw identifiers never exposed.',
    sharingRules: 'Prohibited without completed Security, Privacy (DPIA), and Legal review.',
    retentionRules: 'Strict legal hold & supervised disposal certificate simulation.',
  },
];

export const DATA_DOMAINS: DataDomain[] = [
  {
    id: 'DOM-01',
    nameEn: 'Financial Information',
    nameTh: 'ข้อมูลทางการเงิน',
    description: 'ข้อมูลบัญชี สินทรัพย์ และรายงานทางการเงินจำลอง (Synthetic Financial Intelligence)',
    owner: 'Data Owner — ฝ่ายข้อมูลการเงิน',
    steward: 'Data Steward Alpha',
    standards: ['DAMA-DMBOK', 'ISO 20022 (Ref)'],
    policies: ['POL-01', 'POL-04'],
    qualityKpiTarget: 95,
    riskLevel: 'High',
    status: 'Active',
  },
  {
    id: 'DOM-02',
    nameEn: 'Identity Information',
    nameTh: 'ข้อมูลยืนยันตัวตน (Tokenized)',
    description: 'ข้อมูลอ้างอิงตัวตนแบบ Tokenized เพื่อจำลองการตรวจสอบตาม PDPA',
    owner: 'Data Owner — ฝ่ายทะเบียนข้อมูล',
    steward: 'Data Steward Beta',
    standards: ['PDPA Privacy by Design', 'ISO/IEC 27701 (Ref)'],
    policies: ['POL-05', 'POL-06'],
    qualityKpiTarget: 96,
    riskLevel: 'High',
    status: 'Active',
  },
  {
    id: 'DOM-03',
    nameEn: 'Transaction Information',
    nameTh: 'ข้อมูลธุรกรรมจำลอง',
    description: 'ข้อมูลธุรกรรมเงินสด โอนเงิน และสินทรัพย์ดิจิทัลจำลอง (DEMO-TXN)',
    owner: 'Data Owner — ฝ่ายวิเคราะห์ธุรกรรม',
    steward: 'Data Steward Alpha',
    standards: ['FATF R.16 (Ref)', 'IVMS-101 (Ref)'],
    policies: ['POL-02', 'POL-08'],
    qualityKpiTarget: 94,
    riskLevel: 'High',
    status: 'Active',
  },
  {
    id: 'DOM-04',
    nameEn: 'Organization Information',
    nameTh: 'ข้อมูลนิติบุคคลและผู้รับผลประโยชน์',
    description: 'โครงสร้างองค์กรจำลองและผู้รับผลประโยชน์ที่แท้จริง (UBO Mock)',
    owner: 'Data Owner — ฝ่ายบูรณาการองค์กร',
    steward: 'Data Steward Gamma',
    standards: ['FATF R.24 (Ref)', 'ISO/IEC 11179'],
    policies: ['POL-01', 'POL-05'],
    qualityKpiTarget: 93,
    riskLevel: 'Medium',
    status: 'Active',
  },
  {
    id: 'DOM-05',
    nameEn: 'Regulatory Information',
    nameTh: 'ข้อมูลกำกับดูแลและข้อบังคับ',
    description: 'เกณฑ์การรายงาน ระเบียบ และรายการตรวจสอบด้านกฎระเบียบ (Configurable)',
    owner: 'Data Owner — ฝ่ายกำกับดูแล',
    steward: 'Data Steward Gamma',
    standards: ['FATF R.29 (Ref)', 'EGOV Standards'],
    policies: ['POL-03', 'POL-09'],
    qualityKpiTarget: 97,
    riskLevel: 'Medium',
    status: 'Active',
  },
  {
    id: 'DOM-06',
    nameEn: 'Investigation Support Information',
    nameTh: 'ข้อมูลสนับสนุนการตรวจสอบจำลอง',
    description: 'ข้อมูลเชื่อมโยงเครือข่ายและทรัพย์สินจำลองสำหรับสาธิตการสืบค้น',
    owner: 'Data Owner — ฝ่ายสนับสนุนข่าวกรอง',
    steward: 'Data Steward Beta',
    standards: ['FATF R.31 (Ref)', 'Zero Trust'],
    policies: ['POL-04', 'POL-10'],
    qualityKpiTarget: 95,
    riskLevel: 'High',
    status: 'Active',
  },
  {
    id: 'DOM-07',
    nameEn: 'External Reference Data',
    nameTh: 'ข้อมูลอ้างอิงจากหน่วยงานภายนอก',
    description: 'รหัสประเทศ รหัสสถาบันจำลอง และรายชื่ออ้างอิงสากล',
    owner: 'Data Owner — ฝ่ายข้อมูลอ้างอิง',
    steward: 'Data Steward Delta',
    standards: ['ISO 3166', 'ISO 4217'],
    policies: ['POL-02'],
    qualityKpiTarget: 98,
    riskLevel: 'Low',
    status: 'Active',
  },
  {
    id: 'DOM-08',
    nameEn: 'Risk Analysis Data',
    nameTh: 'ข้อมูลวิเคราะห์ความเสี่ยงและสถิติ',
    description: 'ดัชนีความเสี่ยงแบบรวมกลุ่ม (Aggregated & K-Anonymized Metrics)',
    owner: 'Data Owner — ฝ่ายวิเคราะห์ความเสี่ยง',
    steward: 'Data Steward Delta',
    standards: ['FATF R.1 (Ref)', 'DAMA Quality'],
    policies: ['POL-06', 'POL-09'],
    qualityKpiTarget: 96,
    riskLevel: 'Low',
    status: 'Review',
  },
];

const ASSET_TEMPLATES: Array<{
  thaiName: string;
  englishName: string;
  domainIdx: number;
  classification: DataAsset['classification'];
  stage: DataAsset['lifecycleStage'];
  approval: DataAsset['approvalStatus'];
  retentionStatus: DataAsset['retentionStatus'];
  ownerAssigned?: boolean;
  metaComp?: number;
  qualityBase?: number;
  pii?: boolean;
  sensitive?: boolean;
}> = [
  { thaiName: 'ชุดข้อมูลธุรกรรมตัวอย่าง (FIU_SAMPLE_TRANSACTION)', englishName: 'FIU Sample Transaction Ledger (DEMO)', domainIdx: 2, classification: 'RESTRICTED', stage: 'sharing', approval: 'Approved', retentionStatus: 'Active', qualityBase: 96, metaComp: 98, pii: true, sensitive: true },
  { thaiName: 'ทะเบียนรายงานธุรกรรมต้องสงสัยจำลอง (STR Mock)', englishName: 'Synthetic Suspicious Activity Reports', domainIdx: 5, classification: 'RESTRICTED', stage: 'monitoring', approval: 'Approved', retentionStatus: 'Active', qualityBase: 95, metaComp: 96, pii: true, sensitive: true },
  { thaiName: 'รายงานธุรกรรมเงินสดจำลอง (CTR Mock)', englishName: 'Synthetic Cash Transaction Registry', domainIdx: 2, classification: 'CONFIDENTIAL', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 97, metaComp: 95, pii: true, sensitive: false },
  { thaiName: 'ข้อมูลโอนเงินข้ามพรมแดนจำลอง (EFT Mock)', englishName: 'Synthetic Cross-Border Wire Transfers', domainIdx: 2, classification: 'RESTRICTED', stage: 'sharing', approval: 'Approved', retentionStatus: 'Active', qualityBase: 94, metaComp: 94, pii: true, sensitive: true },
  { thaiName: 'ทะเบียนผู้ประกอบธุรกิจสินทรัพย์ดิจิทัล (VASP Mock)', englishName: 'Virtual Asset Travel Rule Registry', domainIdx: 2, classification: 'RESTRICTED', stage: 'validation', approval: 'Pending', retentionStatus: 'Active', qualityBase: 84, metaComp: 82, pii: true, sensitive: true },
  { thaiName: 'ทะเบียนตัวตนอ้างอิงแบบ Tokenized (Customer Token)', englishName: 'Tokenized Customer Reference Index', domainIdx: 1, classification: 'RESTRICTED', stage: 'storage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 98, metaComp: 97, pii: true, sensitive: true },
  { thaiName: 'ข้อมูลผู้ได้รับผลประโยชน์ที่แท้จริงจำลอง (UBO Mock)', englishName: 'Synthetic Beneficial Ownership Registry', domainIdx: 3, classification: 'CONFIDENTIAL', stage: 'approval', approval: 'Pending', retentionStatus: 'Active', qualityBase: 91, metaComp: 90, pii: true, sensitive: false },
  { thaiName: 'บัญชีข้อมูลนิติบุคคลคู่ค้าจำลอง', englishName: 'Corporate Entity Master (Demo)', domainIdx: 3, classification: 'INTERNAL', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 95, metaComp: 94, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลบัญชีทรัพย์สินอ้างอิงจำลอง', englishName: 'Synthetic Asset Seizure Tracking Ledger', domainIdx: 0, classification: 'CONFIDENTIAL', stage: 'retention', approval: 'Approved', retentionStatus: 'Retention Review', qualityBase: 93, metaComp: 92, pii: true, sensitive: false },
  { thaiName: 'ข้อมูลดัชนีความเสี่ยงระดับภาคธุรกิจ (Aggregated)', englishName: 'Sectoral Risk Assessment Aggregate Cube', domainIdx: 7, classification: 'INTERNAL', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 98, metaComp: 96, pii: false, sensitive: false },
  { thaiName: 'รหัสประเทศและเขตอำนาจศาลความเสี่ยง (ISO Mock)', englishName: 'Jurisdiction Risk Reference List', domainIdx: 6, classification: 'PUBLIC', stage: 'sharing', approval: 'Approved', retentionStatus: 'Active', qualityBase: 99, metaComp: 100, pii: false, sensitive: false },
  { thaiName: 'รหัสสกุลเงินและอัตราแลกเปลี่ยนอ้างอิง', englishName: 'Currency & FX Reference Table', domainIdx: 6, classification: 'PUBLIC', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 99, metaComp: 98, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลสรุปแผนประทุษกรรมฟอกเงิน (Typology Agg)', englishName: 'AML Typology Statistical Summary', domainIdx: 7, classification: 'PUBLIC', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 97, metaComp: 95, pii: false, sensitive: false },
  { thaiName: 'บันทึกการแลกเปลี่ยนข่าวกรองระหว่างหน่วยงาน (Mock)', englishName: 'Inter-Agency Exchange Summary Feed', domainIdx: 5, classification: 'CONFIDENTIAL', stage: 'sharing', approval: 'Approved', retentionStatus: 'Active', qualityBase: 92, metaComp: 91, pii: true, sensitive: false },
  { thaiName: 'ทะเบียนสถาบันการเงินผู้มีหน้าที่รายงาน (Demo)', englishName: 'Reporting Entity Directory (Synthetic)', domainIdx: 4, classification: 'INTERNAL', stage: 'cataloging', approval: 'Approved', retentionStatus: 'Active', qualityBase: 96, metaComp: 93, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลประวัติการตรวจสอบกำกับ (Compliance Mock)', englishName: 'Supervisory Examination Logs (Demo)', domainIdx: 4, classification: 'CONFIDENTIAL', stage: 'storage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 90, metaComp: 88, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลธุรกรรมผ่านช่องทางอิเล็กทรอนิกส์ (E-Wallet Mock)', englishName: 'E-Money & Wallet Transfer Mock Feed', domainIdx: 2, classification: 'CONFIDENTIAL', stage: 'processing', approval: 'Pending', retentionStatus: 'Active', qualityBase: 86, metaComp: 81, pii: true, sensitive: false },
  { thaiName: 'ข้อมูลความเชื่อมโยงกลุ่มบัญชีม้าจำลอง (Graph Node)', englishName: 'Synthetic Network Risk Graph Dataset', domainIdx: 5, classification: 'RESTRICTED', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 94, metaComp: 93, pii: true, sensitive: true },
  { thaiName: 'ข้อมูลการค้าระหว่างประเทศและศุลกากรจำลอง', englishName: 'Trade-Based Risk Indicators (Mock)', domainIdx: 0, classification: 'CONFIDENTIAL', stage: 'ingestion', approval: 'Draft', retentionStatus: 'Active', ownerAssigned: false, qualityBase: 83, metaComp: 74, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลอสังหาริมทรัพย์มูลค่าสูงจำลอง', englishName: 'High-Value Property Transaction Mock', domainIdx: 0, classification: 'CONFIDENTIAL', stage: 'cataloging', approval: 'Pending', retentionStatus: 'Active', qualityBase: 89, metaComp: 87, pii: true, sensitive: false },
  { thaiName: 'ข้อมูลการแลกเปลี่ยนเงินตราต่างประเทศ (Money Changer Mock)', englishName: 'Authorized Money Changer Ledger (Demo)', domainIdx: 0, classification: 'INTERNAL', stage: 'validation', approval: 'Pending', retentionStatus: 'Active', qualityBase: 85, metaComp: 84, pii: false, sensitive: false },
  { thaiName: 'ทะเบียนคำสั่งอายัดชั่วคราวจำลอง (Archived >10Y)', englishName: 'Historical Provisional Freeze Archive', domainIdx: 5, classification: 'CONFIDENTIAL', stage: 'archiving', approval: 'Approved', retentionStatus: 'Archive Pending', qualityBase: 96, metaComp: 95, pii: true, sensitive: false },
  { thaiName: 'ชุดข้อมูลคดีปิดแล้วครบกำหนดทำลาย (Disposal Queue)', englishName: 'Expired Case Support Dataset (Demo)', domainIdx: 5, classification: 'INTERNAL', stage: 'disposal', approval: 'Approved', retentionStatus: 'Disposal Pending', qualityBase: 92, metaComp: 90, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลตัวชี้วัดความเสี่ยงรายจังหวัด (K-Anonymized)', englishName: 'Regional Risk Heatmap Aggregate', domainIdx: 7, classification: 'PUBLIC', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 98, metaComp: 97, pii: false, sensitive: false },
  { thaiName: 'บันทึกข้อมูลยืนยันตัวตน KYC ระดับความเสี่ยงสูง (Mock)', englishName: 'Enhanced Due Diligence (EDD) Indicators', domainIdx: 1, classification: 'RESTRICTED', stage: 'approval', approval: 'Pending', retentionStatus: 'Active', qualityBase: 93, metaComp: 91, pii: true, sensitive: true },
  { thaiName: 'ข้อมูลรายชื่อผู้ดำรงตำแหน่งทางการเมืองจำลอง (PEP Mock)', englishName: 'Synthetic PEP Reference Registry', domainIdx: 1, classification: 'CONFIDENTIAL', stage: 'storage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 95, metaComp: 94, pii: true, sensitive: false },
  { thaiName: 'ข้อมูลรายการเฝ้าระวังตามมติ UN (Mock Sanctions)', englishName: 'Sanctions Screening Reference List', domainIdx: 6, classification: 'PUBLIC', stage: 'sharing', approval: 'Approved', retentionStatus: 'Active', qualityBase: 99, metaComp: 99, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลความเชื่อมโยงนิติบุคคลต่างด้าวจำลอง', englishName: 'Cross-Border Corporate Registry Mock', domainIdx: 3, classification: 'CONFIDENTIAL', stage: 'monitoring', approval: 'Approved', retentionStatus: 'Expiring Soon', qualityBase: 91, metaComp: 89, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลค่าธรรมเนียมและธุรกรรมบัตรอิเล็กทรอนิกส์จำลอง', englishName: 'Card Network Settlement Mock Dataset', domainIdx: 2, classification: 'INTERNAL', stage: 'processing', approval: 'Draft', retentionStatus: 'Active', ownerAssigned: false, qualityBase: 82, metaComp: 78, pii: false, sensitive: false },
  { thaiName: 'ชุดข้อมูลรายงานสถานะธรรมาภิบาลประจำไตรมาส', englishName: 'Quarterly Governance Compliance Metrics', domainIdx: 4, classification: 'INTERNAL', stage: 'usage', approval: 'Approved', retentionStatus: 'Active', qualityBase: 97, metaComp: 96, pii: false, sensitive: false },
  { thaiName: 'ข้อมูลทดสอบ Sandbox API สำหรับพันธมิตร', englishName: 'Partner API Sandbox Synthetic Dataset', domainIdx: 6, classification: 'PUBLIC', stage: 'sharing', approval: 'Approved', retentionStatus: 'Active', qualityBase: 98, metaComp: 97, pii: false, sensitive: false },
  { thaiName: 'คลังข้อมูลสำรองเพื่อการกู้คืน (Cold Storage Mock)', englishName: 'Immutable Recovery Vault Snapshot', domainIdx: 4, classification: 'RESTRICTED', stage: 'retention', approval: 'Approved', retentionStatus: 'Legal Hold', qualityBase: 99, metaComp: 95, pii: true, sensitive: true },
];

export const INITIAL_DATA_ASSETS: DataAsset[] = ASSET_TEMPLATES.map((tpl, idx) => {
  const num = String(idx + 1).padStart(3, '0');
  const domain = DATA_DOMAINS[tpl.domainIdx];
  const base = tpl.qualityBase ?? 94;
  const breakdown: Record<QualityDimension7, number> = {
    accuracy: Math.min(100, Number((base + 0.6).toFixed(1))),
    completeness: Math.min(100, Number((base - 1.2).toFixed(1))),
    consistency: Math.min(100, Number((base - 0.5).toFixed(1))),
    validity: Math.min(100, Number((base + 0.8).toFixed(1))),
    uniqueness: Math.min(100, Number((base + 1.4).toFixed(1))),
    timeliness: Math.min(100, Number((base - 0.3).toFixed(1))),
    integrity: Math.min(100, Number((base + 0.2).toFixed(1))),
  };
  const dgaCategories: NonNullable<DataAsset['dgaCategory']>[] = [
    'ข้อมูลระเบียน',
    'ข้อมูลสถิติ',
    'ข้อมูลอ้างอิง',
    'ข้อมูลเครือข่าย/เชิงพื้นที่',
    'ข้อมูลรายงาน/ข่าวกรอง',
  ];
  const dgaCategory =
    tpl.domainIdx === 7
      ? 'ข้อมูลสถิติ'
      : tpl.domainIdx === 6
        ? 'ข้อมูลอ้างอิง'
        : tpl.domainIdx === 5
          ? idx % 2 === 0
            ? 'ข้อมูลเครือข่าย/เชิงพื้นที่'
            : 'ข้อมูลรายงาน/ข่าวกรอง'
          : dgaCategories[idx % 2 === 0 ? 0 : 4];
  const formatSets: Array<NonNullable<DataAsset['formats']>> = [
    ['API', 'JSON'],
    ['API', 'CSV', 'XLS'],
    ['CSV', 'XLS', 'PDF'],
    ['API', 'PDF'],
    ['API', 'CSV', 'JSON'],
  ];
  const agencies = [
    'สถาบันการเงินภาคเอกชน (Sim)',
    'สำนักงาน ปปง. (AMLO Sim)',
    'กรมการปกครอง (DOPA Sim)',
    'กรมพัฒนาธุรกิจการค้า (DBD Sim)',
    'กรมศุลกากร (Customs Sim)',
    'สำนักงาน ก.ล.ต. (SEC Sim)',
    'เครือข่าย FIU นานาชาติ (Egmont Sim)',
  ];
  const createdYear = idx % 3 === 0 ? '2025' : '2026';
  const createdMonth = String((idx % 9) + 1).padStart(2, '0');
  const createdDay = String((idx % 20) + 5).padStart(2, '0');
  const createdDate = `${createdYear}-${createdMonth}-${createdDay}`;
  const lastReviewedDate = idx % 4 === 0 ? '2025-11-10' : idx % 4 === 1 ? '2025-12-20' : '2026-07-15';
  const apiCallsTotal = idx === 0 ? 18420 : idx === 1 ? 14290 : 850 + ((32 - idx) * 310);
  const exportCountTotal = idx === 2 ? 1240 : 45 + ((32 - idx) * 28);
  const targetPlatforms: NonNullable<DataAsset['targetPlatforms']> =
    tpl.classification === 'PUBLIC'
      ? ['data.go.th', 'gdcatalog.go.th', 'thang_rath']
      : tpl.approval === 'Approved'
        ? tpl.classification === 'RESTRICTED'
          ? ['gdcatalog.go.th', 'dxc', 'fatf']
          : ['gdcatalog.go.th', 'linkage_center']
        : ['gdcatalog.go.th'];

  return {
    id: `DEMO-ASSET-${num}`,
    thaiName: tpl.thaiName,
    englishName: tpl.englishName,
    description: `DEMO DATA — NOT REAL AMLO DATA. Synthetic dataset for ${tpl.englishName} governed under AMGOAL lifecycle & metadata standards.`,
    technicalDescription: `Partitioned synthetic dataset stored in AMGOAL Mock Warehouse (Table: DEMO_TBL_${num}).`,
    domainId: domain.id,
    domainName: domain.nameEn,
    owner: tpl.ownerAssigned === false ? 'Unassigned' : domain.owner,
    steward: domain.steward,
    custodian: 'Data Custodian Team (Simulated)',
    sourceSystem: idx % 2 === 0 ? 'DEMO-INGEST-GW' : 'DEMO-EXCHANGE-HUB',
    relatedSystems: ['AMGOAL Catalog', 'AMGOAL API Gateway', 'Analytics Studio'],
    classification: tpl.classification,
    qualityScore: computeQuality7Score(breakdown),
    metadataCompleteness: tpl.metaComp ?? 92,
    lifecycleStage: tpl.stage,
    approvalStatus: tpl.approval,
    lastUpdated: `2026-11-${String(28 - (idx % 18)).padStart(2, '0')}`,
    usageCount: 120 + idx * 37,
    containsPersonalData: tpl.pii ?? false,
    containsSensitiveData: tpl.sensitive ?? false,
    retentionPeriodYears: tpl.classification === 'PUBLIC' ? 5 : 10,
    retentionStatus: tpl.retentionStatus,
    purposeOfUse:
      tpl.classification === 'RESTRICTED'
        ? 'Purpose-limited analytical & intelligence simulation subject to Legal/DPO review.'
        : 'Enterprise governance, statistical risk assessment, and reporting simulation.',
    sharingPolicy:
      tpl.classification === 'RESTRICTED'
        ? 'Dual approval + MOU + Privacy & Security assessment required.'
        : 'Controlled sharing per AMGOAL Data Sharing Policy.',
    privacyAssessmentStatus:
      tpl.pii === false
        ? 'Not Required'
        : tpl.approval === 'Approved'
          ? 'Completed (For DPO Review)'
          : 'Pending Review',
    tags: ['DEMO', domain.nameEn.split(' ')[0].toUpperCase(), tpl.classification],
    glossaryTerms: ['AMGOAL', 'Data Lineage', 'PDPA Masking', 'FATF R.29 (Ref)'],
    technicalMetadata: {
      database: 'AMGOAL_DEMO_DW',
      schema: 'FIU_GOVERNANCE',
      table: idx === 0 ? 'FIU_SAMPLE_TRANSACTION' : `DEMO_DATASET_${num}`,
      pipeline: `PIPE-AMGOAL-${num}`,
      refreshFrequency: idx % 3 === 0 ? 'Real-time Stream (Sim)' : 'Daily Batch',
      recordCount: 12500 + idx * 4210,
      dataSizeMb: 48 + idx * 14,
      location: 'Mock Sovereign Vault Region-TH',
    },
    qualityBreakdown: breakdown,
    dgaCategory,
    formats: formatSets[idx % formatSets.length],
    agencyName: agencies[idx % agencies.length],
    createdDate,
    lastReviewedDate,
    apiCallsTotal,
    exportCountTotal,
    targetPlatforms,
  };
});

export const DATA_DICTIONARY_FIELDS: DataDictionaryField[] = [
  {
    id: 'DD-001',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'transaction_id',
    thaiFieldName: 'รหัสอ้างอิงธุรกรรมจำลอง',
    englishFieldName: 'Transaction Reference ID',
    definition: 'Synthetic unique identifier for a simulated financial transaction.',
    dataType: 'VARCHAR',
    length: '32',
    format: 'DEMO-TXN-XXXXX',
    nullable: false,
    primaryKey: true,
    foreignKey: false,
    sensitiveData: false,
    classification: 'INTERNAL',
    qualityRule: 'Unique & Not Null',
    exampleValue: 'DEMO-TXN-00123',
    maskingPolicy: 'None (Synthetic Key)',
  },
  {
    id: 'DD-002',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'transaction_date',
    thaiFieldName: 'วันที่ทำธุรกรรมจำลอง',
    englishFieldName: 'Transaction Date',
    definition: 'ISO 8601 date of the simulated transaction event.',
    dataType: 'DATE',
    length: '10',
    format: 'YYYY-MM-DD',
    nullable: false,
    primaryKey: false,
    foreignKey: false,
    sensitiveData: false,
    classification: 'INTERNAL',
    qualityRule: 'Valid ISO Date <= Today',
    exampleValue: '2026-11-28',
    maskingPolicy: 'None',
  },
  {
    id: 'DD-003',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'source_channel',
    thaiFieldName: 'ช่องทางต้นทางของธุรกรรม',
    englishFieldName: 'Source Channel Code',
    definition: 'Simulated originating channel such as BRANCH, E-BANKING, or VASP-GW.',
    dataType: 'VARCHAR',
    length: '24',
    format: 'ENUM_CHANNEL',
    nullable: false,
    primaryKey: false,
    foreignKey: false,
    sensitiveData: false,
    classification: 'INTERNAL',
    qualityRule: 'Must match approved channel code list',
    exampleValue: 'E-BANKING-SIM',
    maskingPolicy: 'None',
  },
  {
    id: 'DD-004',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'amount_band',
    thaiFieldName: 'ช่วงมูลค่าธุรกรรมจำลอง',
    englishFieldName: 'Transaction Amount Band',
    definition: 'Categorized transaction value band for privacy-preserving risk analytics.',
    dataType: 'VARCHAR',
    length: '32',
    format: 'BAND_CODE',
    nullable: false,
    primaryKey: false,
    foreignKey: false,
    sensitiveData: false,
    classification: 'CONFIDENTIAL',
    qualityRule: 'Must be valid predefined amount band',
    exampleValue: 'BAND_HIGH_2M_5M',
    maskingPolicy: 'Banding Applied (Data Minimization)',
  },
  {
    id: 'DD-005',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'currency',
    thaiFieldName: 'รหัสสกุลเงิน',
    englishFieldName: 'Currency Code',
    definition: 'ISO 4217 three-letter currency code.',
    dataType: 'CHAR',
    length: '3',
    format: 'ISO-4217',
    nullable: false,
    primaryKey: false,
    foreignKey: true,
    sensitiveData: false,
    classification: 'PUBLIC',
    qualityRule: 'Matches ISO 4217 reference list',
    exampleValue: 'THB',
    maskingPolicy: 'None',
  },
  {
    id: 'DD-006',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'customer_reference_token',
    thaiFieldName: 'โทเคนอ้างอิงลูกค้า (Pseudonymized)',
    englishFieldName: 'Customer Reference Token',
    definition: 'Irreversible pseudonymized token replacing real personal identifiers.',
    dataType: 'VARCHAR',
    length: '36',
    format: 'DEMO-CUST-XXXX',
    nullable: false,
    primaryKey: false,
    foreignKey: true,
    sensitiveData: true,
    classification: 'RESTRICTED',
    qualityRule: 'Valid token pattern + Referential integrity',
    exampleValue: 'DEMO-CUST-0001',
    maskingPolicy: 'Mask for Analyst / External (PDPA Privacy by Design)',
  },
  {
    id: 'DD-007',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'transaction_status',
    thaiFieldName: 'สถานะการประมวลผลธุรกรรม',
    englishFieldName: 'Transaction Status',
    definition: 'Simulated lifecycle validation state of the transaction record.',
    dataType: 'VARCHAR',
    length: '20',
    format: 'STATUS_ENUM',
    nullable: false,
    primaryKey: false,
    foreignKey: false,
    sensitiveData: false,
    classification: 'INTERNAL',
    qualityRule: 'Not Null; valid status enum',
    exampleValue: 'VALIDATED',
    maskingPolicy: 'None',
  },
  {
    id: 'DD-008',
    assetId: 'DEMO-ASSET-001',
    datasetCode: 'FIU_SAMPLE_TRANSACTION',
    fieldName: 'data_source_id',
    thaiFieldName: 'รหัสหน่วยงาน/ระบบต้นทาง',
    englishFieldName: 'Data Source Identifier',
    definition: 'Fictional organization or source system identifier submitting the batch.',
    dataType: 'VARCHAR',
    length: '24',
    format: 'DEMO-ORG-XXX',
    nullable: false,
    primaryKey: false,
    foreignKey: true,
    sensitiveData: false,
    classification: 'INTERNAL',
    qualityRule: 'Referential integrity to External Organization Registry',
    exampleValue: 'DEMO-ORG-003',
    maskingPolicy: 'None',
  },
  {
    id: 'DD-009',
    assetId: 'DEMO-ASSET-002',
    datasetCode: 'DEMO_STR_MOCK',
    fieldName: 'str_report_token',
    thaiFieldName: 'รหัสรายงานต้องสงสัยจำลอง',
    englishFieldName: 'Synthetic STR Identifier',
    definition: 'Fictional STR package reference key.',
    dataType: 'VARCHAR',
    length: '24',
    format: 'DEMO-STR-XXXX',
    nullable: false,
    primaryKey: true,
    foreignKey: false,
    sensitiveData: true,
    classification: 'RESTRICTED',
    qualityRule: 'Unique & Not Null',
    exampleValue: 'DEMO-STR-4091',
    maskingPolicy: 'Restricted Dual-Control',
  },
  {
    id: 'DD-010',
    assetId: 'DEMO-ASSET-002',
    datasetCode: 'DEMO_STR_MOCK',
    fieldName: 'predicate_risk_code',
    thaiFieldName: 'รหัสความเสี่ยงมูลฐานจำลอง',
    englishFieldName: 'Predicate Risk Code',
    definition: 'Categorized risk typology code aligned with FATF conceptual taxonomy.',
    dataType: 'VARCHAR',
    length: '16',
    format: 'TYP-XXX',
    nullable: false,
    primaryKey: false,
    foreignKey: false,
    sensitiveData: false,
    classification: 'CONFIDENTIAL',
    qualityRule: 'Matches approved typology code table',
    exampleValue: 'TYP-CYBER-01',
    maskingPolicy: 'Internal & Authorized Roles Only',
  },
  {
    id: 'DD-011',
    assetId: 'DEMO-ASSET-006',
    datasetCode: 'DEMO_CUST_TOKEN_IDX',
    fieldName: 'subject_risk_tier',
    thaiFieldName: 'ระดับความเสี่ยงลูกค้าจำลอง',
    englishFieldName: 'Customer Risk Tier',
    definition: 'Risk-based tier computed from synthetic behavioral indicators.',
    dataType: 'VARCHAR',
    length: '12',
    format: 'LOW|MED|HIGH',
    nullable: false,
    primaryKey: false,
    foreignKey: false,
    sensitiveData: true,
    classification: 'RESTRICTED',
    qualityRule: 'Enum check',
    exampleValue: 'HIGH',
    maskingPolicy: 'Masked outside Authorized Intelligence Roles',
  },
  {
    id: 'DD-012',
    assetId: 'DEMO-ASSET-007',
    datasetCode: 'DEMO_UBO_MOCK',
    fieldName: 'ubo_ownership_band',
    thaiFieldName: 'สัดส่วนผู้รับผลประโยชน์จำลอง',
    englishFieldName: 'Beneficial Ownership Band',
    definition: 'Percentage band of indirect or direct control (>=25%).',
    dataType: 'VARCHAR',
    length: '20',
    format: 'PCT_BAND',
    nullable: false,
    primaryKey: false,
    foreignKey: false,
    sensitiveData: false,
    classification: 'CONFIDENTIAL',
    qualityRule: 'Valid ownership threshold >= 25%',
    exampleValue: '25_TO_50_PCT',
    maskingPolicy: 'Purpose-Bound API Scope',
  },
];

export const BUSINESS_GLOSSARY: BusinessGlossaryTerm[] = [
  { id: 'GL-01', termEn: 'Data Stewardship', termTh: 'การบริบาลข้อมูล', domain: 'Governance', definition: 'ความรับผิดชอบในการดูแลคุณภาพ คำอธิบาย Metadata และการปฏิบัติตามนโยบายของชุดข้อมูล', steward: 'Data Steward Alpha', referenceType: 'Recommended Practice', relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-002'] },
  { id: 'GL-02', termEn: 'Data Lineage', termTh: 'สายธารข้อมูล', domain: 'Architecture', definition: 'แผนภาพแสดงต้นทาง การประมวลผล การแปลงรูป และการนำไปใช้งานปลายทางผ่าน API และ Dashboard', steward: 'Data Governance Officer', referenceType: 'Recommended Practice', relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-018'] },
  { id: 'GL-03', termEn: 'Data Minimization', termTh: 'การเก็บและใช้ข้อมูลเท่าที่จำเป็น', domain: 'Privacy / PDPA', definition: 'หลักการจำกัดขอบเขตข้อมูลส่วนบุคคลให้สอดคล้องเฉพาะวัตถุประสงค์ที่ได้รับอนุญาต', steward: 'Privacy Officer / DPO', referenceType: 'Legal Requirement', relatedAssetIds: ['DEMO-ASSET-006', 'DEMO-ASSET-025'] },
  { id: 'GL-04', termEn: 'Pseudonymization', termTh: 'การแฝงข้อมูลส่วนบุคคล', domain: 'Privacy / PDPA', definition: 'การแทนที่ข้อมูลระบุตัวตนด้วย Token เพื่อลดความเสี่ยงการระบุตัวบุคคลโดยตรง', steward: 'Privacy Officer / DPO', referenceType: 'Technical Control', relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-006'] },
  { id: 'GL-05', termEn: 'Purpose Limitation', termTh: 'การจำกัดวัตถุประสงค์การใช้ข้อมูล', domain: 'Privacy / PDPA', definition: 'การใช้หรือแลกเปลี่ยนข้อมูลต้องจำกัดเฉพาะวัตถุประสงค์ที่ชอบด้วยกฎหมายและได้รับการอนุมัติ', steward: 'Legal Officer', referenceType: 'Legal Requirement', relatedAssetIds: ['DEMO-ASSET-002', 'DEMO-ASSET-014'] },
  { id: 'GL-06', termEn: 'Beneficial Ownership (UBO)', termTh: 'ผู้ได้รับผลประโยชน์ที่แท้จริง', domain: 'AML/CFT', definition: 'บุคคลธรรมดาผู้มีอำนาจควบคุมหรือได้รับผลประโยชน์สูงสุดจากนิติบุคคลหรือทรัสต์', steward: 'Data Steward Gamma', referenceType: 'International Standard', relatedAssetIds: ['DEMO-ASSET-007'] },
  { id: 'GL-07', termEn: 'Zero Trust Architecture', termTh: 'สถาปัตยกรรมความมั่นคงแบบไม่ไว้วางใจโดยปริยาย', domain: 'Security', definition: 'แนวคิดการตรวจสอบสิทธิ์ ทุกคำขอ API และการเข้าถึงข้อมูลอย่างต่อเนื่องก่อนอนุญาต', steward: 'Security Officer', referenceType: 'Technical Control', relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-004'] },
  { id: 'GL-08', termEn: 'Immutable Audit Trail', termTh: 'บันทึกการตรวจสอบแบบแก้ไขไม่ได้', domain: 'Audit', definition: 'บันทึกเหตุการณ์แบบ Append-only ที่เก็บหลักฐานการเข้าถึง อนุมัติ และส่งออกข้อมูลทุกขั้นตอน', steward: 'Auditor', referenceType: 'Internal Policy', relatedAssetIds: ['DEMO-ASSET-030'] },
];

export const INITIAL_QUALITY_RULES: QualityRule[] = Array.from({ length: 22 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  const asset = INITIAL_DATA_ASSETS[i % INITIAL_DATA_ASSETS.length];
  const dims: QualityDimension7[] = [
    'completeness',
    'validity',
    'uniqueness',
    'consistency',
    'accuracy',
    'timeliness',
    'integrity',
  ];
  const ruleTypes: QualityRule['ruleType'][] = [
    'Completeness',
    'Format',
    'Uniqueness',
    'Referential',
    'Range',
    'Timeliness',
  ];
  const dim = dims[i % dims.length];
  const ruleType = ruleTypes[i % ruleTypes.length];
  const threshold = 95;
  const actualResult = i % 5 === 4 ? 87.4 : Number((96.2 + (i % 4) * 0.8).toFixed(1));
  const passed = actualResult >= threshold;
  const ruleNames = [
    'Required token identifier must not be null',
    'ISO 8601 transaction_date must be valid',
    'Data type must match schema definition',
    'Primary key transaction_id must be unique',
    'Amount band must match valid range policy',
    'Referential integrity to External Org Registry',
    'Dataset refresh must meet SLA timeliness',
    'Currency code must match ISO 4217 list',
  ];
  return {
    id: `DEMO-QR-${num}`,
    name: `${ruleNames[i % ruleNames.length]} (${asset.id})`,
    description: `Automated governance validation rule verifying ${dim} for ${asset.englishName}.`,
    ruleType,
    dimension: dim,
    assetId: asset.id,
    field: i % 2 === 0 ? 'customer_reference_token' : 'transaction_date',
    severity: passed ? 'Medium' : i % 2 === 0 ? 'Critical' : 'High',
    threshold,
    expectedResult: `>= ${threshold}%`,
    actualResult,
    passed,
    owner: asset.steward,
    lastExecution: '2026-11-28 08:30',
    issueCount: passed ? 0 : 12 + i * 3,
  };
});

export const INITIAL_QUALITY_ISSUES: QualityIssue[] = Array.from({ length: 16 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  const rule = INITIAL_QUALITY_RULES[(i * 2) % INITIAL_QUALITY_RULES.length];
  return {
    id: `DEMO-ISS-${num}`,
    ruleId: rule.id,
    assetId: rule.assetId,
    title:
      i % 3 === 0
        ? `Incomplete optional reference field in batch import (${rule.assetId})`
        : i % 3 === 1
          ? `Delayed refresh SLA beyond 24h window (${rule.assetId})`
          : `Code value mismatch against reference list (${rule.assetId})`,
    dimension: rule.dimension,
    severity: i < 3 ? 'Critical' : i < 8 ? 'High' : 'Medium',
    status: i < 6 ? 'Open' : i < 11 ? 'In Progress' : 'Resolved',
    assignedTo: rule.owner,
    detectedAt: `2026-11-${String(28 - (i % 10)).padStart(2, '0')}`,
    resolutionNote: i >= 11 ? 'Verified schema mapping and re-ran validation pipeline.' : undefined,
  };
});
