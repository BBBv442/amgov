import type {
  AccessRequestRecord,
  ApiEndpointRecord,
  ApprovalRequest,
  AuditEvent,
  DashboardCatalogItem,
  DataSharingRecord,
  DemoScenario,
  DownloadRequestItem,
  ExternalOrganization,
  GovernancePolicy,
  LineageEdgeItem,
  LineageNodeItem,
  NotificationItem,
  PrivacyAssessmentRecord,
  SecurityPolicyRule,
} from '../types/amgoal';
import { INITIAL_DATA_ASSETS } from './mockDatabase';

export const EXTERNAL_ORGANIZATIONS: ExternalOrganization[] = [
  { id: 'DEMO-ORG-001', name: 'Government Agency Alpha', type: 'Government', country: 'Thailand', contact: 'liaison@agency-alpha.demo', agreementStatus: 'Active', connectedApis: 4, sharedAssetsCount: 6, riskScore: 18, securityStatus: 'mTLS Verified', lastExchange: '2026-11-28', agreementExpiry: '2028-09-30', status: 'Active' },
  { id: 'DEMO-ORG-002', name: 'Regulatory Organization Beta', type: 'Regulatory', country: 'Thailand', contact: 'gov-data@reg-beta.demo', agreementStatus: 'Active', connectedApis: 3, sharedAssetsCount: 5, riskScore: 22, securityStatus: 'mTLS Verified', lastExchange: '2026-11-27', agreementExpiry: '2027-12-31', status: 'Active' },
  { id: 'DEMO-ORG-003', name: 'Financial Institution Gamma', type: 'Financial Institution', country: 'Thailand', contact: 'compliance@bank-gamma.demo', agreementStatus: 'Active', connectedApis: 5, sharedAssetsCount: 4, riskScore: 28, securityStatus: 'mTLS Verified', lastExchange: '2026-11-28', agreementExpiry: '2027-06-30', status: 'Active' },
  { id: 'DEMO-ORG-004', name: 'Law Enforcement Agency Delta', type: 'Law Enforcement', country: 'Thailand', contact: 'intel@lea-delta.demo', agreementStatus: 'Active', connectedApis: 2, sharedAssetsCount: 3, riskScore: 24, securityStatus: 'mTLS Verified', lastExchange: '2026-11-26', agreementExpiry: '2028-03-31', status: 'Active' },
  { id: 'DEMO-ORG-005', name: 'Public Organization Epsilon', type: 'Government', country: 'Thailand', contact: 'opendata@pub-eps.demo', agreementStatus: 'Expiring Soon', connectedApis: 2, sharedAssetsCount: 4, riskScore: 15, securityStatus: 'mTLS Verified', lastExchange: '2026-11-25', agreementExpiry: '2026-12-28', status: 'Active' },
  { id: 'DEMO-ORG-006', name: 'Digital Asset Exchange Zeta', type: 'Private Sector', country: 'Thailand', contact: 'travelrule@vasp-zeta.demo', agreementStatus: 'Active', connectedApis: 2, sharedAssetsCount: 2, riskScore: 42, securityStatus: 'Review Required', lastExchange: '2026-11-27', agreementExpiry: '2027-08-15', status: 'Active' },
  { id: 'DEMO-ORG-007', name: 'International FIU Partner Eta', type: 'International Organization', country: 'Australia (Sim)', contact: 'esw-desk@fiu-eta.demo', agreementStatus: 'Active', connectedApis: 1, sharedAssetsCount: 2, riskScore: 30, securityStatus: 'mTLS Verified', lastExchange: '2026-11-24', agreementExpiry: '2028-01-31', status: 'Active' },
  { id: 'DEMO-ORG-008', name: 'International FIU Partner Theta', type: 'International Organization', country: 'Canada (Sim)', contact: 'esw-desk@fiu-theta.demo', agreementStatus: 'Active', connectedApis: 1, sharedAssetsCount: 2, riskScore: 27, securityStatus: 'mTLS Verified', lastExchange: '2026-11-23', agreementExpiry: '2028-05-30', status: 'Active' },
  { id: 'DEMO-ORG-009', name: 'Financial Sector Association Iota', type: 'Private Sector', country: 'Thailand', contact: 'sandbox@fsa-iota.demo', agreementStatus: 'Pending Renewal', connectedApis: 1, sharedAssetsCount: 2, riskScore: 35, securityStatus: 'Review Required', lastExchange: '2026-11-20', agreementExpiry: '2026-12-12', status: 'Active' },
  { id: 'DEMO-ORG-010', name: 'Customs & Trade Registry Kappa', type: 'Government', country: 'Thailand', contact: 'api@trade-kappa.demo', agreementStatus: 'Active', connectedApis: 2, sharedAssetsCount: 3, riskScore: 20, securityStatus: 'mTLS Verified', lastExchange: '2026-11-28', agreementExpiry: '2027-11-30', status: 'Active' },
];

export const DATA_SHARING_RECORDS: DataSharingRecord[] = Array.from({ length: 20 }, (_, i) => {
  const org = EXTERNAL_ORGANIZATIONS[i % EXTERNAL_ORGANIZATIONS.length];
  const asset = INITIAL_DATA_ASSETS[i % INITIAL_DATA_ASSETS.length];
  const methods: DataSharingRecord['exchangeMethod'][] = [
    'Secure API',
    'Secure File Transfer',
    'Controlled Workspace',
    'Approved Data Dashboard',
    'Federated Query Simulation',
  ];
  return {
    id: `DEMO-SHR-${String(i + 1).padStart(3, '0')}`,
    organizationId: org.id,
    organizationName: org.name,
    assetId: asset.id,
    purpose: `Authorized governance & analytical exchange simulation (${asset.domainName})`,
    legalAuthorityRef: 'Configurable Legal Authority Reference (MOU / Law Review)',
    exchangeMethod: methods[i % methods.length],
    classification: asset.classification,
    approvalStatus: i % 5 === 0 ? 'Pending' : 'Approved',
    lastTransferAt: `2026-11-${String(28 - (i % 14)).padStart(2, '0')} 14:20`,
    recordsExchanged: 450 + i * 190,
  };
});

