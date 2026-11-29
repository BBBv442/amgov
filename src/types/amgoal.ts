export type AppLanguage = 'th' | 'en';

export type RoleId =
  | 'executive'
  | 'dgo'
  | 'owner'
  | 'steward'
  | 'custodian'
  | 'analyst'
  | 'api_admin'
  | 'security_officer'
  | 'dpo'
  | 'legal_officer'
  | 'auditor'
  | 'external_consumer';

export type ClassificationLevel =
  | 'PUBLIC'
  | 'INTERNAL'
  | 'CONFIDENTIAL'
  | 'RESTRICTED';

export type LifecycleStage14 =
  | 'planning'
  | 'acquisition'
  | 'ingestion'
  | 'validation'
  | 'processing'
  | 'storage'
  | 'cataloging'
  | 'approval'
  | 'sharing'
  | 'usage'
  | 'monitoring'
  | 'retention'
  | 'archiving'
  | 'disposal';

export type ApprovalStep12 =
  | 'draft'
  | 'submitted'
  | 'steward_review'
  | 'owner_review'
  | 'security_review'
  | 'privacy_review'
  | 'legal_review'
  | 'executive_approval'
  | 'approved'
  | 'rejected'
  | 'returned'
  | 'completed';

export type QualityDimension7 =
  | 'accuracy'
  | 'completeness'
  | 'consistency'
  | 'validity'
  | 'uniqueness'
  | 'timeliness'
  | 'integrity';

export interface RoleDefinition {
  id: RoleId;
  nameTh: string;
  nameEn: string;
  department: string;
  summary: string;
  permissions: {
    viewExecutiveDashboard: boolean;
    editMetadata: boolean;
    manageQuality: boolean;
    approveSteward: boolean;
    approveOwner: boolean;
    approveSecurity: boolean;
    approvePrivacy: boolean;
    approveLegal: boolean;
    approveExecutive: boolean;
    manageApis: boolean;
    publishDashboard: boolean;
    requestDownload: boolean;
    approveDownload: boolean;
    managePolicies: boolean;
    viewAuditLog: boolean;
    manageSettings: boolean;
    unmaskTokenizedPreview: boolean;
  };
}

export interface DataDomain {
  id: string;
  nameEn: string;
  nameTh: string;
  description: string;
  owner: string;
  steward: string;
  standards: string[];
  policies: string[];
  qualityKpiTarget: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  status: 'Active' | 'Review';
}

export interface ClassificationConfig {
  level: ClassificationLevel;
  labelTh: string;
  description: string;
  handlingRequirements: string;
  accessRules: string;
  downloadRules: string;
  apiRules: string;
  maskingRules: string;
  sharingRules: string;
  retentionRules: string;
}

export interface DataAsset {
  id: string; // DEMO-ASSET-001
  thaiName: string;
  englishName: string;
  description: string;
  technicalDescription: string;
  domainId: string;
  domainName: string;
  owner: string;
  steward: string;
  custodian: string;
  sourceSystem: string;
  relatedSystems: string[];
  classification: ClassificationLevel;
  qualityScore: number;
  metadataCompleteness: number;
  lifecycleStage: LifecycleStage14;
  approvalStatus: 'Approved' | 'Pending' | 'Draft' | 'Rejected';
  lastUpdated: string;
  usageCount: number;
  containsPersonalData: boolean;
  containsSensitiveData: boolean;
  retentionPeriodYears: number;
  retentionStatus:
    | 'Active'
    | 'Retention Review'
    | 'Expiring Soon'
    | 'Archive Pending'
    | 'Archived'
    | 'Disposal Pending'
    | 'Disposed'
    | 'Legal Hold';
  purposeOfUse: string;
  sharingPolicy: string;
  privacyAssessmentStatus: 'Completed (For DPO Review)' | 'Pending Review' | 'Not Required';
  tags: string[];
  glossaryTerms: string[];
  technicalMetadata: {
    database: string;
    schema: string;
    table: string;
    pipeline: string;
    refreshFrequency: string;
    recordCount: number;
    dataSizeMb: number;
    location: string;
  };
  qualityBreakdown: Record<QualityDimension7, number>;
  dgaCategory?: 'ข้อมูลระเบียน' | 'ข้อมูลสถิติ' | 'ข้อมูลอ้างอิง' | 'ข้อมูลเครือข่าย/เชิงพื้นที่' | 'ข้อมูลรายงาน/ข่าวกรอง';
  formats?: Array<'API' | 'CSV' | 'XLS' | 'PDF' | 'JSON'>;
  agencyName?: string;
  createdDate?: string;
  lastReviewedDate?: string;
  apiCallsTotal?: number;
  exportCountTotal?: number;
  targetPlatforms?: PlatformHubId[];
}

