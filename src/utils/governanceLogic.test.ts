import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceDatasetLifecycle,
  applyPdpaMasking,
  computeOverallQualityScore,
  filterLineageByChannel,
  formatAuditCsv,
  processApprovalDecision,
  runDatasetQualityAudit,
} from './governanceLogic';
import type {
  ApprovalRequest,
  AuditLogEntry,
  DatasetRecord,
  LineageEdge,
  LineageNode,
} from '../types/governance';

test('computeOverallQualityScore averages 6 quality dimensions to 1 decimal', () => {
  const score = computeOverallQualityScore({
    completeness: 98,
    accuracy: 97,
    consistency: 96,
    timeliness: 99,
    validity: 95,
    uniqueness: 95,
  });
  assert.equal(score, 96.7);
});

test('applyPdpaMasking masks PII for analyst even if revealAuthorized is true', () => {
  const maskedId = applyPdpaMasking('1100800123456', 'citizenId', 'analyst', true);
  assert.equal(maskedId, '1-xxxx-xxxxx-45-6');

  const maskedAccount = applyPdpaMasking('045-2-98123-4', 'bankAccount', 'analyst', true);
  assert.equal(maskedAccount, 'xxx-x-xxx23-4');

  const unmaskedForDpo = applyPdpaMasking('1100800123456', 'citizenId', 'dpo', true);
  assert.equal(unmaskedForDpo, '1100800123456');
});

test('filterLineageByChannel isolates nodes and edges for the requested channel', () => {
  const nodes: LineageNode[] = [
    {
      id: 'src-1',
      labelTh: 'ธนาคาร',
      labelEn: 'Banks',
      layer: 'source',
      categoryTh: 'เอกชน',
      x: 0,
      y: 0,
      securityProtocol: 'mTLS',
      pdpaControl: 'Mask',
      fatfAlignment: 'R.20',
      fiuBenchmark: 'FinCEN',
      dailyVolume: '10k',
      qualityScore: 98,
      sampleEndpointOrOutput: '/ingest',
    },
    {
      id: 'core-1',
      labelTh: 'AMGOAL Core',
      labelEn: 'Core',
      layer: 'governance',
      categoryTh: 'ปปง.',
      x: 100,
      y: 0,
      securityProtocol: 'Vault',
      pdpaControl: 'Mask',
      fatfAlignment: 'R.29',
      fiuBenchmark: 'AUSTRAC',
      dailyVolume: '10k',
      qualityScore: 99,
      sampleEndpointOrOutput: 'core',
    },
    {
      id: 'con-api',
      labelTh: 'API',
      labelEn: 'API',
      layer: 'consumer',
      channel: 'api',
      categoryTh: 'API',
      x: 200,
      y: 0,
      securityProtocol: 'OAuth2',
      pdpaControl: 'Mask',
      fatfAlignment: 'R.40',
      fiuBenchmark: 'Egmont',
      dailyVolume: '5k',
      qualityScore: 99,
      sampleEndpointOrOutput: '/api/v1/str',
    },
    {
      id: 'con-dl',
      labelTh: 'Download',
      labelEn: 'Download',
      layer: 'consumer',
      channel: 'download',
      categoryTh: 'Export',
      x: 200,
      y: 100,
      securityProtocol: 'PGP',
      pdpaControl: 'Watermark',
      fatfAlignment: 'R.29',
      fiuBenchmark: 'FINTRAC',
      dailyVolume: '20',
      qualityScore: 98,
      sampleEndpointOrOutput: 'str.parquet',
    },
  ];

  const edges: LineageEdge[] = [
    {
      id: 'e1',
      from: 'src-1',
      to: 'core-1',
      channel: 'api',
      protocolLabel: 'mTLS',
      encryption: 'TLS 1.3',
      maskedFields: ['citizenId'],
    },
    {
      id: 'e2',
      from: 'core-1',
      to: 'con-api',
      channel: 'api',
      protocolLabel: 'FAPI',
      encryption: 'TLS 1.3',
      maskedFields: ['citizenId'],
    },
    {
      id: 'e3',
      from: 'core-1',
      to: 'con-dl',
      channel: 'download',
      protocolLabel: 'SFTP',
      encryption: 'AES-256',
      maskedFields: ['bankAccount'],
    },
  ];

  const apiOnly = filterLineageByChannel(nodes, edges, 'api');
  assert.equal(apiOnly.edges.length, 2);
  assert.equal(apiOnly.nodes.some((n) => n.id === 'con-dl'), false);
  assert.equal(apiOnly.nodes.some((n) => n.id === 'con-api'), true);
});