export const INITIAL_APIS: ApiEndpointRecord[] = Array.from({ length: 20 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  const asset = INITIAL_DATA_ASSETS[i % INITIAL_DATA_ASSETS.length];
  const paths = [
    '/mock-api/v1/data-assets',
    '/mock-api/v1/data-assets/{assetId}/metadata',
    '/mock-api/v1/data-assets/{assetId}/quality',
    '/mock-api/v1/access-requests',
    '/mock-api/v1/lineage/{assetId}',
    '/mock-api/v1/fiu/tokenized-entity-check',
    '/mock-api/v1/exchange/ubo-verification',
    '/mock-api/v1/analytics/typology-aggregates',
    '/mock-api/v1/dictionary/fields',
    '/mock-api/v1/policies/classification',
  ];
  const endpoint = paths[i % paths.length] + (i >= 10 ? `?partition=p${i - 9}` : '');
  const method: 'GET' | 'POST' = i === 3 || i === 5 || i === 13 ? 'POST' : 'GET';
  const callsToday = i < 2 ? 4850 : 320 + i * 145;
  return {
    id: `DEMO-API-${num}`,
    name: `AMGOAL Service ${num} — ${asset.englishName.slice(0, 32)}`,
    description: `Mock governance API exposing controlled access to ${asset.id} (${asset.classification}).`,
    version: i % 3 === 0 ? 'v1.2' : 'v1.0',
    owner: 'API Administrator (Simulated)',
    assetId: asset.id,
    classification: asset.classification,
    method,
    endpoint,
    authentication:
      asset.classification === 'RESTRICTED'
        ? 'OAuth 2.0 + mTLS (Simulated)'
        : 'OIDC + JWT Bearer (Simulated)',
    authorizationScope:
      asset.classification === 'RESTRICTED'
        ? 'amgoal:restricted:read_masked'
        : 'amgoal:catalog:read',
    rateLimitPerMin: asset.classification === 'RESTRICTED' ? 60 : 200,
    lifecycleStatus: i === 18 ? 'Review' : i === 19 ? 'Deprecated' : 'Active',
    consumerCount: 2 + (i % 7),
    callsToday,
    avgLatencyMs: 24 + (i % 9) * 8,
    lastUsed: `2026-11-28 ${String(9 + (i % 10)).padStart(2, '0')}:15`,
    sampleResponse: {
      mode: 'PROTOTYPE_SIMULATION',
      notice: 'DEMO DATA — NOT REAL AMLO DATA',
      apiId: `DEMO-API-${num}`,
      assetId: asset.id,
      classification: asset.classification,
      maskingApplied: asset.classification !== 'PUBLIC',
      data: {
        sampleToken: 'DEMO-CUST-0001',
        transactionRef: 'DEMO-TXN-00123',
        qualityScore: asset.qualityScore,
        lifecycleStage: asset.lifecycleStage,
      },
    },
  };
});

export const INITIAL_DASHBOARDS: DashboardCatalogItem[] = Array.from({ length: 10 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  const chartTypes: DashboardCatalogItem['chartType'][] = [
    'Bar',
    'Line',
    'Area',
    'Pie',
    'KPI Card',
    'Heatmap',
  ];
  const asset = INITIAL_DATA_ASSETS[i * 2];
  return {
    id: `DEMO-DASH-${num}`,
    name: [
      'National AML Typology Trends (Aggregated)',
      'Data Quality & Stewardship SLA Monitor',
      'Cross-Border Wire Volume Heatmap (K-Anon)',
      'VASP Travel Rule Completeness Tracker',
      'Inter-Agency Exchange Activity Summary',
      'PDPA Masking & Privacy Compliance View',
      'Lifecycle Retention & Disposal Readiness',
      'API Gateway Traffic & Latency Overview',
      'Beneficial Ownership Coverage Analytics',
      'Executive Governance Risk Posture (Draft)',
    ][i],
    owner: i === 9 ? 'Data Analyst Alpha' : 'Data Governance Officer',
    sourceAssetIds: [asset.id, INITIAL_DATA_ASSETS[(i * 2 + 1) % 32].id],
    classification: i % 2 === 0 ? 'INTERNAL' : 'PUBLIC',
    status: i >= 8 ? 'Pending Approval' : 'Published',
    publishedDate: `2026-11-${String(10 + i).padStart(2, '0')}`,
    usageViews: 140 + i * 65,
    approvalStatus: i >= 8 ? 'Pending' : 'Approved',
    chartType: chartTypes[i % chartTypes.length],
  };
});

export const INITIAL_APPROVAL_REQUESTS: ApprovalRequest[] = Array.from({ length: 15 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  const asset = INITIAL_DATA_ASSETS[i % INITIAL_DATA_ASSETS.length];
  const reqTypes: ApprovalRequest['requestType'][] = [
    'Data Sharing Request',
    'API Access Request',
    'Download Request',
    'New Data Asset Registration',
    'Metadata Update',
    'Dashboard Publication',
    'Classification Change',
    'Data Disposal',
  ];
  const steps: ApprovalRequest['currentStep'][] = [
    'steward_review',
    'owner_review',
    'security_review',
    'privacy_review',
    'legal_review',
    'executive_approval',
  ];
  const currentStep = i < 9 ? steps[i % steps.length] : i < 12 ? 'approved' : 'returned';
  const status: ApprovalRequest['status'] =
    i < 9 ? 'Pending' : i < 12 ? 'Approved' : 'Returned';
  const roleMap: Record<string, ApprovalRequest['approverRole']> = {
    steward_review: 'steward',
    owner_review: 'owner',
    security_review: 'security_officer',
    privacy_review: 'dpo',
    legal_review: 'legal_officer',
    executive_approval: 'executive',
  };
  const org = EXTERNAL_ORGANIZATIONS[i % EXTERNAL_ORGANIZATIONS.length];
  return {
    id: `DEMO-REQ-${num}`,
    requestType: reqTypes[i % reqTypes.length],
    requester: `Demo Officer ${num}`,
    organization: i % 2 === 0 ? org.name : 'Internal AMLO Analytics Unit (Sim)',
    assetId: asset.id,
    assetName: asset.thaiName,
    purpose: `Simulated governance request for ${reqTypes[i % reqTypes.length]} aligned with purpose limitation.`,
    legalReference: 'Configurable Legal / Policy Reference (Requires Legal/DPO Review)',
    classification: asset.classification,
    isExternal: i % 2 === 0,
    riskLevel: asset.classification === 'RESTRICTED' ? 'High' : i % 3 === 0 ? 'Medium' : 'Low',
    submittedDate: `2026-11-${String(28 - (i % 8)).padStart(2, '0')}`,
    currentStep,
    status,
    slaHours: asset.classification === 'RESTRICTED' ? 24 : 48,
    approverRole: roleMap[currentStep] ?? 'dgo',
    timeline: [
      {
        step: 'submitted',
        actor: `Demo Officer ${num}`,
        role: 'requester',
        timestamp: `2026-11-${String(28 - (i % 8)).padStart(2, '0')}T09:00:00Z`,
        comment: 'Submitted synthetic request with purpose & scope.',
      },
    ],
  };
});

