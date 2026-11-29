import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyApprovalAction,
  canRoleActOnApproval,
  checkPlatformEligibility,
  computeDatasetReviewMetrics,
  computeImpactAnalysis,
  computeQuality6Summary,
  computeQuality7Score,
  exportRowsToCsv,
  maskFieldForDisplay,
  maskSandboxValue,
  validateExternalSharingGate,
} from './amgoalEngine';
import type {
  ApprovalRequest,
  DataAsset,
  LineageEdgeItem,
  LineageNodeItem,
} from '../types/amgoal';

function makeAsset(overrides: Partial<DataAsset> = {}): DataAsset {
  return {
    id: 'DEMO-ASSET-001',
    thaiName: 'ชุดข้อมูลธุรกรรมตัวอย่าง',
    englishName: 'Sample Financial Transaction Asset',
    description: 'Synthetic demo asset',
    technicalDescription: 'Parquet table',
    domainId: 'DOM-01',
    domainName: 'Financial Information',
    owner: 'Data Owner Alpha',
    steward: 'Data Steward Alpha',
    custodian: 'Data Custodian Alpha',
    sourceSystem: 'DEMO-CORE-SYS',
    relatedSystems: ['DEMO-BI'],
    classification: 'CONFIDENTIAL',
    qualityScore: 95,
    metadataCompleteness: 92,
    lifecycleStage: 'approval',
    approvalStatus: 'Approved',
    lastUpdated: '2026-11-28',
    usageCount: 120,
    containsPersonalData: true,
    containsSensitiveData: false,
    retentionPeriodYears: 10,
    retentionStatus: 'Active',
    purposeOfUse: 'Financial risk monitoring simulation',
    sharingPolicy: 'MOU Required',
    privacyAssessmentStatus: 'Completed (For DPO Review)',
    tags: ['DEMO', 'FIU'],
    glossaryTerms: ['STR'],
    technicalMetadata: {
      database: 'DEMO_DW',
      schema: 'FIU_CORE',
      table: 'FIU_SAMPLE_TRANSACTION',
      pipeline: 'PIPE-01',
      refreshFrequency: 'Daily',
      recordCount: 10000,
      dataSizeMb: 42,
      location: 'On-Premise Mock Vault',
    },
    qualityBreakdown: {
      accuracy: 95,
      completeness: 94,
      consistency: 96,
      validity: 95,
      uniqueness: 98,
      timeliness: 93,
      integrity: 94,
    },
    ...overrides,
  };
}

test('computeQuality7Score averages all 7 dimensions accurately', () => {
  const score = computeQuality7Score({
    accuracy: 95,
    completeness: 94,
    consistency: 96,
    validity: 95,
    uniqueness: 98,
    timeliness: 93,
    integrity: 94,
  });
  assert.equal(score, 95.0);
});

test('validateExternalSharingGate blocks incomplete metadata or unapproved personal data', () => {
  const valid = validateExternalSharingGate(makeAsset());
  assert.equal(valid.allowed, true);
  assert.equal(valid.blockers.length, 0);

  const blocked = validateExternalSharingGate(
    makeAsset({
      metadataCompleteness: 70,
      owner: 'Unassigned',
      privacyAssessmentStatus: 'Pending Review',
      approvalStatus: 'Pending',
    })
  );
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.blockers.length, 4);
});

test('canRoleActOnApproval enforces least privilege per workflow step', () => {
  assert.equal(canRoleActOnApproval('analyst', 'steward_review').allowed, false);
  assert.equal(canRoleActOnApproval('steward', 'steward_review').allowed, true);
  assert.equal(canRoleActOnApproval('dpo', 'privacy_review').allowed, true);
  assert.equal(canRoleActOnApproval('steward', 'privacy_review').allowed, false);
  assert.equal(canRoleActOnApproval('security_officer', 'security_review').allowed, true);
});

