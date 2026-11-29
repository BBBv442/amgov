import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  DATA_DICTIONARY_FIELDS,
  DATA_DOMAINS,
  INITIAL_DATA_ASSETS,
  INITIAL_QUALITY_ISSUES,
  INITIAL_QUALITY_RULES,
} from '../data/mockDatabase';
import {
  DATA_SHARING_RECORDS,
  EXTERNAL_ORGANIZATIONS,
  INITIAL_ACCESS_REQUESTS,
  INITIAL_APIS,
  INITIAL_APPROVAL_REQUESTS,
  INITIAL_AUDIT_EVENTS,
  INITIAL_DASHBOARDS,
  INITIAL_DOWNLOAD_REQUESTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POLICIES,
  PRIVACY_ASSESSMENTS,
  SECURITY_POLICY_RULES,
} from '../data/mockDatabasePart2';
import type {
  AccessRequestRecord,
  ApiEndpointRecord,
  AppLanguage,
  ApprovalRequest,
  AuditEvent,
  DashboardCatalogItem,
  DataAsset,
  DataDictionaryField,
  DataSharingRecord,
  DownloadRequestItem,
  GovernancePolicy,
  LifecycleStage14,
  NotificationItem,
  PlatformHubId,
  PrivacyAssessmentRecord,
  QualityIssue,
  QualityRule,
  RoleId,
  SecurityPolicyRule,
  SourceHealthStatus,
} from '../types/amgoal';
import {
  applyApprovalAction,
  checkPlatformEligibility,
  getRoleDefinition,
  validateExternalSharingGate,
} from '../utils/amgoalEngine';

const STORAGE_KEY = 'amgoal_simple_v3';

const INITIAL_SOURCE_HEALTH: SourceHealthStatus[] = [
  {
    id: 'SRC-01',
    sourceName: 'Gateway สถาบันการเงิน & VASP (STR/CTR)',
    agency: 'สถาบันการเงินภาคเอกชน (Sim)',
    endpoint: 'https://fiu-gw.demo.local/v1/health',
    status: 'Connected',
    latencyMs: 38,
    lastCheckedAt: '2026-11-29 14:40:00',
    uptimePercent: 99.94,
  },
  {
    id: 'SRC-02',
    sourceName: 'Linkage Center ทะเบียนราษฎร (DOPA)',
    agency: 'กรมการปกครอง (DOPA Sim)',
    endpoint: 'https://linkage.demo.local/api/ping',
    status: 'Connected',
    latencyMs: 52,
    lastCheckedAt: '2026-11-29 14:40:00',
    uptimePercent: 99.82,
  },
  {
    id: 'SRC-03',
    sourceName: 'คลังข้อมูลนิติบุคคล & UBO (DBD)',
    agency: 'กรมพัฒนาธุรกิจการค้า (DBD Sim)',
    endpoint: 'https://dbd-ubo.demo.local/v2/status',
    status: 'Connected',
    latencyMs: 64,
    lastCheckedAt: '2026-11-29 14:40:00',
    uptimePercent: 99.51,
  },
  {
    id: 'SRC-04',
    sourceName: 'ระบบข้อมูลศุลกากร & การค้าระหว่างประเทศ',
    agency: 'กรมศุลกากร (Customs Sim)',
    endpoint: 'https://customs-trade.demo.local/health',
    status: 'Paused',
    latencyMs: 145,
    lastCheckedAt: '2026-11-29 14:35:00',
    uptimePercent: 97.9,
  },
];

interface AmgoalPersistedState {
  language: AppLanguage;
  role: RoleId;
  assets: DataAsset[];
  dictionary: DataDictionaryField[];
  qualityRules: QualityRule[];
  qualityIssues: QualityIssue[];
  approvals: ApprovalRequest[];
  accessRequests: AccessRequestRecord[];
  sharingRecords: DataSharingRecord[];
  apis: ApiEndpointRecord[];
  dashboards: DashboardCatalogItem[];
  downloadRequests: DownloadRequestItem[];
  policies: GovernancePolicy[];
  privacyAssessments: PrivacyAssessmentRecord[];
  securityRules: SecurityPolicyRule[];
  auditEvents: AuditEvent[];
  notifications: NotificationItem[];
  favorites: string[];
  recentlyViewed: string[];
  buddhistCalendar: boolean;
  sourceHealth: SourceHealthStatus[];
  heartbeatIntervalMin: 5 | 10 | 15;
}