export const INITIAL_ACCESS_REQUESTS: AccessRequestRecord[] = Array.from({ length: 10 }, (_, i) => {
  const asset = INITIAL_DATA_ASSETS[(i * 3) % INITIAL_DATA_ASSETS.length];
  const methods: AccessRequestRecord['accessMethod'][] = [
    'API',
    'Dashboard',
    'Secure Data Workspace',
    'Download',
    'Controlled Report',
    'Data Exchange',
  ];
  return {
    id: `DEMO-DAR-${String(i + 1).padStart(3, '0')}`,
    requester: `Demo Analyst ${i + 1}`,
    organization: EXTERNAL_ORGANIZATIONS[i % EXTERNAL_ORGANIZATIONS.length].name,
    assetId: asset.id,
    purposeOfUse: 'Statistical typology correlation and risk monitoring (Demo Simulation)',
    legalBasisRef: 'Legal Basis Reference — For Legal/DPO Verification',
    scope: 'Tokenized identifiers and aggregate bands only',
    requiredFields: ['transaction_id', 'transaction_date', 'amount_band', 'customer_reference_token'],
    accessMethod: methods[i % methods.length],
    durationDays: 90,
    frequency: i % 2 === 0 ? 'Daily' : 'Real-time',
    riskAssessment: asset.classification === 'RESTRICTED' ? 'High' : 'Medium',
    privacyReviewRequired: asset.containsPersonalData,
    securityReviewRequired: asset.classification === 'RESTRICTED' || asset.classification === 'CONFIDENTIAL',
    status: i < 5 ? 'Pending' : i < 8 ? 'Approved' : 'Returned',
    submittedAt: `2026-11-${String(20 + (i % 8)).padStart(2, '0')}`,
  };
});

export const INITIAL_DOWNLOAD_REQUESTS: DownloadRequestItem[] = Array.from({ length: 8 }, (_, i) => {
  const asset = INITIAL_DATA_ASSETS[i];
  const formats: DownloadRequestItem['format'][] = ['CSV', 'XLSX', 'JSON'];
  const isRestricted = asset.classification === 'RESTRICTED';
  return {
    id: `DEMO-DL-${String(i + 1).padStart(3, '0')}`,
    datasetId: asset.id,
    requester: `Demo User ${i + 1}`,
    purpose: 'Controlled synthetic data verification package',
    requestedFields: ['transaction_id', 'transaction_date', 'amount_band'],
    dateRange: '2026-10-01 to 2026-11-28',
    format: formats[i % formats.length],
    classification: asset.classification,
    status: isRestricted && i !== 0 ? 'Blocked (Approval Required)' : i % 3 === 0 ? 'Approved' : 'Pending Approval',
    expiryAt: '2026-12-05 18:00',
    downloadCount: i === 0 ? 2 : 0,
  };
});