test('applyApprovalAction advances workflow and appends immutable audit event', () => {
  const reqs: ApprovalRequest[] = [
    {
      id: 'DEMO-REQ-001',
      requestType: 'Data Sharing Request',
      requester: 'Demo Requester',
      organization: 'Government Agency Alpha',
      assetId: 'DEMO-ASSET-001',
      assetName: 'Sample Financial Transaction Asset',
      purpose: 'Inter-agency risk evaluation',
      legalReference: 'Mock Section Reference',
      classification: 'RESTRICTED',
      isExternal: true,
      riskLevel: 'High',
      submittedDate: '2026-11-28',
      currentStep: 'owner_review',
      status: 'Pending',
      slaHours: 48,
      approverRole: 'owner',
      timeline: [],
    },
  ];

  // Unauthorized role rejected
  const denied = applyApprovalAction(
    reqs,
    [],
    'DEMO-REQ-001',
    'approve',
    'Analyst User',
    'analyst',
    'Attempt',
    '2026-11-28T10:00:00Z'
  );
  assert.equal(denied.ok, false);

  // Authorized Data Owner moves RESTRICTED external request to security_review
  const okRes = applyApprovalAction(
    reqs,
    [],
    'DEMO-REQ-001',
    'approve',
    'Owner User',
    'owner',
    'Approved by Owner',
    '2026-11-28T10:05:00Z'
  );
  assert.equal(okRes.ok, true);
  assert.equal(okRes.requests[0].currentStep, 'security_review');
  assert.equal(okRes.requests[0].status, 'Pending');
  assert.equal(okRes.auditLogs.length, 1);
  assert.equal(okRes.auditLogs[0].action, 'Approval');
});

test('computeImpactAnalysis traverses upstream and downstream lineage nodes', () => {
  const nodes: LineageNodeItem[] = [
    {
      id: 'N1',
      label: 'Source',
      labelTh: 'ต้นทาง',
      nodeType: 'Source System',
      domain: 'Financial',
      classification: 'INTERNAL',
      lifecycleStatus: 'acquisition',
      owner: 'Owner',
      qualityScore: 95,
      approvalStatus: 'Approved',
      lastUpdated: '2026-11-28',
      x: 0,
      y: 0,
    },
    {
      id: 'N2',
      label: 'Asset',
      labelTh: 'ชุดข้อมูล',
      nodeType: 'Data Asset',
      domain: 'Financial',
      classification: 'RESTRICTED',
      lifecycleStatus: 'storage',
      owner: 'Owner',
      qualityScore: 95,
      approvalStatus: 'Approved',
      lastUpdated: '2026-11-28',
      x: 100,
      y: 0,
    },
    {
      id: 'N3',
      label: 'API',
      labelTh: 'บริการ API',
      nodeType: 'API',
      domain: 'Financial',
      classification: 'RESTRICTED',
      lifecycleStatus: 'sharing',
      owner: 'API Admin',
      qualityScore: 99,
      approvalStatus: 'Approved',
      lastUpdated: '2026-11-28',
      x: 200,
      y: 0,
    },
    {
      id: 'N4',
      label: 'Dashboard',
      labelTh: 'แดชบอร์ด',
      nodeType: 'Dashboard',
      domain: 'Financial',
      classification: 'INTERNAL',
      lifecycleStatus: 'usage',
      owner: 'Analyst',
      qualityScore: 99,
      approvalStatus: 'Approved',
      lastUpdated: '2026-11-28',
      x: 300,
      y: 0,
    },
  ];
  const edges: LineageEdgeItem[] = [
    { id: 'E1', from: 'N1', to: 'N2', edgeType: 'Data Flow', label: 'ingest' },
    { id: 'E2', from: 'N2', to: 'N3', edgeType: 'API Consumption', label: 'api' },
    { id: 'E3', from: 'N3', to: 'N4', edgeType: 'Dashboard Usage', label: 'bi' },
  ];

  const impact = computeImpactAnalysis('N2', nodes, edges);
  assert.deepEqual(impact.upstreamIds, ['N1']);
  assert.deepEqual(impact.downstreamIds, ['N3', 'N4']);
  assert.equal(impact.affectedApis.length, 1);
  assert.equal(impact.affectedDashboards.length, 1);
  assert.equal(impact.riskLevel, 'High');
});

