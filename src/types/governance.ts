export type UserRole = 'steward' | 'dpo' | 'analyst';

export type NavTab =
  | 'overview'
  | 'lineage'
  | 'quality'
  | 'lifecycle'
  | 'api-audit'
  | 'docs';

export type LifecycleStage =
  | 'ingest'
  | 'quality_pdpa'
  | 'approved'
  | 'exchange'
  | 'archived';

export type ConsumptionChannel = 'api' | 'download' | 'dashboard';

export type ChannelFilter = 'all' | ConsumptionChannel;

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface QualityDimensions {
  completeness: number;
  accuracy: number;
  consistency: number;
  timeliness: number;
  validity: number;
  uniqueness: number;
}

export interface QualityRuleCheck {
  id: string;
  nameTh: string;
  dimension: keyof QualityDimensions;
  standardRef: string;
  passed: boolean;
  passRate: number;
  failedCount: number;
}

export interface DatasetRecord {
  id: string;
  code: string;
  nameTh: string;
  nameEn: string;
  ownerDept: string;
  classification: 'ลับที่สุด (Secret-FIU)' | 'ลับ (Confidential-PII)' | 'ใช้ภายในราชการ';
  lifecycleStage: LifecycleStage;
  retentionYears: number;
  legalBasisTh: string;
  fatfRecommendations: string[];
  pdpaMaskingLevel: 'Strict Pseudonymization' | 'Field-Level Masking' | 'Aggregated Only';
  qualityDimensions: QualityDimensions;
  qualityRules: QualityRuleCheck[];
  recordCount: number;
  lastAuditAt: string;
}

export type LineageLayer = 'source' | 'governance' | 'consumer';

export interface LineageNode {
  id: string;
  labelTh: string;
  labelEn: string;
  layer: LineageLayer;
  channel?: ConsumptionChannel;
  categoryTh: string;
  x: number;
  y: number;
  securityProtocol: string;
  pdpaControl: string;
  fatfAlignment: string;
  fiuBenchmark: string;
  dailyVolume: string;
  qualityScore: number;
  sampleEndpointOrOutput: string;
}

export interface LineageEdge {
  id: string;
  from: string;
  to: string;
  channel: ConsumptionChannel;
  protocolLabel: string;
  encryption: string;
  maskedFields: string[];
}

export interface ApprovalRequest {
  id: string;
  datasetId: string;
  datasetName: string;
  requesterName: string;
  requesterOrg: string;
  organizationType: 'หน่วยงานรัฐ' | 'สถาบันการเงิน/เอกชน' | 'FIU ต่างประเทศ';
  channel: ConsumptionChannel;
  purpose: string;
  pdpaLegalBasis: string;
  status: ApprovalStatus;
  requestedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNote?: string;
}

export interface ApiEndpoint {
  id: string;
  path: string;
  method: 'POST' | 'GET';
  titleTh: string;
  securityProtocol: string;
  authScope: string;
  pdpaFilter: string;
  rateLimitPerMin: number;
  fatfRef: string;
  status: 'active' | 'restricted';
  callsToday: number;
  avgLatencyMs: number;
}

export type AuditActionType =
  | 'API_QUERY'
  | 'FILE_DOWNLOAD'
  | 'DASHBOARD_SYNC'
  | 'APPROVAL'
  | 'REJECTION'
  | 'QUALITY_AUDIT'
  | 'LIFECYCLE_MOVE';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  actionType: AuditActionType;
  targetName: string;
  channel: ConsumptionChannel | 'governance';
  securityMethod: string;
  pdpaPolicyApplied: string;
  result: 'SUCCESS' | 'MASKED' | 'BLOCKED';
  detail: string;
}

export interface PdpaSampleSubject {
  id: string;
  caseRef: string;
  citizenId: string;
  fullName: string;
  bankAccount: string;
  transactionAmount: number;
  institution: string;
  riskFlag: string;
}
