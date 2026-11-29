import type {
  ApprovalRequest,
  AuditLogEntry,
  ChannelFilter,
  DatasetRecord,
  LifecycleStage,
  LineageEdge,
  LineageNode,
  QualityDimensions,
  UserRole,
} from '../types/governance';

export const LIFECYCLE_ORDER: LifecycleStage[] = [
  'ingest',
  'quality_pdpa',
  'approved',
  'exchange',
  'archived',
];

export const LIFECYCLE_LABELS: Record<LifecycleStage, string> = {
  ingest: '1. นำเข้าและจำแนกชั้นข้อมูล',
  quality_pdpa: '2. ตรวจสอบคุณภาพและ PDPA',
  approved: '3. อนุมัติโดย Steward / DPO',
  exchange: '4. แลกเปลี่ยนผ่าน API / เผยแพร่',
  archived: '5. จัดเก็บถาวร / ทำลายตามอายุความ',
};

export const ROLE_LABELS: Record<UserRole, { titleTh: string; orgUnit: string }> = {
  steward: {
    titleTh: 'Data Steward (ผู้ดูแลข้อมูล ปปง.)',
    orgUnit: 'กองสารสนเทศและนวัตกรรมข้อมูล',
  },
  dpo: {
    titleTh: 'DPO (เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล)',
    orgUnit: 'คณะทำงานคุ้มครองข้อมูลส่วนบุคคล ปปง.',
  },
  analyst: {
    titleTh: 'FIU Analyst (นักวิเคราะห์ข่าวกรองทางการเงิน)',
    orgUnit: 'กองข่าวกรองทางการเงิน',
  },
};