test('maskFieldForDisplay protects tokenized fields for unauthorized roles', () => {
  const masked = maskFieldForDisplay('DEMO-CUST-0001', 'RESTRICTED', 'analyst', true);
  assert.ok(masked.includes('••••'));
  const clear = maskFieldForDisplay('DEMO-CUST-0001', 'RESTRICTED', 'dpo', true);
  assert.equal(clear, 'DEMO-CUST-0001');
});

test('exportRowsToCsv formats quoted headers and values safely', () => {
  const csv = exportRowsToCsv(['ID', 'Note'], [['DEMO-1', 'Line "A"']]);
  assert.equal(csv, '"ID","Note"\n"DEMO-1","Line ""A"""');
});

test('computeQuality6Summary computes 6 international standard dimensions accurately', () => {
  const summary = computeQuality6Summary([
    makeAsset(),
    makeAsset({
      id: 'DEMO-ASSET-002',
      qualityBreakdown: {
        accuracy: 85,
        completeness: 84,
        consistency: 86,
        validity: 85,
        uniqueness: 88,
        timeliness: 83,
        integrity: 84,
      },
    }),
  ]);
  assert.equal(summary.dimensions.length, 6);
  assert.equal(summary.dimensions[0].key, 'accuracy');
  assert.equal(summary.dimensions[0].score, 90);
});

test('computeDatasetReviewMetrics flags 1-year review due and classifies ROI tier', () => {
  const dueSoon = computeDatasetReviewMetrics(
    makeAsset({
      createdDate: '2025-11-15',
      lastReviewedDate: '2025-11-15',
      usageCount: 3000,
      apiCallsTotal: 1200,
      exportCountTotal: 300,
    }),
    '2026-11-29'
  );
  assert.equal(dueSoon.reviewDue, true);
  assert.ok(dueSoon.daysUntilReview < 0);
  assert.equal(dueSoon.valueTier, 'คุ้มค่าสูงมาก');

  const lowUse = computeDatasetReviewMetrics(
    makeAsset({
      createdDate: '2025-11-01',
      lastReviewedDate: '2026-08-01',
      usageCount: 25,
      apiCallsTotal: 0,
      exportCountTotal: 5,
    }),
    '2026-11-29'
  );
  assert.equal(lowUse.reviewDue, false);
  assert.equal(lowUse.valueTier, 'ใช้งานน้อย — ควรทบทวน');
});

test('checkPlatformEligibility enforces PUBLIC rule for data.go.th and approval for DXC', () => {
  const restricted = makeAsset({ classification: 'RESTRICTED', containsPersonalData: true });
  assert.equal(checkPlatformEligibility(restricted, 'data.go.th').eligible, false);
  assert.equal(checkPlatformEligibility(restricted, 'dxc').eligible, true);

  const pub = makeAsset({ classification: 'PUBLIC', containsPersonalData: false });
  assert.equal(checkPlatformEligibility(pub, 'data.go.th').eligible, true);
});

test('maskSandboxValue toggles visibility strictly according to role permission', () => {
  const closed = maskSandboxValue('1-1099-00123-99-1', 'RESTRICTED', 'dpo', false);
  assert.equal(closed.masked, true);
  assert.ok(closed.display.includes('••••••'));

  const openedDpo = maskSandboxValue('1-1099-00123-99-1', 'RESTRICTED', 'dpo', true);
  assert.equal(openedDpo.masked, false);
  assert.equal(openedDpo.display, '1-1099-00123-99-1');

  const openedAnalyst = maskSandboxValue('1-1099-00123-99-1', 'RESTRICTED', 'analyst', true);
  assert.equal(openedAnalyst.masked, true);
});