export type PlatformHubId =
  | 'data.go.th'
  | 'gdcatalog.go.th'
  | 'dxc'
  | 'linkage_center'
  | 'thang_rath'
  | 'fatf';

export interface PlatformHubInfo {
  id: PlatformHubId;
  name: string;
  scope: 'ประเทศไทย' | 'สากล';
  description: string;
  requirementNote: string;
}

export interface SourceHealthStatus {
  id: string;
  sourceName: string;
  agency: string;
  endpoint: string;
  status: 'Connected' | 'Paused' | 'Disconnected';
  latencyMs: number;
  lastCheckedAt: string;
  uptimePercent: number;
}

export interface DataDictionaryField {
  id: string;
  assetId: string;
  datasetCode: string;
  fieldName: string;
  thaiFieldName: string;
  englishFieldName: string;
  definition: string;
  dataType: string;
  length: string;
  format: string;
  nullable: boolean;
  primaryKey: boolean;
  foreignKey: boolean;
  sensitiveData: boolean;
  classification: ClassificationLevel;
  qualityRule: string;
  exampleValue: string;
  maskingPolicy: string;
}

export interface BusinessGlossaryTerm {
  id: string;
  termEn: string;
  termTh: string;
  domain: string;
  definition: string;
  steward: string;
  referenceType: 'International Standard' | 'Legal Requirement' | 'Internal Policy' | 'Recommended Practice' | 'Technical Control';
  relatedAssetIds: string[];
}

export interface QualityRule {
  id: string;
  name: string;
  description: string;
  ruleType: 'Completeness' | 'Format' | 'Uniqueness' | 'Range' | 'Referential' | 'Timeliness';
  dimension: QualityDimension7;
  assetId: string;
  field: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  threshold: number;
  expectedResult: string;
  actualResult: number;
  passed: boolean;
  owner: string;
  lastExecution: string;
  issueCount: number;
}

export interface QualityIssue {
  id: string;
  ruleId: string;
  assetId: string;
  title: string;
  dimension: QualityDimension7;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved';
  assignedTo: string;
  detectedAt: string;
  resolutionNote?: string;
}

export interface ApprovalTimelineStep {
  step: ApprovalStep12;
  actor: string;
  role: string;
  timestamp: string;
  comment: string;
}

export interface ApprovalRequest {
  id: string; // DEMO-REQ-001
  requestType:
    | 'New Data Asset Registration'
    | 'Metadata Update'
    | 'Classification Change'
    | 'Data Sharing Request'
    | 'API Access Request'
    | 'Download Request'
    | 'Dashboard Publication'
    | 'Data Disposal';
  requester: string;
  organization: string;
  assetId: string;
  assetName: string;
  purpose: string;
  legalReference: string;
  classification: ClassificationLevel;
  isExternal: boolean;
  riskLevel: 'Low' | 'Medium' | 'High';
  submittedDate: string;
  currentStep: ApprovalStep12;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Returned';
  slaHours: number;
  approverRole: RoleId;
  timeline: ApprovalTimelineStep[];
}

export interface AccessRequestRecord {
  id: string;
  requester: string;
  organization: string;
  assetId: string;
  purposeOfUse: string;
  legalBasisRef: string;
  scope: string;
  requiredFields: string[];
  accessMethod: 'API' | 'Dashboard' | 'Secure Data Workspace' | 'Download' | 'Controlled Report' | 'Data Exchange';
  durationDays: number;
  frequency: 'Real-time' | 'Daily' | 'Weekly' | 'One-time';
  riskAssessment: 'Low' | 'Medium' | 'High';
  privacyReviewRequired: boolean;
  securityReviewRequired: boolean;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Returned';
  submittedAt: string;
}