export const INITIAL_POLICIES: GovernancePolicy[] = [
  { id: 'POL-01', name: 'Enterprise Data Governance Charter', category: 'Data Governance Policy', description: 'Defines roles of Data Owners, Stewards, Custodians, and Committee oversight.', version: 'v2.1', effectiveDate: '2026-01-15', reviewDate: '2027-01-15', owner: 'Data Governance Officer', status: 'Published', referenceClassification: 'Internal Policy', relatedStandards: ['DAMA-DMBOK', 'ISO/IEC 11179'], relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-008'] },
  { id: 'POL-02', name: 'Data Quality 7-Dimension Standard', category: 'Data Quality Policy', description: 'Sets minimum threshold (95%) across Accuracy, Completeness, Consistency, Validity, Uniqueness, Timeliness, and Integrity.', version: 'v1.4', effectiveDate: '2026-03-01', reviewDate: '2027-03-01', owner: 'Data Steward Alpha', status: 'Published', referenceClassification: 'Recommended Practice', relatedStandards: ['DAMA Quality', 'FATF R.29 (Ref)'], relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-003'] },
  { id: 'POL-03', name: '4-Tier Data Classification Policy', category: 'Data Classification Policy', description: 'Configurable framework separating PUBLIC, INTERNAL, CONFIDENTIAL, and RESTRICTED handling controls.', version: 'v3.0', effectiveDate: '2026-02-01', reviewDate: '2027-02-01', owner: 'Security Officer', status: 'Published', referenceClassification: 'Internal Policy', relatedStandards: ['ISO/IEC 27001 (Ref)'], relatedAssetIds: ['DEMO-ASSET-002', 'DEMO-ASSET-006'] },
  { id: 'POL-04', name: 'Least-Privilege Data Access Policy', category: 'Data Access Policy', description: 'Requires RBAC + Purpose Binding and dual sign-off for CONFIDENTIAL/RESTRICTED datasets.', version: 'v2.0', effectiveDate: '2026-04-01', reviewDate: '2027-04-01', owner: 'Security Officer', status: 'Published', referenceClassification: 'Technical Control', relatedStandards: ['Zero Trust', 'NIST CSF (Ref)'], relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-018'] },
  { id: 'POL-05', name: 'Inter-Agency & Private Data Sharing Policy', category: 'Data Sharing Policy', description: 'Mandates formal agreements, legal basis review, and privacy checks prior to external sharing.', version: 'v1.8', effectiveDate: '2026-05-01', reviewDate: '2027-05-01', owner: 'Legal Officer', status: 'Published', referenceClassification: 'Legal Requirement', relatedStandards: ['FATF R.2 / R.40 (Ref)', 'PDPA'], relatedAssetIds: ['DEMO-ASSET-004', 'DEMO-ASSET-014'] },
  { id: 'POL-06', name: 'PDPA Privacy by Design & Masking Standard', category: 'Data Privacy Policy', description: 'Enforces tokenization, pseudonymization, data minimization, and DPIA triggers.', version: 'v2.2', effectiveDate: '2026-02-15', reviewDate: '2027-02-15', owner: 'Privacy Officer / DPO', status: 'Published', referenceClassification: 'Legal Requirement', relatedStandards: ['Thailand PDPA B.E. 2562'], relatedAssetIds: ['DEMO-ASSET-006', 'DEMO-ASSET-025'] },
  { id: 'POL-07', name: 'Data Retention & Supervised Disposal Policy', category: 'Data Retention Policy', description: 'Defines retention periods, Legal Hold overrides, and disposal certificate evidence.', version: 'v1.3', effectiveDate: '2026-06-01', reviewDate: '2027-06-01', owner: 'Data Custodian', status: 'Published', referenceClassification: 'Internal Policy', relatedStandards: ['PDPA Retention Limit'], relatedAssetIds: ['DEMO-ASSET-022', 'DEMO-ASSET-023'] },
  { id: 'POL-08', name: 'High-Security API Gateway Policy', category: 'API Security Policy', description: 'Requires mTLS/OAuth2 simulation, rate limiting, and immutable API audit logging.', version: 'v2.4', effectiveDate: '2026-07-01', reviewDate: '2027-07-01', owner: 'API Administrator', status: 'Published', referenceClassification: 'Technical Control', relatedStandards: ['Zero Trust', 'ISO/IEC 27002 (Ref)'], relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-004'] },
  { id: 'POL-09', name: 'Analytics & Dashboard Publication Gate Policy', category: 'Data Lifecycle Policy', description: 'Blocks dashboard publication unless metadata, owner, classification, and privacy checks pass.', version: 'v1.1', effectiveDate: '2026-08-01', reviewDate: '2027-08-01', owner: 'Data Governance Officer', status: 'Under Review', referenceClassification: 'Internal Policy', relatedStandards: ['DAMA-DMBOK'], relatedAssetIds: ['DEMO-ASSET-010', 'DEMO-ASSET-013'] },
  { id: 'POL-10', name: 'Append-Only Audit & Evidence Policy', category: 'Audit Policy', description: 'Prohibits alteration of audit records and mandates exportable compliance evidence.', version: 'v1.5', effectiveDate: '2026-01-10', reviewDate: '2027-01-10', owner: 'Auditor', status: 'Published', referenceClassification: 'Internal Policy', relatedStandards: ['ISO/IEC 27001 (Ref)'], relatedAssetIds: ['DEMO-ASSET-030'] },
];

export const PRIVACY_ASSESSMENTS: PrivacyAssessmentRecord[] = INITIAL_DATA_ASSETS.slice(0, 10).map((asset, i) => ({
  id: `DEMO-DPIA-${String(i + 1).padStart(3, '0')}`,
  assetId: asset.id,
  assetName: asset.thaiName,
  containsPersonalData: asset.containsPersonalData,
  containsSensitiveData: asset.containsSensitiveData,
  processingPurpose: asset.purposeOfUse,
  legalBasisRef: 'PDPA Legal Basis Placeholder — For Legal / DPO Review',
  dataController: 'AMLO Data Governance Simulation Unit',
  dataProcessor: 'AMGOAL Processing Engine (Mock)',
  minimizationApplied: true,
  maskingApplied: asset.classification !== 'PUBLIC',
  sharedExternally: i % 2 === 0,
  dpiaRequired: asset.containsSensitiveData,
  riskScore: asset.containsSensitiveData ? 74 : asset.containsPersonalData ? 48 : 15,
  reviewStatus: i % 3 === 0 ? 'For Legal / DPO Review' : 'Reviewed by DPO (Simulated)',
  breachSimulationReady: true,
}));

export const SECURITY_POLICY_RULES: SecurityPolicyRule[] = [
  { id: 'SEC-R01', role: 'analyst', organization: 'Internal AMLO (Sim)', purpose: 'Typology Analytics', assetId: 'DEMO-ASSET-001', classification: 'RESTRICTED', fieldLevelAccess: 'Masked', timeRestriction: '08:00–18:00 ICT', downloadAllowed: false, apiScopes: ['amgoal:analytics:agg'], approvalRequired: true },
  { id: 'SEC-R02', role: 'dpo', organization: 'Privacy Office (Sim)', purpose: 'PDPA & DPIA Verification', assetId: 'DEMO-ASSET-006', classification: 'RESTRICTED', fieldLevelAccess: 'Authorized Clear (Steward/DPO)', timeRestriction: '24x7 Hardware Token', downloadAllowed: false, apiScopes: ['amgoal:privacy:audit'], approvalRequired: true },
  { id: 'SEC-R03', role: 'external_consumer', organization: 'Government Agency Alpha', purpose: 'Inter-agency Exchange', assetId: 'DEMO-ASSET-007', classification: 'CONFIDENTIAL', fieldLevelAccess: 'Tokenized', timeRestriction: 'MOU Validity Window', downloadAllowed: false, apiScopes: ['amgoal:exchange:ubo'], approvalRequired: true },
  { id: 'SEC-R04', role: 'api_admin', organization: 'API Operations (Sim)', purpose: 'Gateway Health & Schema', assetId: 'DEMO-ASSET-011', classification: 'PUBLIC', fieldLevelAccess: 'Masked', timeRestriction: '24x7', downloadAllowed: true, apiScopes: ['amgoal:catalog:read'], approvalRequired: false },
];

export const LINEAGE_NODES_22: LineageNodeItem[] = [
  // Col 1: External & Source Systems (x = 20)
  { id: 'LN-01', label: 'Financial Institution Gamma', labelTh: 'สถาบันการเงิน Gamma (External)', nodeType: 'External Organization', domain: 'Transaction Information', classification: 'CONFIDENTIAL', lifecycleStatus: 'acquisition', owner: 'Org Liaison', qualityScore: 96.4, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 20, y: 30 },
  { id: 'LN-02', label: 'Digital Asset Exchange Zeta', labelTh: 'ผู้ประกอบธุรกิจสินทรัพย์ดิจิทัล Zeta', nodeType: 'External Organization', domain: 'Transaction Information', classification: 'RESTRICTED', lifecycleStatus: 'acquisition', owner: 'Org Liaison', qualityScore: 88.2, approvalStatus: 'Pending', lastUpdated: '2026-11-28', x: 20, y: 125 },
  { id: 'LN-03', label: 'Government Agency Alpha', labelTh: 'หน่วยงานรัฐ Alpha (DOPA/DBD Mock)', nodeType: 'Source System', domain: 'Identity Information', classification: 'CONFIDENTIAL', lifecycleStatus: 'acquisition', owner: 'Data Owner Beta', qualityScore: 97.1, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 20, y: 220 },
  { id: 'LN-04', label: 'International FIU Partner Eta', labelTh: 'หน่วยข่าวกรองต่างประเทศ Eta', nodeType: 'External Organization', domain: 'Investigation Support Information', classification: 'RESTRICTED', lifecycleStatus: 'acquisition', owner: 'Data Owner Alpha', qualityScore: 98.0, approvalStatus: 'Approved', lastUpdated: '2026-11-27', x: 20, y: 315 },
  { id: 'LN-05', label: 'Reference Registry (ISO/Sanctions)', labelTh: 'ฐานข้อมูลอ้างอิงสากล', nodeType: 'Source System', domain: 'External Reference Data', classification: 'PUBLIC', lifecycleStatus: 'acquisition', owner: 'Data Steward Delta', qualityScore: 99.4, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 20, y: 410 },

  // Col 2: Ingestion & Raw (x = 230)
  { id: 'LN-06', label: 'mTLS Ingestion Gateway', labelTh: 'เกตเวย์รับข้อมูล mTLS', nodeType: 'Data Ingestion', domain: 'Transaction Information', classification: 'RESTRICTED', lifecycleStatus: 'ingestion', owner: 'API Administrator', qualityScore: 97.5, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 230, y: 75 },
  { id: 'LN-07', label: 'Inter-Agency Data Exchange Hub', labelTh: 'ศูนย์แลกเปลี่ยนข้อมูลภาครัฐ', nodeType: 'Data Sharing', domain: 'Organization Information', classification: 'CONFIDENTIAL', lifecycleStatus: 'ingestion', owner: 'Data Steward Gamma', qualityScore: 95.8, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 230, y: 220 },
  { id: 'LN-08', label: 'Raw Staging Zone (Encrypted)', labelTh: 'พื้นที่พักข้อมูลดิบเข้ารหัส', nodeType: 'Raw Data', domain: 'Financial Information', classification: 'RESTRICTED', lifecycleStatus: 'ingestion', owner: 'Data Custodian', qualityScore: 94.0, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 230, y: 350 },

  // Col 3: Validation & Processing (x = 440)
  { id: 'LN-09', label: '7-Dimension Quality Engine', labelTh: 'กลไกตรวจคุณภาพข้อมูล 7 มิติ', nodeType: 'Validation', domain: 'Regulatory Information', classification: 'INTERNAL', lifecycleStatus: 'validation', owner: 'Data Steward Alpha', qualityScore: 98.2, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 440, y: 95 },
  { id: 'LN-10', label: 'PDPA Tokenization & Masking', labelTh: 'ระบบแฝงและปกปิดข้อมูล PDPA', nodeType: 'Processing', domain: 'Identity Information', classification: 'RESTRICTED', lifecycleStatus: 'processing', owner: 'Privacy Officer / DPO', qualityScore: 99.1, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 440, y: 235 },
  { id: 'LN-11', label: 'Sovereign Mock Warehouse', labelTh: 'คลังข้อมูลหลัก (Storage)', nodeType: 'Data Storage', domain: 'Financial Information', classification: 'RESTRICTED', lifecycleStatus: 'storage', owner: 'Data Custodian', qualityScore: 97.8, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 440, y: 375 },

  // Col 4: Catalog & Core Data Assets (x = 650)
  { id: 'LN-12', label: 'AMGOAL Metadata Catalog', labelTh: 'แค็ตตาล็อกข้อมูลและ Metadata', nodeType: 'Data Catalog', domain: 'Regulatory Information', classification: 'INTERNAL', lifecycleStatus: 'cataloging', owner: 'Data Governance Officer', qualityScore: 96.5, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 650, y: 65 },
  { id: 'LN-13', label: 'FIU_SAMPLE_TRANSACTION', labelTh: 'ชุดข้อมูลธุรกรรมตัวอย่าง (001)', nodeType: 'Data Asset', domain: 'Transaction Information', classification: 'RESTRICTED', lifecycleStatus: 'sharing', owner: 'Data Owner Alpha', qualityScore: 96.4, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 650, y: 175, relatedAssetId: 'DEMO-ASSET-001' },
  { id: 'LN-14', label: 'Synthetic STR Registry', labelTh: 'ทะเบียน STR จำลอง (002)', nodeType: 'Data Asset', domain: 'Investigation Support Information', classification: 'RESTRICTED', lifecycleStatus: 'monitoring', owner: 'Data Owner Alpha', qualityScore: 95.3, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 650, y: 285, relatedAssetId: 'DEMO-ASSET-002' },
  { id: 'LN-15', label: 'UBO & Corporate Master', labelTh: 'ทะเบียน UBO จำลอง (007)', nodeType: 'Data Asset', domain: 'Organization Information', classification: 'CONFIDENTIAL', lifecycleStatus: 'approval', owner: 'Data Owner Gamma', qualityScore: 91.2, approvalStatus: 'Pending', lastUpdated: '2026-11-27', x: 650, y: 395, relatedAssetId: 'DEMO-ASSET-007' },

  // Col 5: APIs & Analytics (x = 860)
  { id: 'LN-16', label: 'API: /fiu/tokenized-check', labelTh: 'API ตรวจสอบตัวตน Tokenized', nodeType: 'API', domain: 'Investigation Support Information', classification: 'RESTRICTED', lifecycleStatus: 'sharing', owner: 'API Administrator', qualityScore: 99.0, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 860, y: 80 },
  { id: 'LN-17', label: 'API: /exchange/ubo-verify', labelTh: 'API แลกเปลี่ยนข้อมูล UBO', nodeType: 'API', domain: 'Organization Information', classification: 'CONFIDENTIAL', lifecycleStatus: 'sharing', owner: 'API Administrator', qualityScore: 97.4, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 860, y: 195 },
  { id: 'LN-18', label: 'Executive AML Dashboard', labelTh: 'แดชบอร์ดภาพรวมความเสี่ยง', nodeType: 'Dashboard', domain: 'Risk Analysis Data', classification: 'INTERNAL', lifecycleStatus: 'usage', owner: 'Data Governance Officer', qualityScore: 98.8, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 860, y: 305 },
  { id: 'LN-19', label: 'Cold Archive & Disposal Vault', labelTh: 'คลังจัดเก็บถาวร / ทำลายตามอายุ', nodeType: 'Archive', domain: 'Regulatory Information', classification: 'CONFIDENTIAL', lifecycleStatus: 'archiving', owner: 'Data Custodian', qualityScore: 99.2, approvalStatus: 'Approved', lastUpdated: '2026-11-25', x: 860, y: 410 },

  // Col 6: Consumers & Disposal (x = 1070)
  { id: 'LN-20', label: 'Law Enforcement Delta (API)', labelTh: 'หน่วยงาน Delta (ผู้บริโภค API)', nodeType: 'User / Consumer', domain: 'Investigation Support Information', classification: 'RESTRICTED', lifecycleStatus: 'usage', owner: 'External Consumer', qualityScore: 99.0, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 1070, y: 95 },
  { id: 'LN-21', label: 'Executive & FIU Analysts', labelTh: 'ผู้บริหารและนักวิเคราะห์ ปปง.', nodeType: 'User / Consumer', domain: 'Risk Analysis Data', classification: 'INTERNAL', lifecycleStatus: 'usage', owner: 'Executive', qualityScore: 98.8, approvalStatus: 'Approved', lastUpdated: '2026-11-28', x: 1070, y: 260 },
  { id: 'LN-22', label: 'Supervised Disposal Cert', labelTh: 'กระบวนการทำลายข้อมูลจำลอง', nodeType: 'Disposal', domain: 'Regulatory Information', classification: 'INTERNAL', lifecycleStatus: 'disposal', owner: 'Data Custodian', qualityScore: 100.0, approvalStatus: 'Approved', lastUpdated: '2026-11-25', x: 1070, y: 410 },
];

export const LINEAGE_EDGES_32: LineageEdgeItem[] = [
  { id: 'LE-01', from: 'LN-01', to: 'LN-06', edgeType: 'Data Flow', label: 'mTLS Batch' },
  { id: 'LE-02', from: 'LN-02', to: 'LN-06', edgeType: 'Data Flow', label: 'Travel Rule Stream' },
  { id: 'LE-03', from: 'LN-03', to: 'LN-07', edgeType: 'Sharing', label: 'Gov-Link API' },
  { id: 'LE-04', from: 'LN-04', to: 'LN-07', edgeType: 'Sharing', label: 'FIU Secure Channel' },
  { id: 'LE-05', from: 'LN-05', to: 'LN-09', edgeType: 'Dependency', label: 'Ref Lookup' },
  { id: 'LE-06', from: 'LN-06', to: 'LN-08', edgeType: 'Storage', label: 'Encrypted Stage' },
  { id: 'LE-07', from: 'LN-07', to: 'LN-08', edgeType: 'Storage', label: 'Encrypted Stage' },
  { id: 'LE-08', from: 'LN-06', to: 'LN-09', edgeType: 'Data Flow', label: 'Schema Check' },
  { id: 'LE-09', from: 'LN-08', to: 'LN-09', edgeType: 'Data Flow', label: 'Quality Scan' },
  { id: 'LE-10', from: 'LN-09', to: 'LN-10', edgeType: 'Transformation', label: 'Cleansed Records' },
  { id: 'LE-11', from: 'LN-10', to: 'LN-11', edgeType: 'Storage', label: 'Tokenized Persist' },
  { id: 'LE-12', from: 'LN-09', to: 'LN-12', edgeType: 'Dependency', label: 'DQ Metrics' },
  { id: 'LE-13', from: 'LN-11', to: 'LN-12', edgeType: 'Dependency', label: 'Register Schema' },
  { id: 'LE-14', from: 'LN-11', to: 'LN-13', edgeType: 'Transformation', label: 'Curate Asset 001' },
  { id: 'LE-15', from: 'LN-11', to: 'LN-14', edgeType: 'Transformation', label: 'Curate Asset 002' },
  { id: 'LE-16', from: 'LN-07', to: 'LN-15', edgeType: 'Transformation', label: 'Curate Asset 007' },
  { id: 'LE-17', from: 'LN-12', to: 'LN-13', edgeType: 'Approval', label: 'Catalog Publish' },
  { id: 'LE-18', from: 'LN-12', to: 'LN-14', edgeType: 'Approval', label: 'Catalog Publish' },
  { id: 'LE-19', from: 'LN-13', to: 'LN-16', edgeType: 'API Consumption', label: 'OAuth2 + mTLS' },
  { id: 'LE-20', from: 'LN-14', to: 'LN-16', edgeType: 'API Consumption', label: 'Tokenized Match' },
  { id: 'LE-21', from: 'LN-15', to: 'LN-17', edgeType: 'API Consumption', label: 'Scope Verify' },
  { id: 'LE-22', from: 'LN-13', to: 'LN-18', edgeType: 'Dashboard Usage', label: 'K-Anonymized' },
  { id: 'LE-23', from: 'LN-14', to: 'LN-18', edgeType: 'Dashboard Usage', label: 'Typology Cube' },
  { id: 'LE-24', from: 'LN-15', to: 'LN-18', edgeType: 'Dashboard Usage', label: 'UBO Risk Agg' },
  { id: 'LE-25', from: 'LN-14', to: 'LN-19', edgeType: 'Storage', label: 'Retention >10Y' },
  { id: 'LE-26', from: 'LN-11', to: 'LN-19', edgeType: 'Storage', label: 'Cold Snapshot' },
  { id: 'LE-27', from: 'LN-16', to: 'LN-20', edgeType: 'Sharing', label: 'Authorized Query' },
  { id: 'LE-28', from: 'LN-17', to: 'LN-20', edgeType: 'Sharing', label: 'UBO Response' },
  { id: 'LE-29', from: 'LN-16', to: 'LN-21', edgeType: 'API Consumption', label: 'Analyst Query' },
  { id: 'LE-30', from: 'LN-18', to: 'LN-21', edgeType: 'Dashboard Usage', label: 'BI Viewing' },
  { id: 'LE-31', from: 'LN-19', to: 'LN-22', edgeType: 'Approval', label: 'Disposal Gate' },
  { id: 'LE-32', from: 'LN-10', to: 'LN-13', edgeType: 'Transformation', label: 'PDPA Masking' },
];

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = Array.from({ length: 105 }, (_, i) => {
  const num = String(105 - i).padStart(4, '0');
  const actions: AuditEvent['action'][] = [
    'API Request',
    'Approval',
    'Data Access Request',
    'Quality Rule Execution',
    'Metadata Update',
    'View Data Asset',
    'Download Request',
    'Dashboard Publication',
    'Data Exchange',
    'Data Lifecycle Change',
  ];
  const roles: AuditEvent['role'][] = [
    'steward',
    'dpo',
    'owner',
    'security_officer',
    'api_admin',
    'analyst',
    'dgo',
  ];
  const asset = INITIAL_DATA_ASSETS[i % INITIAL_DATA_ASSETS.length];
  const action = actions[i % actions.length];
  const result: AuditEvent['result'] =
    i % 17 === 0 ? 'BLOCKED' : i % 5 === 0 ? 'MASKED' : 'SUCCESS';
  return {
    id: `DEMO-AUD-${num}`,
    timestamp: `2026-11-${String(28 - Math.floor(i / 6)).padStart(2, '0')}T${String(17 - (i % 9)).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}:00Z`,
    user: `Demo User ${(i % 8) + 1}`,
    role: roles[i % roles.length],
    organization: i % 3 === 0 ? EXTERNAL_ORGANIZATIONS[i % 5].name : 'AMLO Prototype Unit (Sim)',
    action,
    module: action.includes('API') ? 'API Management' : action.includes('Quality') ? 'Data Quality' : 'Governance Workflow',
    objectId: asset.id,
    objectType: 'DataAsset',
    assetName: asset.englishName,
    previousValue: 'State_Prev',
    newValue: result === 'BLOCKED' ? 'Blocked_By_Policy' : 'State_Updated',
    reason: `Simulated governance audit record #${num} for traceability demonstration.`,
    ipAddress: `10.240.${(i % 12) + 1}.${(i * 3) % 250 + 1}`,
    sessionId: `SESS-DEMO-${1000 + (i % 40)}`,
    requestId: `DEMO-REQ-${String((i % 15) + 1).padStart(3, '0')}`,
    approvalId: `APR-${String((i % 15) + 1).padStart(3, '0')}`,
    result,
    severity: result === 'BLOCKED' ? 'High' : i % 4 === 0 ? 'Medium' : 'Info',
  };
});

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'NOTIF-01', type: 'Approval Request', title: 'คำขออนุมัติแลกเปลี่ยนข้อมูลใหม่ (DEMO-REQ-001)', message: 'Government Agency Alpha ยื่นคำขอใช้ข้อมูล FIU_SAMPLE_TRANSACTION ผ่าน API', timestamp: '10 นาทีที่แล้ว', read: false, targetRoute: '/governance/approvals', severity: 'Warning' },
  { id: 'NOTIF-02', type: 'Data Quality Alert', title: 'คะแนนคุณภาพข้อมูล VASP ต่ำกว่าเกณฑ์ 85%', message: 'พบรายการไม่ผ่านเกณฑ์ Completeness ใน DEMO-ASSET-005', timestamp: '35 นาทีที่แล้ว', read: false, targetRoute: '/quality/issues', severity: 'Critical' },
  { id: 'NOTIF-03', type: 'Privacy Alert', title: 'รอการทบทวน DPIA โดย DPO', message: 'ชุดข้อมูล DEMO-ASSET-025 (EDD Mock) มีข้อมูลอ่อนไหวรอผล DPIA Review', timestamp: '1 ชั่วโมงที่แล้ว', read: false, targetRoute: '/security/privacy', severity: 'Warning' },
  { id: 'NOTIF-04', type: 'API Alert', title: 'ปริมาณการเรียกใช้ API ใกล้ถึง Threshold', message: 'DEMO-API-001 มีการเรียกใช้ 4,850 ครั้งในวันนี้', timestamp: '2 ชั่วโมงที่แล้ว', read: false, targetRoute: '/services/apis', severity: 'Warning' },
  { id: 'NOTIF-05', type: 'Data Sharing Agreement Expiry', title: 'ข้อตกลง MOU ใกล้หมดอายุ (30 วัน)', message: 'Public Organization Epsilon (DEMO-ORG-005) ครบกำหนดทบทวน 2026-12-28', timestamp: '3 ชั่วโมงที่แล้ว', read: true, targetRoute: '/exchange/orgs', severity: 'Info' },
  { id: 'NOTIF-06', type: 'Data Retention Alert', title: 'ครบกำหนดทบทวนอายุการจัดเก็บข้อมูล', message: 'DEMO-ASSET-009 อยู่ในสถานะ Retention Review', timestamp: '4 ชั่วโมงที่แล้ว', read: true, targetRoute: '/lifecycle/retention', severity: 'Info' },
  { id: 'NOTIF-07', type: 'Approval Completed', title: 'อนุมัติคำขอ DEMO-REQ-010 เรียบร้อย', message: 'ผ่านการอนุมัติครบทุกขั้นตอนและบันทึกลง Audit Trail แล้ว', timestamp: '5 ชั่วโมงที่แล้ว', read: true, targetRoute: '/monitoring/audit', severity: 'Info' },
  { id: 'NOTIF-08', type: 'Security Alert', title: 'บล็อกคำขอดาวน์โหลด RESTRICTED Dataset', message: 'ระบบระงับการดาวน์โหลดที่ยังไม่ผ่าน Privacy & Owner Approval', timestamp: 'เมื่อวานนี้', read: true, targetRoute: '/services/downloads', severity: 'Critical' },
  { id: 'NOTIF-09', type: 'Returned for Revision', title: 'ส่งกลับคำขอ DEMO-REQ-013 เพื่อปรับปรุง', message: 'โปรดระบุฐานกฎหมายและขอบเขตฟิลด์ให้ชัดเจนขึ้น', timestamp: 'เมื่อวานนี้', read: true, targetRoute: '/governance/approvals', severity: 'Info' },
  { id: 'NOTIF-10', type: 'Data Asset Expiry', title: 'ชุดข้อมูลทดสอบครบอายุความจำลอง', message: 'DEMO-ASSET-023 พร้อมเข้าสู่กระบวนการ Disposal Certificate Simulation', timestamp: '2 วันที่แล้ว', read: true, targetRoute: '/lifecycle/retention', severity: 'Warning' },
  { id: 'NOTIF-11', type: 'Approval Request', title: 'คำขอเผยแพร่ Dashboard ใหม่ (DEMO-DASH-010)', message: 'Data Analyst Alpha ส่ง Dashboard เข้าสู่ Governance Checklist', timestamp: '2 วันที่แล้ว', read: true, targetRoute: '/analytics/studio', severity: 'Info' },
  { id: 'NOTIF-12', type: 'Data Quality Alert', title: 'ตรวจสอบซ้ำกฎ DEMO-QR-005 สำเร็จ', message: 'อัปเดตผล Validation รอบล่าสุดแล้ว', timestamp: '3 วันที่แล้ว', read: true, targetRoute: '/quality/rules', severity: 'Info' },
  { id: 'NOTIF-13', type: 'Privacy Alert', title: 'อัปเดต PDPA Masking Policy v2.2', message: 'บังคับใช้ Tokenized Preview สำหรับบทบาท Analyst', timestamp: '4 วันที่แล้ว', read: true, targetRoute: '/security/privacy', severity: 'Info' },
  { id: 'NOTIF-14', type: 'API Alert', title: 'เผยแพร่ API v1.2 ใน Sandbox เรียบร้อย', message: 'DEMO-API-001 พร้อมให้ทดสอบผ่าน API Console', timestamp: '5 วันที่แล้ว', read: true, targetRoute: '/services/apis', severity: 'Info' },
  { id: 'NOTIF-15', type: 'Rejected', title: 'ปฏิเสธคำขอเข้าถึงข้อมูลไม่ตรงวัตถุประสงค์', message: 'บันทึกเหตุการณ์ลงใน Immutable Audit Log เรียบร้อย', timestamp: '6 วันที่แล้ว', read: true, targetRoute: '/monitoring/audit', severity: 'Warning' },
];

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'SCEN-01',
    titleTh: 'Scenario 1: การขึ้นทะเบียนชุดข้อมูลใหม่ (Data Asset Registration)',
    titleEn: 'New Dataset Registration & Catalog Publishing',
    summary: 'สาธิตการสร้างชุดข้อมูลใหม่ กำหนด Metadata เจ้าของข้อมูล ชั้นความลับ และเผยแพร่สู่ Data Catalog',
    steps: [
      { stepTitle: '1. เปิดหน้า Data Asset Registry เพื่อลงทะเบียนชุดข้อมูลใหม่', route: '/data/registry', instruction: 'กรอกชื่อชุดข้อมูล กำหนด Data Owner, Steward และ Classification แล้วบันทึก' },
      { stepTitle: '2. ตรวจสอบใน Data Catalog', route: '/data/catalog', instruction: 'ค้นหาชุดข้อมูลที่เพิ่งสร้างและคลิกเปิดหน้า 15-Tab Asset Detail' },
      { stepTitle: '3. ตรวจสอบ Audit Log', route: '/monitoring/audit', instruction: 'ยืนยันว่าระบบบันทึกเหตุการณ์ Metadata Update / Registration ลงใน Audit Log' },
    ],
  },
  {
    id: 'SCEN-02',
    titleTh: 'Scenario 2: การตรวจสอบและแก้ไขปัญหาคุณภาพข้อมูล (Data Quality)',
    titleEn: 'Quality Rule Execution & Issue Remediation',
    summary: 'สาธิตการรันกฎตรวจสอบคุณภาพ 7 มิติ ตรวจพบปัญหา และดำเนินการแก้ไขจนสำเร็จ',
    steps: [
      { stepTitle: '1. ดูภาพรวมคุณภาพ 7 มิติ', route: '/quality/dashboard', instruction: 'ตรวจสอบคะแนนคุณภาพรวมและแนวโน้มรายเดือน' },
      { stepTitle: '2. รัน Validation บนกฎคุณภาพ', route: '/quality/rules', instruction: 'กดปุ่ม Run Validation เพื่อจำลองการตรวจสอบกฎคุณภาพข้อมูล' },
      { stepTitle: '3. จัดการและปิดประเด็นปัญหา', route: '/quality/issues', instruction: 'เลือก Issue ที่ค้างอยู่และกด Mark Resolved พร้อมระบุหมายเหตุการแก้ไข' },
    ],
  },
  {
    id: 'SCEN-03',
    titleTh: 'Scenario 3: การอนุมัติแลกเปลี่ยนข้อมูลข้ามหน่วยงาน (Data Sharing & Approval)',
    titleEn: 'Inter-Agency Sharing, Privacy Review & Approval',
    summary: 'สาธิตการตรวจสอบองค์กรภายนอก ข้อตกลง MOU การอนุมัติตามบทบาท (RBAC) และการตรวจสอบ PDPA',
    steps: [
      { stepTitle: '1. ตรวจสอบทะเบียนหน่วยงานภายนอกและ MOU', route: '/exchange/orgs', instruction: 'ดูความเสี่ยงและสถานะ mTLS ขององค์กรพันธมิตรจำลอง' },
      { stepTitle: '2. ประเมิน Privacy / PDPA (For DPO Review)', route: '/security/privacy', instruction: 'ตรวจสอบ DPIA Risk Score และสิทธิ์การ Unmask ข้อมูล' },
      { stepTitle: '3. พิจารณาอนุมัติคำขอใน Approval Queue', route: '/governance/approvals', instruction: 'สลับบทบาทใน Header ให้ตรงกับขั้นตอนปัจจุบันแล้วกด Approve เพื่อสร้าง Audit Trail' },
    ],
  },
  {
    id: 'SCEN-04',
    titleTh: 'Scenario 4: ธรรมาภิบาลและทดสอบ API ความปลอดภัยสูง (API Governance)',
    titleEn: 'API Catalog, Security Policy & Mock Console',
    summary: 'สาธิตทะเบียน API การกำหนดนโยบายความปลอดภัย mTLS/OAuth2 และจำลองการยิง Request ใน API Console',
    steps: [
      { stepTitle: '1. สำรวจ API Catalog และทดสอบใน API Console', route: '/services/apis', instruction: 'เลือก Endpoint แล้วกด Send Simulated Request เพื่อดู Mock JSON Response และ Latency' },
      { stepTitle: '2. ตรวจสอบนโยบายความปลอดภัย API', route: '/services/security', instruction: 'ดูโครงสร้าง Zero Trust, Rate Limit และ Field-Level Access Policy' },
      { stepTitle: '3. ตรวจสอบ Download Governance', route: '/services/downloads', instruction: 'สังเกตการระงับการดาวน์โหลดข้อมูล RESTRICTED จนกว่าจะได้รับอนุมัติ' },
    ],
  },
  {
    id: 'SCEN-05',
    titleTh: 'Scenario 5: สายธารข้อมูล Node Graph และวิเคราะห์ผลกระทบ (Lineage & Impact)',
    titleEn: 'Interactive Data Lineage & Downstream Impact Analysis',
    summary: 'สาธิตแผนภาพ Node Graph จากต้นทางสู่ API และ Dashboard พร้อมวิเคราะห์ผลกระทบ (Impact Analysis)',
    steps: [
      { stepTitle: '1. เปิด Interactive Data Lineage Node Graph', route: '/lineage', instruction: 'คลิกที่ Node เช่น FIU_SAMPLE_TRANSACTION (LN-13) แล้วกด "Run Impact Analysis"' },
      { stepTitle: '2. ตรวจสอบวงจรชีวิตข้อมูล 14 ระยะ', route: '/lifecycle/overview', instruction: 'ดูการบังคับใช้ Gate Validation ก่อนอนุญาตให้เข้าสู่ระยะ Sharing' },
      { stepTitle: '3. ทดสอบ Dashboard Studio Governance Gate', route: '/analytics/studio', instruction: 'ทดลองสร้างกราฟและตรวจ Checklist ก่อน Publish Dashboard' },
    ],
  },
];