test('processApprovalDecision updates request status and prepends audit entry', () => {
  const initialRequests: ApprovalRequest[] = [
    {
      id: 'REQ-01',
      datasetId: 'DS-STR',
      datasetName: 'STR Reports',
      requesterName: 'พ.ต.อ. กิตติ',
      requesterOrg: 'สตช.',
      organizationType: 'หน่วยงานรัฐ',
      channel: 'api',
      purpose: 'สืบสวนคดีฟอกเงิน',
      pdpaLegalBasis: 'มาตรา 26 (5) ประโยชน์สาธารณะ',
      status: 'pending',
      requestedAt: '2026-11-28T09:00:00Z',
    },
  ];
  const initialLogs: AuditLogEntry[] = [];

  const result = processApprovalDecision(
    initialRequests,
    initialLogs,
    'REQ-01',
    'approved',
    'คุณนภัสสร',
    'DPO',
    'อนุมัติตามขอบเขตหมายเรียก',
    '2026-11-28T10:00:00Z'
  );

  assert.equal(result.requests[0].status, 'approved');
  assert.equal(result.requests[0].reviewedBy, 'คุณนภัสสร');
  assert.equal(result.auditLogs.length, 1);
  assert.equal(result.auditLogs[0].actionType, 'APPROVAL');
  assert.equal(result.auditLogs[0].result, 'SUCCESS');
});

test('advanceDatasetLifecycle moves dataset stage and records audit trail', () => {
  const ds: DatasetRecord[] = [
    {
      id: 'DS-1',
      code: 'AMLO-STR-01',
      nameTh: 'รายงาน STR',
      nameEn: 'STR',
      ownerDept: 'กองข่าวกรอง',
      classification: 'ลับที่สุด (Secret-FIU)',
      lifecycleStage: 'quality_pdpa',
      retentionYears: 10,
      legalBasisTh: 'พ.ร.บ. ปปง. มาตรา 13',
      fatfRecommendations: ['R.20'],
      pdpaMaskingLevel: 'Strict Pseudonymization',
      qualityDimensions: {
        completeness: 98,
        accuracy: 97,
        consistency: 96,
        timeliness: 99,
        validity: 98,
        uniqueness: 99,
      },
      qualityRules: [],
      recordCount: 1000,
      lastAuditAt: '2026-11-27T10:00:00Z',
    },
  ];

  const moved = advanceDatasetLifecycle(
    ds,
    [],
    'DS-1',
    'approved',
    'สมชาย',
    'Steward',
    '2026-11-28T11:00:00Z'
  );
  assert.equal(moved.datasets[0].lifecycleStage, 'approved');
  assert.equal(moved.auditLogs[0].actionType, 'LIFECYCLE_MOVE');
});

test('runDatasetQualityAudit recalculates score and logs quality audit', () => {
  const ds: DatasetRecord[] = [
    {
      id: 'DS-1',
      code: 'AMLO-CTR-02',
      nameTh: 'รายงาน CTR',
      nameEn: 'CTR',
      ownerDept: 'กองกำกับ',
      classification: 'ลับ (Confidential-PII)',
      lifecycleStage: 'exchange',
      retentionYears: 10,
      legalBasisTh: 'พ.ร.บ. ปปง. มาตรา 13',
      fatfRecommendations: ['R.10'],
      pdpaMaskingLevel: 'Field-Level Masking',
      qualityDimensions: {
        completeness: 95,
        accuracy: 94,
        consistency: 93,
        timeliness: 96,
        validity: 95,
        uniqueness: 97,
      },
      qualityRules: [
        {
          id: 'R1',
          nameTh: 'ตรวจเลขบัตรประชาชน',
          dimension: 'validity',
          standardRef: 'FATF R.10',
          passed: false,
          passRate: 94.6,
          failedCount: 10,
        },
      ],
      recordCount: 5000,
      lastAuditAt: '2026-11-20T10:00:00Z',
    },
  ];

  const audited = runDatasetQualityAudit(
    ds,
    [],
    'DS-1',
    'สมชาย',
    'Steward',
    '2026-11-28T12:00:00Z'
  );

  assert.ok(audited.updatedScore > 95);
  assert.equal(audited.datasets[0].qualityRules[0].passed, true);
  assert.equal(audited.auditLogs[0].actionType, 'QUALITY_AUDIT');
});

test('formatAuditCsv generates valid RFC4180 CSV header and escaped rows', () => {
  const csv = formatAuditCsv([
    {
      id: 'AUD-1',
      timestamp: '2026-11-28T12:00:00Z',
      actor: 'Tester',
      actorRole: 'DPO',
      actionType: 'API_QUERY',
      targetName: 'STR "Special"',
      channel: 'api',
      securityMethod: 'mTLS',
      pdpaPolicyApplied: 'Masking',
      result: 'MASKED',
      detail: 'Query ok',
    },
  ]);

  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].startsWith('Audit_ID,Timestamp,Actor'));
  assert.ok(lines[1].includes('"STR ""Special"""'));
});