export interface ExternalOrganization {
  id: string; // DEMO-ORG-001
  name: string;
  type: 'Government' | 'Financial Institution' | 'Regulatory' | 'Law Enforcement' | 'Private Sector' | 'International Organization';
  country: string;
  contact: string;
  agreementStatus: 'Active' | 'Expiring Soon' | 'Pending Renewal';
  connectedApis: number;
  sharedAssetsCount: number;
  riskScore: number;
  securityStatus: 'mTLS Verified' | 'Review Required';
  lastExchange: string;
  agreementExpiry: string;
  status: 'Active' | 'Suspended';
}

export interface DataSharingRecord {
  id: string;
  organizationId: string;
  organizationName: string;
  assetId: string;
  purpose: string;
  legalAuthorityRef: string;
  exchangeMethod: 'Secure API' | 'Secure File Transfer' | 'Controlled Workspace' | 'Approved Data Dashboard' | 'Federated Query Simulation';
  classification: ClassificationLevel;
  approvalStatus: 'Approved' | 'Pending' | 'Under Review';
  lastTransferAt: string;
  recordsExchanged: number;
}

export interface ApiEndpointRecord {
  id: string; // DEMO-API-001
  name: string;
  description: string;
  version: string;
  owner: string;
  assetId: string;
  classification: ClassificationLevel;
  method: 'GET' | 'POST';
  endpoint: string;
  authentication: 'OAuth 2.0 + mTLS (Simulated)' | 'OIDC + JWT Bearer (Simulated)';
  authorizationScope: string;
  rateLimitPerMin: number;
  lifecycleStatus: 'Draft' | 'Review' | 'Approved' | 'Published' | 'Active' | 'Suspended' | 'Deprecated' | 'Retired';
  consumerCount: number;
  callsToday: number;
  avgLatencyMs: number;
  lastUsed: string;
  sampleResponse: Record<string, unknown>;
}

export interface DashboardCatalogItem {
  id: string; // DEMO-DASH-001
  name: string;
  owner: string;
  sourceAssetIds: string[];
  classification: ClassificationLevel;
  status: 'Published' | 'Pending Approval' | 'Draft';
  publishedDate: string;
  usageViews: number;
  approvalStatus: 'Approved' | 'Pending';
  chartType: 'Bar' | 'Line' | 'Area' | 'Pie' | 'KPI Card' | 'Heatmap';
}

export interface DownloadRequestItem {
  id: string;
  datasetId: string;
  requester: string;
  purpose: string;
  requestedFields: string[];
  dateRange: string;
  format: 'CSV' | 'XLSX' | 'JSON';
  classification: ClassificationLevel;
  status: 'Approved' | 'Pending Approval' | 'Blocked (Approval Required)';
  expiryAt: string;
  downloadCount: number;
}

export interface GovernancePolicy {
  id: string;
  name: string;
  category:
    | 'Data Governance Policy'
    | 'Data Quality Policy'
    | 'Data Classification Policy'
    | 'Data Access Policy'
    | 'Data Sharing Policy'
    | 'Data Privacy Policy'
    | 'Data Retention Policy'
    | 'API Security Policy'
    | 'Data Lifecycle Policy'
    | 'Audit Policy';
  description: string;
  version: string;
  effectiveDate: string;
  reviewDate: string;
  owner: string;
  status: 'Published' | 'Under Review' | 'Draft' | 'Retired';
  referenceClassification: 'Legal Requirement' | 'Internal Policy' | 'Recommended Practice' | 'Technical Control';
  relatedStandards: string[];
  relatedAssetIds: string[];
}