function getInitialPersistedState(): AmgoalPersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AmgoalPersistedState>;
      if (Array.isArray(parsed.assets) && Array.isArray(parsed.auditEvents) && parsed.role) {
        return {
          language: parsed.language ?? 'th',
          role: parsed.role,
          assets: parsed.assets,
          dictionary: parsed.dictionary ?? DATA_DICTIONARY_FIELDS,
          qualityRules: parsed.qualityRules ?? INITIAL_QUALITY_RULES,
          qualityIssues: parsed.qualityIssues ?? INITIAL_QUALITY_ISSUES,
          approvals: parsed.approvals ?? INITIAL_APPROVAL_REQUESTS,
          accessRequests: parsed.accessRequests ?? INITIAL_ACCESS_REQUESTS,
          sharingRecords: parsed.sharingRecords ?? DATA_SHARING_RECORDS,
          apis: parsed.apis ?? INITIAL_APIS,
          dashboards: parsed.dashboards ?? INITIAL_DASHBOARDS,
          downloadRequests: parsed.downloadRequests ?? INITIAL_DOWNLOAD_REQUESTS,
          policies: parsed.policies ?? INITIAL_POLICIES,
          privacyAssessments: parsed.privacyAssessments ?? PRIVACY_ASSESSMENTS,
          securityRules: parsed.securityRules ?? SECURITY_POLICY_RULES,
          auditEvents: parsed.auditEvents,
          notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
          favorites: parsed.favorites ?? ['DEMO-ASSET-001', 'DEMO-ASSET-002'],
          recentlyViewed: parsed.recentlyViewed ?? ['DEMO-ASSET-001'],
          buddhistCalendar: parsed.buddhistCalendar ?? false,
          sourceHealth: parsed.sourceHealth ?? INITIAL_SOURCE_HEALTH,
          heartbeatIntervalMin: parsed.heartbeatIntervalMin ?? 5,
        };
      }
    }
  } catch {
    // fallback to clean seed
  }
  return {
    language: 'th',
    role: 'steward',
    assets: INITIAL_DATA_ASSETS,
    dictionary: DATA_DICTIONARY_FIELDS,
    qualityRules: INITIAL_QUALITY_RULES,
    qualityIssues: INITIAL_QUALITY_ISSUES,
    approvals: INITIAL_APPROVAL_REQUESTS,
    accessRequests: INITIAL_ACCESS_REQUESTS,
    sharingRecords: DATA_SHARING_RECORDS,
    apis: INITIAL_APIS,
    dashboards: INITIAL_DASHBOARDS,
    downloadRequests: INITIAL_DOWNLOAD_REQUESTS,
    policies: INITIAL_POLICIES,
    privacyAssessments: PRIVACY_ASSESSMENTS,
    securityRules: SECURITY_POLICY_RULES,
    auditEvents: INITIAL_AUDIT_EVENTS,
    notifications: INITIAL_NOTIFICATIONS,
    favorites: ['DEMO-ASSET-001', 'DEMO-ASSET-002'],
    recentlyViewed: ['DEMO-ASSET-001'],
    buddhistCalendar: false,
    sourceHealth: INITIAL_SOURCE_HEALTH,
    heartbeatIntervalMin: 5,
  };
}