export function computeOverallQualityScore(dimensions: QualityDimensions): number {
  const values = [
    dimensions.completeness,
    dimensions.accuracy,
    dimensions.consistency,
    dimensions.timeliness,
    dimensions.validity,
    dimensions.uniqueness,
  ];
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

export type MaskFieldType = 'citizenId' | 'fullName' | 'bankAccount';

export function applyPdpaMasking(
  rawValue: string,
  fieldType: MaskFieldType,
  role: UserRole,
  revealAuthorized: boolean
): string {
  // Only DPO or Data Steward with explicit authorization toggle can view unmasked PII
  if (revealAuthorized && (role === 'dpo' || role === 'steward')) {
    return rawValue;
  }

  if (fieldType === 'citizenId') {
    const digits = rawValue.replace(/\D/g, '');
    if (digits.length !== 13) return 'x-xxxx-xxxxx-xx-x';
    return `${digits.slice(0, 1)}-xxxx-xxxxx-${digits.slice(10, 12)}-${digits.slice(12)}`;
  }

  if (fieldType === 'bankAccount') {
    const cleaned = rawValue.trim();
    if (cleaned.length <= 4) return 'xxx-x-xxxxx-x';
    return `xxx-x-xxx${cleaned.slice(-4)}`;
  }

  // fullName: keep first 2 characters of first/last token for pseudonymous correlation
  const parts = rawValue.trim().split(/\s+/);
  return parts
    .map((part) => {
      if (part.length <= 2) return `${part[0] ?? ''}*`;
      return `${part.slice(0, 2)}${'*'.repeat(Math.min(5, part.length - 2))}`;
    })
    .join(' ');
}

export function filterLineageByChannel(
  nodes: LineageNode[],
  edges: LineageEdge[],
  channel: ChannelFilter
): { nodes: LineageNode[]; edges: LineageEdge[] } {
  if (channel === 'all') {
    return { nodes, edges };
  }

  const activeEdges = edges.filter((edge) => edge.channel === channel);
  const activeNodeIds = new Set<string>();
  for (const edge of activeEdges) {
    activeNodeIds.add(edge.from);
    activeNodeIds.add(edge.to);
  }

  // Ensure governance core nodes connected along the path remain visible
  const filteredNodes = nodes.filter((node) => activeNodeIds.has(node.id));
  return { nodes: filteredNodes, edges: activeEdges };
}

export function processApprovalDecision(
  requests: ApprovalRequest[],
  auditLogs: AuditLogEntry[],
  requestId: string,
  decision: 'approved' | 'rejected',
  actor: string,
  actorRoleLabel: string,
  note: string,
  timestampIso: string
): { requests: ApprovalRequest[]; auditLogs: AuditLogEntry[] } {
  const target = requests.find((r) => r.id === requestId);
  if (!target || target.status !== 'pending') {
    return { requests, auditLogs };
  }

  const trimmedNote = note.trim() || (decision === 'approved'
    ? 'ผ่านการตรวจสอบวัตถุประสงค์และฐานกฎหมาย PDPA มาตรา 26'
    : 'ข้อมูลคำขอไม่ครบถ้วนตามหลัก Data Minimization');

  const updatedRequests = requests.map((req) =>
    req.id === requestId
      ? {
          ...req,
          status: decision,
          reviewedBy: actor,
          reviewedAt: timestampIso,
          reviewNote: trimmedNote,
        }
      : req
  );

  const newAudit: AuditLogEntry = {
    id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: timestampIso,
    actor,
    actorRole: actorRoleLabel,
    actionType: decision === 'approved' ? 'APPROVAL' : 'REJECTION',
    targetName: `${target.datasetName} (${target.requesterOrg})`,
    channel: target.channel,
    securityMethod: 'RBAC + Dual-Control Sign-off',
    pdpaPolicyApplied: target.pdpaLegalBasis,
    result: decision === 'approved' ? 'SUCCESS' : 'BLOCKED',
    detail: `${decision === 'approved' ? 'อนุมัติคำขอใช้ข้อมูล' : 'ปฏิเสธ/ส่งกลับคำขอ'} — ${trimmedNote}`,
  };

  return {
    requests: updatedRequests,
    auditLogs: [newAudit, ...auditLogs],
  };
}

export function advanceDatasetLifecycle(
  datasets: DatasetRecord[],
  auditLogs: AuditLogEntry[],
  datasetId: string,
  targetStage: LifecycleStage,
  actor: string,
  actorRoleLabel: string,
  timestampIso: string
): { datasets: DatasetRecord[]; auditLogs: AuditLogEntry[] } {
  const target = datasets.find((d) => d.id === datasetId);
  if (!target || target.lifecycleStage === targetStage) {
    return { datasets, auditLogs };
  }

  const updatedDatasets = datasets.map((d) =>
    d.id === datasetId ? { ...d, lifecycleStage: targetStage } : d
  );

  const newAudit: AuditLogEntry = {
    id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: timestampIso,
    actor,
    actorRole: actorRoleLabel,
    actionType: 'LIFECYCLE_MOVE',
    targetName: `${target.code} · ${target.nameTh}`,
    channel: 'governance',
    securityMethod: 'Lifecycle State Gate',
    pdpaPolicyApplied: target.pdpaMaskingLevel,
    result: 'SUCCESS',
    detail: `เปลี่ยนสถานะวงจรชีวิตข้อมูลจาก "${LIFECYCLE_LABELS[target.lifecycleStage]}" เป็น "${LIFECYCLE_LABELS[targetStage]}"`,
  };

  return {
    datasets: updatedDatasets,
    auditLogs: [newAudit, ...auditLogs],
  };
}

export function runDatasetQualityAudit(
  datasets: DatasetRecord[],
  auditLogs: AuditLogEntry[],
  datasetId: string,
  actor: string,
  actorRoleLabel: string,
  timestampIso: string
): { datasets: DatasetRecord[]; auditLogs: AuditLogEntry[]; updatedScore: number } {
  const target = datasets.find((d) => d.id === datasetId);
  if (!target) {
    return { datasets, auditLogs, updatedScore: 0 };
  }

  // Deterministic improvement simulation representing automated cleansing rules applied
  const boostedDimensions: QualityDimensions = {
    completeness: Math.min(100, Number((target.qualityDimensions.completeness + 0.4).toFixed(1))),
    accuracy: Math.min(100, Number((target.qualityDimensions.accuracy + 0.3).toFixed(1))),
    consistency: Math.min(100, Number((target.qualityDimensions.consistency + 0.5).toFixed(1))),
    timeliness: Math.min(100, Number((target.qualityDimensions.timeliness + 0.2).toFixed(1))),
    validity: Math.min(100, Number((target.qualityDimensions.validity + 0.4).toFixed(1))),
    uniqueness: Math.min(100, Number((target.qualityDimensions.uniqueness + 0.2).toFixed(1))),
  };

  const updatedRules = target.qualityRules.map((rule) => {
    const newRate = Math.min(100, Number((rule.passRate + 0.5).toFixed(1)));
    const newFailed = newRate >= 98.5 ? 0 : Math.max(0, Math.floor(rule.failedCount * 0.6));
    return {
      ...rule,
      passRate: newRate,
      failedCount: newFailed,
      passed: newRate >= 95,
    };
  });

  const updatedScore = computeOverallQualityScore(boostedDimensions);

  const updatedDatasets = datasets.map((d) =>
    d.id === datasetId
      ? {
          ...d,
          qualityDimensions: boostedDimensions,
          qualityRules: updatedRules,
          lastAuditAt: timestampIso,
        }
      : d
  );

  const newAudit: AuditLogEntry = {
    id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: timestampIso,
    actor,
    actorRole: actorRoleLabel,
    actionType: 'QUALITY_AUDIT',
    targetName: `${target.code} · ${target.nameTh}`,
    channel: 'governance',
    securityMethod: 'Automated Schema & FATF Rule Engine',
    pdpaPolicyApplied: target.pdpaMaskingLevel,
    result: 'SUCCESS',
    detail: `รันการตรวจสอบคุณภาพข้อมูล 6 มิติ คะแนนเฉลี่ยล่าสุด ${updatedScore.toFixed(1)}%`,
  };

  return {
    datasets: updatedDatasets,
    auditLogs: [newAudit, ...auditLogs],
    updatedScore,
  };
}

export function formatAuditCsv(logs: AuditLogEntry[]): string {
  const headers = [
    'Audit_ID',
    'Timestamp',
    'Actor',
    'Role',
    'Action',
    'Target',
    'Channel',
    'Security_Method',
    'PDPA_Policy',
    'Result',
    'Detail',
  ];

  const escapeCsv = (val: string): string => {
    const safe = val.replace(/"/g, '""');
    return `"${safe}"`;
  };

  const rows = logs.map((log) =>
    [
      log.id,
      log.timestamp,
      log.actor,
      log.actorRole,
      log.actionType,
      log.targetName,
      log.channel,
      log.securityMethod,
      log.pdpaPolicyApplied,
      log.result,
      log.detail,
    ]
      .map(escapeCsv)
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}