export interface PrivacyAssessmentRecord {
  id: string;
  assetId: string;
  assetName: string;
  containsPersonalData: boolean;
  containsSensitiveData: boolean;
  processingPurpose: string;
  legalBasisRef: string;
  dataController: string;
  dataProcessor: string;
  minimizationApplied: boolean;
  maskingApplied: boolean;
  sharedExternally: boolean;
  dpiaRequired: boolean;
  riskScore: number;
  reviewStatus: 'For Legal / DPO Review' | 'Reviewed by DPO (Simulated)';
  breachSimulationReady: boolean;
}

export type LineageNodeType =
  | 'Source System'
  | 'External Organization'
  | 'Data Ingestion'
  | 'Raw Data'
  | 'Processing'
  | 'Validation'
  | 'Data Storage'
  | 'Data Catalog'
  | 'Data Asset'
  | 'API'
  | 'Dashboard'
  | 'User / Consumer'
  | 'Data Sharing'
  | 'Archive'
  | 'Disposal';

export type LineageEdgeType =
  | 'Data Flow'
  | 'Transformation'
  | 'API Consumption'
  | 'Dashboard Usage'
  | 'Sharing'
  | 'Dependency'
  | 'Approval'
  | 'Storage';

export interface LineageNodeItem {
  id: string;
  label: string;
  labelTh: string;
  nodeType: LineageNodeType;
  domain: string;
  classification: ClassificationLevel;
  lifecycleStatus: LifecycleStage14;
  owner: string;
  qualityScore: number;
  approvalStatus: 'Approved' | 'Pending';
  lastUpdated: string;
  x: number;
  y: number;
  relatedAssetId?: string;
}

export interface LineageEdgeItem {
  id: string;
  from: string;
  to: string;
  edgeType: LineageEdgeType;
  label: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  user: string;
  role: RoleId;
  organization: string;
  action:
    | 'Login Simulation'
    | 'Search'
    | 'View Data Asset'
    | 'Metadata Update'
    | 'Classification Change'
    | 'Data Access Request'
    | 'Approval'
    | 'Rejection'
    | 'Return for Revision'
    | 'API Request'
    | 'Download Request'
    | 'Download'
    | 'Dashboard Creation'
    | 'Dashboard Publication'
    | 'Data Exchange'
    | 'Policy Change'
    | 'Data Lifecycle Change'
    | 'Retention Change'
    | 'Data Disposal'
    | 'Quality Rule Execution';
  module: string;
  objectId: string;
  objectType: string;
  assetName: string;
  previousValue: string;
  newValue: string;
  reason: string;
  ipAddress: string;
  sessionId: string;
  requestId: string;
  approvalId: string;
  result: 'SUCCESS' | 'MASKED' | 'BLOCKED' | 'WARNING';
  severity: 'Info' | 'Low' | 'Medium' | 'High';
}

export interface NotificationItem {
  id: string;
  type:
    | 'Approval Request'
    | 'Approval Completed'
    | 'Rejected'
    | 'Returned for Revision'
    | 'Data Quality Alert'
    | 'Data Asset Expiry'
    | 'API Alert'
    | 'Security Alert'
    | 'Privacy Alert'
    | 'Data Retention Alert'
    | 'Data Sharing Agreement Expiry';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  targetRoute: string;
  severity: 'Info' | 'Warning' | 'Critical';
}

export interface GovernanceInsight {
  id: string;
  severity: 'Critical' | 'High' | 'Medium';
  title: string;
  description: string;
  recommendedAction: string;
  relatedAssetIds: string[];
  responsibleRole: string;
  dueDate: string;
}

export interface DemoScenario {
  id: string;
  titleTh: string;
  titleEn: string;
  summary: string;
  steps: Array<{
    stepTitle: string;
    route: string;
    instruction: string;
  }>;
}

export interface SecurityPolicyRule {
  id: string;
  role: RoleId;
  organization: string;
  purpose: string;
  assetId: string;
  classification: ClassificationLevel;
  fieldLevelAccess: 'Masked' | 'Tokenized' | 'Authorized Clear (Steward/DPO)';
  timeRestriction: string;
  downloadAllowed: boolean;
  apiScopes: string[];
  approvalRequired: boolean;
}