interface AmgoalContextValue {
  state: AmgoalPersistedState;
  banner: { kind: 'success' | 'error'; text: string } | null;
  clearBanner: () => void;
  setLanguage: (lang: AppLanguage) => void;
  setRole: (role: RoleId) => void;
  setBuddhistCalendar: (enabled: boolean) => void;
  toggleFavorite: (assetId: string) => void;
  markAssetViewed: (assetId: string) => void;
  registerNewAsset: (input: {
    thaiName: string;
    englishName: string;
    domainId: string;
    owner: string;
    steward: string;
    classification: DataAsset['classification'];
    purposeOfUse: string;
    containsPersonalData: boolean;
  }) => { ok: boolean; assetId?: string; message: string };
  updateAssetMetadata: (assetId: string, patch: Partial<DataAsset>) => void;
  transitionAssetLifecycle: (assetId: string, nextStage: LifecycleStage14) => { ok: boolean; message: string };
  runQualityRule: (ruleId: string) => void;
  createQualityRule: (rule: Omit<QualityRule, 'id' | 'lastExecution' | 'actualResult' | 'passed' | 'issueCount'>) => void;
  resolveQualityIssue: (issueId: string, note: string) => void;
  handleApprovalDecision: (requestId: string, action: 'approve' | 'reject' | 'return', comment: string) => void;
  submitAccessRequest: (req: Omit<AccessRequestRecord, 'id' | 'status' | 'submittedAt'>) => void;
  simulateApiCall: (apiId: string, customPayload: string) => { statusCode: number; latencyMs: number; responseJson: Record<string, unknown>; auditId: string };
  requestDownload: (req: Omit<DownloadRequestItem, 'id' | 'status' | 'expiryAt' | 'downloadCount'>) => void;
  recordSimulatedDownload: (downloadId: string) => void;
  publishDashboard: (dash: Omit<DashboardCatalogItem, 'id' | 'publishedDate' | 'usageViews'>) => void;
  createPolicy: (pol: Omit<GovernancePolicy, 'id' | 'effectiveDate' | 'reviewDate'>) => void;
  advancePolicyStatus: (policyId: string, nextStatus: GovernancePolicy['status']) => void;
  simulateDisposalCertificate: (assetId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addSecurityRule: (rule: Omit<SecurityPolicyRule, 'id'>) => void;
  toggleAssetPlatform: (assetId: string, hubId: PlatformHubId) => void;
  runSourceHeartbeatNow: () => void;
  setHeartbeatInterval: (min: 5 | 10 | 15) => void;
  toggleSourceStatus: (sourceId: string, status: SourceHealthStatus['status']) => void;
  markDatasetReviewed: (assetId: string) => void;
  logSandboxEyeToggle: (fieldLabel: string, opened: boolean, allowed: boolean) => void;
  resetDemoData: () => void;
}

const AmgoalContext = createContext<AmgoalContextValue | null>(null);

export function AmgoalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AmgoalPersistedState>(() => getInitialPersistedState());
  const [banner, setBanner] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage failure
    }
  }, [state]);

  const roleDef = getRoleDefinition(state.role);
  const actorName = `${roleDef.nameEn} (Demo User)`;

  const makeAudit = (
    action: AuditEvent['action'],
    module: string,
    objectId: string,
    objectType: string,
    assetName: string,
    previousValue: string,
    newValue: string,
    reason: string,
    result: AuditEvent['result'] = 'SUCCESS',
    severity: AuditEvent['severity'] = 'Info'
  ): AuditEvent => ({
    id: `DEMO-AUD-${Date.now().toString().slice(-6)}`,
    timestamp: new Date().toISOString(),
    user: actorName,
    role: state.role,
    organization: 'AMGOAL Prototype Environment',
    action,
    module,
    objectId,
    objectType,
    assetName,
    previousValue,
    newValue,
    reason,
    ipAddress: '10.240.18.42',
    sessionId: 'SESS-DEMO-9041',
    requestId: `DEMO-REQ-${objectId.slice(-3)}`,
    approvalId: 'APR-SIM',
    result,
    severity,
  });

  const setRole = (role: RoleId) => {
    setState((prev) => ({
      ...prev,
      role,
      auditEvents: [
        makeAudit('Login Simulation', 'Role Switcher', role, 'UserRole', role, prev.role, role, 'Switched simulated user role'),
        ...prev.auditEvents,
      ],
    }));
    const target = getRoleDefinition(role);
    setBanner({ kind: 'success', text: `เปลี่ยนบทบาทผู้ใช้งานเป็น: ${target.nameTh}` });
  };

  const registerNewAsset: AmgoalContextValue['registerNewAsset'] = (input) => {
    if (!roleDef.permissions.editMetadata && state.role !== 'dgo') {
      const msg = `บทบาท "${roleDef.nameEn}" ไม่มีสิทธิ์ลงทะเบียนชุดข้อมูลใหม่ (Least Privilege)`;
      setBanner({ kind: 'error', text: msg });
      return { ok: false, message: msg };
    }
    const domain = DATA_DOMAINS.find((d) => d.id === input.domainId) ?? DATA_DOMAINS[0];
    const num = String(state.assets.length + 1).padStart(3, '0');
    const newId = `DEMO-ASSET-${num}`;
    const newAsset: DataAsset = {
      id: newId,
      thaiName: input.thaiName,
      englishName: input.englishName,
      description: `DEMO DATA — NOT REAL AMLO DATA. Newly registered synthetic asset: ${input.englishName}`,
      technicalDescription: `Registered in AMGOAL Mock Catalog (Table: DEMO_DATASET_${num})`,
      domainId: domain.id,
      domainName: domain.nameEn,
      owner: input.owner,
      steward: input.steward,
      custodian: 'Data Custodian Team (Simulated)',
      sourceSystem: 'DEMO-MANUAL-REG',
      relatedSystems: ['AMGOAL Catalog'],
      classification: input.classification,
      qualityScore: 94.5,
      metadataCompleteness: 95,
      lifecycleStage: 'cataloging',
      approvalStatus: 'Pending',
      lastUpdated: new Date().toISOString().slice(0, 10),
      usageCount: 1,
      containsPersonalData: input.containsPersonalData,
      containsSensitiveData: input.classification === 'RESTRICTED',
      retentionPeriodYears: input.classification === 'PUBLIC' ? 5 : 10,
      retentionStatus: 'Active',
      purposeOfUse: input.purposeOfUse,
      sharingPolicy: 'Requires Governance Workflow Approval',
      privacyAssessmentStatus: input.containsPersonalData ? 'Pending Review' : 'Not Required',
      tags: ['DEMO', 'NEW', input.classification],
      glossaryTerms: ['Data Stewardship'],
      technicalMetadata: {
        database: 'AMGOAL_DEMO_DW',
        schema: 'FIU_GOVERNANCE',
        table: `DEMO_DATASET_${num}`,
        pipeline: `PIPE-AMGOAL-${num}`,
        refreshFrequency: 'Daily Batch',
        recordCount: 5000,
        dataSizeMb: 24,
        location: 'Mock Sovereign Vault Region-TH',
      },
      qualityBreakdown: {
        accuracy: 95,
        completeness: 94,
        consistency: 95,
        validity: 95,
        uniqueness: 96,
        timeliness: 93,
        integrity: 94,
      },
    };
    const newApproval: ApprovalRequest = {
      id: `DEMO-REQ-${String(state.approvals.length + 1).padStart(3, '0')}`,
      requestType: 'New Data Asset Registration',
      requester: actorName,
      organization: 'Internal AMLO Unit (Sim)',
      assetId: newId,
      assetName: input.thaiName,
      purpose: input.purposeOfUse,
      legalReference: 'Pending Legal/DPO Review',
      classification: input.classification,
      isExternal: false,
      riskLevel: input.classification === 'RESTRICTED' ? 'High' : 'Low',
      submittedDate: new Date().toISOString().slice(0, 10),
      currentStep: 'steward_review',
      status: 'Pending',
      slaHours: 48,
      approverRole: 'steward',
      timeline: [
        {
          step: 'submitted',
          actor: actorName,
          role: state.role,
          timestamp: new Date().toISOString(),
          comment: 'Registered new synthetic data asset and submitted for Steward review.',
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      assets: [newAsset, ...prev.assets],
      approvals: [newApproval, ...prev.approvals],
      auditEvents: [
        makeAudit('Metadata Update', 'Data Asset Registry', newId, 'DataAsset', input.englishName, 'None', 'Registered (Pending Approval)', 'New data asset registered in prototype'),
        ...prev.auditEvents,
      ],
    }));
    const msg = `ขึ้นทะเบียนชุดข้อมูล ${newId} และส่งเข้าคิวอนุมัติ ${newApproval.id} สำเร็จ`;
    setBanner({ kind: 'success', text: msg });
    return { ok: true, assetId: newId, message: msg };
  };

  const updateAssetMetadata = (assetId: string, patch: Partial<DataAsset>) => {
    if (!roleDef.permissions.editMetadata) {
      setBanner({ kind: 'error', text: `บทบาท "${roleDef.nameEn}" ไม่มีสิทธิ์แก้ไข Metadata` });
      return;
    }
    setState((prev) => {
      const target = prev.assets.find((a) => a.id === assetId);
      if (!target) return prev;
      return {
        ...prev,
        assets: prev.assets.map((a) => (a.id === assetId ? { ...a, ...patch, lastUpdated: new Date().toISOString().slice(0, 10) } : a)),
        auditEvents: [
          makeAudit('Metadata Update', 'Metadata Management', assetId, 'DataAsset', target.englishName, target.classification, patch.classification ?? target.classification, 'Updated metadata fields in prototype'),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({ kind: 'success', text: `อัปเดต Metadata ของ ${assetId} และบันทึก Audit Log เรียบร้อย` });
  };

  const transitionAssetLifecycle: AmgoalContextValue['transitionAssetLifecycle'] = (assetId, nextStage) => {
    const target = state.assets.find((a) => a.id === assetId);
    if (!target) return { ok: false, message: 'ไม่พบชุดข้อมูล' };
    if (nextStage === 'sharing') {
      const gate = validateExternalSharingGate(target);
      if (!gate.allowed) {
        const msg = `ไม่สามารถย้าย ${assetId} ไปยังระยะ Sharing ได้: ${gate.blockers.join(' / ')}`;
        setBanner({ kind: 'error', text: msg });
        return { ok: false, message: msg };
      }
    }
    setState((prev) => ({
      ...prev,
      assets: prev.assets.map((a) => (a.id === assetId ? { ...a, lifecycleStage: nextStage } : a)),
      auditEvents: [
        makeAudit('Data Lifecycle Change', 'Data Lifecycle', assetId, 'DataAsset', target.englishName, target.lifecycleStage, nextStage, `Transitioned lifecycle stage to ${nextStage}`),
        ...prev.auditEvents,
      ],
    }));
    const msg = `ย้ายวงจรชีวิตของ ${assetId} ไปยังระยะ "${nextStage}" สำเร็จ`;
    setBanner({ kind: 'success', text: msg });
    return { ok: true, message: msg };
  };

  const runQualityRule = (ruleId: string) => {
    setState((prev) => {
      const rule = prev.qualityRules.find((r) => r.id === ruleId);
      if (!rule) return prev;
      const improved = Math.min(99.6, Number((rule.actualResult + 3.2).toFixed(1)));
      const passed = improved >= rule.threshold;
      return {
        ...prev,
        qualityRules: prev.qualityRules.map((r) =>
          r.id === ruleId
            ? { ...r, actualResult: improved, passed, issueCount: passed ? 0 : Math.max(1, Math.floor(r.issueCount / 2)), lastExecution: new Date().toISOString().slice(0, 16).replace('T', ' ') }
            : r
        ),
        auditEvents: [
          makeAudit('Quality Rule Execution', 'Data Quality', ruleId, 'QualityRule', rule.assetId, `${rule.actualResult}%`, `${improved}%`, 'Executed simulated quality validation rule'),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({ kind: 'success', text: `รันการตรวจสอบกฎ ${ruleId} สำเร็จและอัปเดตผลลัพธ์แล้ว` });
  };

  const createQualityRule: AmgoalContextValue['createQualityRule'] = (ruleInput) => {
    const id = `DEMO-QR-${String(state.qualityRules.length + 1).padStart(3, '0')}`;
    const newRule: QualityRule = {
      ...ruleInput,
      id,
      actualResult: 97.2,
      passed: 97.2 >= ruleInput.threshold,
      lastExecution: new Date().toISOString().slice(0, 16).replace('T', ' '),
      issueCount: 0,
    };
    setState((prev) => ({
      ...prev,
      qualityRules: [newRule, ...prev.qualityRules],
      auditEvents: [
        makeAudit('Quality Rule Execution', 'Quality Rules', id, 'QualityRule', ruleInput.assetId, 'None', 'Created Rule', 'Created new data quality validation rule'),
        ...prev.auditEvents,
      ],
    }));
    setBanner({ kind: 'success', text: `สร้างกฎคุณภาพข้อมูล ${id} สำเร็จ` });
  };

  const resolveQualityIssue = (issueId: string, note: string) => {
    setState((prev) => {
      const target = prev.qualityIssues.find((i) => i.id === issueId);
      if (!target) return prev;
      return {
        ...prev,
        qualityIssues: prev.qualityIssues.map((i) =>
          i.id === issueId
            ? { ...i, status: 'Resolved', resolutionNote: note.trim() || 'Resolved in Quality Issue Manager' }
            : i
        ),
        auditEvents: [
          makeAudit('Quality Rule Execution', 'Quality Issues', issueId, 'QualityIssue', target.assetId, target.status, 'Resolved', note.trim() || 'Marked quality issue resolved'),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({ kind: 'success', text: `ปิดประเด็นคุณภาพข้อมูล ${issueId} เรียบร้อยแล้ว` });
  };

  const handleApprovalDecision = (
    requestId: string,
    action: 'approve' | 'reject' | 'return',
    comment: string
  ) => {
    const res = applyApprovalAction(
      state.approvals,
      state.auditEvents,
      requestId,
      action,
      actorName,
      state.role,
      comment,
      new Date().toISOString()
    );
    if (!res.ok) {
      setBanner({ kind: 'error', text: res.error ?? 'ไม่สามารถดำเนินการได้' });
      return;
    }
    setState((prev) => ({
      ...prev,
      approvals: res.requests,
      auditEvents: res.auditLogs,
    }));
    setBanner({ kind: 'success', text: `บันทึกผลการพิจารณาคำขอ ${requestId} และอัปเดต Audit Trail แล้ว` });
  };

  const submitAccessRequest: AmgoalContextValue['submitAccessRequest'] = (req) => {
    const id = `DEMO-DAR-${String(state.accessRequests.length + 1).padStart(3, '0')}`;
    const newReq: AccessRequestRecord = {
      ...req,
      id,
      status: 'Pending',
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    const newApproval: ApprovalRequest = {
      id: `DEMO-REQ-${String(state.approvals.length + 1).padStart(3, '0')}`,
      requestType: req.accessMethod === 'API' ? 'API Access Request' : req.accessMethod === 'Download' ? 'Download Request' : 'Data Sharing Request',
      requester: req.requester,
      organization: req.organization,
      assetId: req.assetId,
      assetName: state.assets.find((a) => a.id === req.assetId)?.thaiName ?? req.assetId,
      purpose: req.purposeOfUse,
      legalReference: req.legalBasisRef,
      classification: state.assets.find((a) => a.id === req.assetId)?.classification ?? 'CONFIDENTIAL',
      isExternal: true,
      riskLevel: req.riskAssessment,
      submittedDate: new Date().toISOString().slice(0, 10),
      currentStep: 'steward_review',
      status: 'Pending',
      slaHours: 48,
      approverRole: 'steward',
      timeline: [{ step: 'submitted', actor: req.requester, role: state.role, timestamp: new Date().toISOString(), comment: req.purposeOfUse }],
    };
    setState((prev) => ({
      ...prev,
      accessRequests: [newReq, ...prev.accessRequests],
      approvals: [newApproval, ...prev.approvals],
      auditEvents: [
        makeAudit('Data Access Request', 'Access Request', id, 'AccessRequest', req.assetId, 'None', 'Pending', req.purposeOfUse),
        ...prev.auditEvents,
      ],
    }));
    setBanner({ kind: 'success', text: `ยื่นคำขอเข้าถึงข้อมูล ${id} และส่งเข้า Approval Queue (${newApproval.id}) แล้ว` });
  };

  const simulateApiCall: AmgoalContextValue['simulateApiCall'] = (apiId, customPayload) => {
    const api = state.apis.find((a) => a.id === apiId) ?? state.apis[0];
    const latencyMs = api.avgLatencyMs + Math.floor(Math.random() * 14);
    const auditEvent = makeAudit(
      'API Request',
      'API Console',
      api.id,
      'ApiEndpoint',
      api.endpoint,
      'Idle',
      `HTTP 200 (${latencyMs}ms)`,
      `Simulated ${api.method} request with payload ${customPayload.slice(0, 60)}`,
      api.classification === 'RESTRICTED' ? 'MASKED' : 'SUCCESS'
    );
    setState((prev) => ({
      ...prev,
      apis: prev.apis.map((a) => (a.id === api.id ? { ...a, callsToday: a.callsToday + 1, lastUsed: 'Just now' } : a)),
      auditEvents: [auditEvent, ...prev.auditEvents],
    }));
    return {
      statusCode: 200,
      latencyMs,
      auditId: auditEvent.id,
      responseJson: {
        ...api.sampleResponse,
        requestId: auditEvent.requestId,
        auditEventId: auditEvent.id,
        simulatedLatencyMs: latencyMs,
        evaluatedRole: state.role,
        timestamp: auditEvent.timestamp,
      },
    };
  };

  const requestDownload: AmgoalContextValue['requestDownload'] = (req) => {
    const id = `DEMO-DL-${String(state.downloadRequests.length + 1).padStart(3, '0')}`;
    const isRestricted = req.classification === 'RESTRICTED';
    const status: DownloadRequestItem['status'] = isRestricted
      ? 'Blocked (Approval Required)'
      : 'Pending Approval';
    const item: DownloadRequestItem = {
      ...req,
      id,
      status,
      expiryAt: '2026-12-07 18:00',
      downloadCount: 0,
    };
    setState((prev) => ({
      ...prev,
      downloadRequests: [item, ...prev.downloadRequests],
      auditEvents: [
        makeAudit('Download Request', 'Download Governance', id, 'DownloadRequest', req.datasetId, 'None', status, req.purpose, isRestricted ? 'BLOCKED' : 'SUCCESS', isRestricted ? 'High' : 'Info'),
        ...prev.auditEvents,
      ],
    }));
    setBanner({
      kind: isRestricted ? 'error' : 'success',
      text: isRestricted
        ? `สร้างคำขอ ${id} แล้ว — ข้อมูล RESTRICTED ถูกระงับการดาวน์โหลดอัตโนมัติจนกว่าจะอนุมัติครบขั้นตอน`
        : `สร้างคำขอดาวน์โหลด ${id} เรียบร้อยแล้ว`,
    });
  };

  const recordSimulatedDownload = (downloadId: string) => {
    setState((prev) => {
      const target = prev.downloadRequests.find((d) => d.id === downloadId);
      if (!target) return prev;
      return {
        ...prev,
        downloadRequests: prev.downloadRequests.map((d) =>
          d.id === downloadId ? { ...d, downloadCount: d.downloadCount + 1 } : d
        ),
        auditEvents: [
          makeAudit('Download', 'Download Governance', downloadId, 'SyntheticFile', target.datasetId, `${target.downloadCount} downloads`, `${target.downloadCount + 1} downloads`, `Downloaded synthetic ${target.format} package`),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({ kind: 'success', text: `ดาวน์โหลดไฟล์จำลองสำหรับ ${downloadId} และบันทึก Audit Trail แล้ว` });
  };

  const publishDashboard: AmgoalContextValue['publishDashboard'] = (dash) => {
    const id = `DEMO-DASH-${String(state.dashboards.length + 1).padStart(3, '0')}`;
    const item: DashboardCatalogItem = {
      ...dash,
      id,
      publishedDate: new Date().toISOString().slice(0, 10),
      usageViews: 1,
    };
    setState((prev) => ({
      ...prev,
      dashboards: [item, ...prev.dashboards],
      auditEvents: [
        makeAudit(dash.status === 'Published' ? 'Dashboard Publication' : 'Dashboard Creation', 'Dashboard Studio', id, 'Dashboard', dash.name, 'Draft', dash.status, 'Saved dashboard in Dashboard Studio'),
        ...prev.auditEvents,
      ],
    }));
    setBanner({ kind: 'success', text: `บันทึก Dashboard "${dash.name}" (${dash.status}) เข้าสู่แค็ตตาล็อกแล้ว` });
  };

  const createPolicy: AmgoalContextValue['createPolicy'] = (pol) => {
    const id = `POL-${String(state.policies.length + 1).padStart(2, '0')}`;
    const item: GovernancePolicy = {
      ...pol,
      id,
      effectiveDate: new Date().toISOString().slice(0, 10),
      reviewDate: '2027-11-29',
    };
    setState((prev) => ({
      ...prev,
      policies: [item, ...prev.policies],
      auditEvents: [
        makeAudit('Policy Change', 'Governance Policies', id, 'Policy', pol.name, 'None', pol.status, 'Created governance policy draft/entry'),
        ...prev.auditEvents,
      ],
    }));
    setBanner({ kind: 'success', text: `สร้างนโยบาย ${id} สำเร็จ` });
  };

  const advancePolicyStatus = (policyId: string, nextStatus: GovernancePolicy['status']) => {
    setState((prev) => {
      const target = prev.policies.find((p) => p.id === policyId);
      if (!target) return prev;
      return {
        ...prev,
        policies: prev.policies.map((p) => (p.id === policyId ? { ...p, status: nextStatus } : p)),
        auditEvents: [
          makeAudit('Policy Change', 'Governance Policies', policyId, 'Policy', target.name, target.status, nextStatus, `Changed policy status to ${nextStatus}`),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({ kind: 'success', text: `ปรับสถานะนโยบาย ${policyId} เป็น ${nextStatus} แล้ว` });
  };

  const simulateDisposalCertificate = (assetId: string) => {
    setState((prev) => {
      const target = prev.assets.find((a) => a.id === assetId);
      if (!target) return prev;
      return {
        ...prev,
        assets: prev.assets.map((a) =>
          a.id === assetId ? { ...a, retentionStatus: 'Disposed', lifecycleStage: 'disposal' } : a
        ),
        auditEvents: [
          makeAudit('Data Disposal', 'Retention & Disposal', assetId, 'DataAsset', target.englishName, target.retentionStatus, 'Disposed (Cert Simulated)', 'Generated simulated disposal certificate (no actual data deleted)'),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({ kind: 'success', text: `ออกใบรับรองการทำลายข้อมูลจำลอง (Disposal Certificate) สำหรับ ${assetId} แล้ว` });
  };

  const addSecurityRule = (ruleInput: Omit<SecurityPolicyRule, 'id'>) => {
    const id = `SEC-R${String(state.securityRules.length + 1).padStart(2, '0')}`;
    setState((prev) => ({
      ...prev,
      securityRules: [{ ...ruleInput, id }, ...prev.securityRules],
      auditEvents: [
        makeAudit('Policy Change', 'API Security', id, 'SecurityRule', ruleInput.assetId, 'None', 'Active Rule', 'Added simulated security policy rule'),
        ...prev.auditEvents,
      ],
    }));
    setBanner({ kind: 'success', text: `เพิ่มกฎความปลอดภัย ${id} สำเร็จ` });
  };

  const toggleAssetPlatform = (assetId: string, hubId: PlatformHubId) => {
    const target = state.assets.find((a) => a.id === assetId);
    if (!target) return;
    const current = target.targetPlatforms ?? [];
    const willEnable = !current.includes(hubId);
    if (willEnable) {
      const check = checkPlatformEligibility(target, hubId);
      if (!check.eligible) {
        setBanner({ kind: 'error', text: `ไม่สามารถส่ง ${assetId} ไปยัง ${hubId}: ${check.reason}` });
        return;
      }
    }
    const updated = willEnable ? [...current, hubId] : current.filter((h) => h !== hubId);
    setState((prev) => ({
      ...prev,
      assets: prev.assets.map((a) => (a.id === assetId ? { ...a, targetPlatforms: updated } : a)),
      auditEvents: [
        makeAudit(
          'Data Exchange',
          'Platform Hub Sync',
          assetId,
          'DataAsset',
          target.englishName,
          current.join(', ') || 'None',
          updated.join(', ') || 'None',
          `${willEnable ? 'เปิดส่งข้อมูลไปยัง' : 'ยกเลิกการส่งไปยัง'}แพลตฟอร์ม ${hubId}`
        ),
        ...prev.auditEvents,
      ],
    }));
    setBanner({
      kind: 'success',
      text: `${willEnable ? 'เปิดเชื่อมโยงส่งข้อมูล' : 'ปิดการส่งข้อมูล'} ${assetId} → ${hubId} และบันทึก Audit Log แล้ว`,
    });
  };

  const runSourceHeartbeatNow = () => {
    const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
    setState((prev) => ({
      ...prev,
      sourceHealth: prev.sourceHealth.map((src) => ({
        ...src,
        lastCheckedAt: nowStr,
        latencyMs:
          src.status === 'Connected'
            ? Math.max(22, Math.min(95, src.latencyMs + Math.floor(Math.random() * 11) - 5))
            : src.status === 'Paused'
              ? 0
              : 0,
      })),
      auditEvents: [
        makeAudit(
          'Quality Rule Execution',
          'Source Heartbeat',
          'SRC-HEALTH-ALL',
          'SourceGateway',
          'All Upstream Sources',
          'Scheduled',
          `Checked at ${nowStr}`,
          `ตรวจสถานะการเชื่อมต่อแหล่งข้อมูลต้นทาง (รอบทุก ${state.heartbeatIntervalMin} นาที)`
        ),
        ...prev.auditEvents,
      ],
    }));
    setBanner({ kind: 'success', text: `ตรวจสอบสถานะการเชื่อมต่อแหล่งข้อมูลต้นทางทุกจุดสำเร็จ (${nowStr})` });
  };

  const setHeartbeatInterval = (min: 5 | 10 | 15) => {
    setState((prev) => ({ ...prev, heartbeatIntervalMin: min }));
    setBanner({ kind: 'success', text: `ตั้งรอบตรวจสอบความพร้อมแหล่งข้อมูลต้นทางอัตโนมัติเป็นทุกๆ ${min} นาที` });
  };

  const toggleSourceStatus = (sourceId: string, status: SourceHealthStatus['status']) => {
    const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
    setState((prev) => {
      const target = prev.sourceHealth.find((s) => s.id === sourceId);
      if (!target) return prev;
      return {
        ...prev,
        sourceHealth: prev.sourceHealth.map((s) =>
          s.id === sourceId
            ? {
                ...s,
                status,
                latencyMs: status === 'Connected' ? 42 : 0,
                lastCheckedAt: nowStr,
              }
            : s
        ),
        auditEvents: [
          makeAudit(
            'Data Exchange',
            'Node Graph Connection',
            sourceId,
            'SourceGateway',
            target.sourceName,
            target.status,
            status,
            `เปลี่ยนสถานะการเชื่อมโยงสายธารข้อมูลเป็น ${status}`
          ),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({
      kind: status === 'Disconnected' ? 'error' : 'success',
      text: `ปรับสถานะการเชื่อมต่อ ${sourceId} เป็น "${status}" แล้ว`,
    });
  };

  const markDatasetReviewed = (assetId: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const target = prev.assets.find((a) => a.id === assetId);
      if (!target) return prev;
      return {
        ...prev,
        assets: prev.assets.map((a) =>
          a.id === assetId ? { ...a, lastReviewedDate: today, lastUpdated: today } : a
        ),
        auditEvents: [
          makeAudit(
            'Data Lifecycle Change',
            'Annual Review (1-Year)',
            assetId,
            'DataAsset',
            target.englishName,
            target.lastReviewedDate ?? 'N/A',
            today,
            'บันทึกผลการทบทวนวงจรชีวิตและความคุ้มค่าของข้อมูลรอบ 1 ปี'
          ),
          ...prev.auditEvents,
        ],
      };
    });
    setBanner({ kind: 'success', text: `บันทึกการทบทวนข้อมูลรอบ 1 ปีสำหรับ ${assetId} เรียบร้อยแล้ว` });
  };

  const logSandboxEyeToggle = (fieldLabel: string, opened: boolean, allowed: boolean) => {
    setState((prev) => ({
      ...prev,
      auditEvents: [
        makeAudit(
          'View Data Asset',
          'PDPA Sandbox Preview',
          fieldLabel,
          'SandboxField',
          fieldLabel,
          opened ? 'Masked' : 'Unmasked',
          opened ? (allowed ? 'Unmasked Preview' : 'Blocked (Role Restricted)') : 'Masked',
          opened ? 'ผู้ใช้กดเปิดตาดูตัวอย่างข้อมูล Sandbox' : 'ผู้ใช้กดปิดตาปกปิดข้อมูล Sandbox',
          opened && !allowed ? 'BLOCKED' : 'SUCCESS'
        ),
        ...prev.auditEvents,
      ],
    }));
  };

  const resetDemoData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState({
      language: 'th',
      role: 'steward',
      assets: INITIAL_DATA_ASSETS,
      dictionary: DATA_DICTIONARY_FIELDS,
      qualityRules: INITIAL_QUALITY_RULES,
      qualityIssues: INITIAL_QUALITY_ISSUES,
      approvals: INITIAL_APPROVAL_REQUESTS,
      accessRequests: INITIAL_ACCESS_REQUESTS,
      sharingRecords: DATA_SHARING_RECORDS,
      apis: INITIAL_APIS,
      dashboards: INITIAL_DASHBOARDS,
      downloadRequests: INITIAL_DOWNLOAD_REQUESTS,
      policies: INITIAL_POLICIES,
      privacyAssessments: PRIVACY_ASSESSMENTS,
      securityRules: SECURITY_POLICY_RULES,
      auditEvents: INITIAL_AUDIT_EVENTS,
      notifications: INITIAL_NOTIFICATIONS,
      favorites: ['DEMO-ASSET-001', 'DEMO-ASSET-002'],
      recentlyViewed: ['DEMO-ASSET-001'],
      buddhistCalendar: false,
      sourceHealth: INITIAL_SOURCE_HEALTH,
      heartbeatIntervalMin: 5,
    });
    setBanner({ kind: 'success', text: 'รีเซ็ตข้อมูลสาธิต AMGOAL กลับสู่ค่าเริ่มต้นทั้งหมดแล้ว' });
  };

  return (
    <AmgoalContext.Provider
      value={{
        state,
        banner,
        clearBanner: () => setBanner(null),
        setLanguage: (language) => setState((prev) => ({ ...prev, language })),
        setRole,
        setBuddhistCalendar: (buddhistCalendar) => setState((prev) => ({ ...prev, buddhistCalendar })),
        toggleFavorite: (assetId) =>
          setState((prev) => ({
            ...prev,
            favorites: prev.favorites.includes(assetId)
              ? prev.favorites.filter((id) => id !== assetId)
              : [assetId, ...prev.favorites],
          })),
        markAssetViewed: (assetId) =>
          setState((prev) => ({
            ...prev,
            recentlyViewed: [assetId, ...prev.recentlyViewed.filter((id) => id !== assetId)].slice(0, 6),
          })),
        registerNewAsset,
        updateAssetMetadata,
        transitionAssetLifecycle,
        runQualityRule,
        createQualityRule,
        resolveQualityIssue,
        handleApprovalDecision,
        submitAccessRequest,
        simulateApiCall,
        requestDownload,
        recordSimulatedDownload,
        publishDashboard,
        createPolicy,
        advancePolicyStatus,
        simulateDisposalCertificate,
        markNotificationRead: (id) =>
          setState((prev) => ({
            ...prev,
            notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
          })),
        markAllNotificationsRead: () =>
          setState((prev) => ({
            ...prev,
            notifications: prev.notifications.map((n) => ({ ...n, read: true })),
          })),
        addSecurityRule,
        toggleAssetPlatform,
        runSourceHeartbeatNow,
        setHeartbeatInterval,
        toggleSourceStatus,
        markDatasetReviewed,
        logSandboxEyeToggle,
        resetDemoData,
      }}
    >
      {children}
    </AmgoalContext.Provider>
  );
}

export function useAmgoal() {
  const ctx = useContext(AmgoalContext);
  if (!ctx) throw new Error('useAmgoal must be used inside AmgoalProvider');
  return ctx;
}
