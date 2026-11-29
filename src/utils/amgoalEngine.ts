import type {
  ApprovalRequest,
  ApprovalStep12,
  AuditEvent,
  ClassificationLevel,
  DataAsset,
  GovernanceInsight,
  LifecycleStage14,
  LineageEdgeItem,
  LineageNodeItem,
  QualityDimension7,
  RoleDefinition,
  RoleId,
} from '../types/amgoal';

export const LIFECYCLE_STAGES_14: Array<{
  id: LifecycleStage14;
  order: number;
  labelEn: string;
  labelTh: string;
}> = [
  { id: 'planning', order: 1, labelEn: 'Planning', labelTh: '1. วางแผนข้อมูล' },
  { id: 'acquisition', order: 2, labelEn: 'Data Acquisition', labelTh: '2. จัดหา/รับข้อมูล' },
  { id: 'ingestion', order: 3, labelEn: 'Data Ingestion', labelTh: '3. นำเข้าข้อมูล' },
  { id: 'validation', order: 4, labelEn: 'Data Validation', labelTh: '4. ตรวจสอบความถูกต้อง' },
  { id: 'processing', order: 5, labelEn: 'Data Processing', labelTh: '5. ประมวลผล/แปลงรูป' },
  { id: 'storage', order: 6, labelEn: 'Data Storage', labelTh: '6. จัดเก็บอย่างปลอดภัย' },
  { id: 'cataloging', order: 7, labelEn: 'Data Cataloging', labelTh: '7. จัดทำแค็ตตาล็อก' },
  { id: 'approval', order: 8, labelEn: 'Data Approval', labelTh: '8. อนุมัติธรรมาภิบาล' },
  { id: 'sharing', order: 9, labelEn: 'Data Sharing', labelTh: '9. แลกเปลี่ยนข้อมูล' },
  { id: 'usage', order: 10, labelEn: 'Data Usage', labelTh: '10. ใช้งาน/วิเคราะห์' },
  { id: 'monitoring', order: 11, labelEn: 'Data Monitoring', labelTh: '11. เฝ้าระวังและติดตาม' },
  { id: 'retention', order: 12, labelEn: 'Data Retention', labelTh: '12. การเก็บรักษาตามอายุความ' },
  { id: 'archiving', order: 13, labelEn: 'Data Archiving', labelTh: '13. จัดเก็บถาวร' },
  { id: 'disposal', order: 14, labelEn: 'Data Disposal', labelTh: '14. ทำลายข้อมูลตามระเบียบ' },
];

export const ROLES_12: RoleDefinition[] = [
  {
    id: 'executive',
    nameTh: 'ผู้บริหารระดับสูง (Executive)',
    nameEn: 'Executive',
    department: 'สำนักผู้บริหาร (Simulated)',
    summary: 'ติดตามภาพรวม KPI, Governance Insights และอนุมัติคำขอระดับนโยบาย',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: true,
      manageApis: false,
      publishDashboard: false,
      requestDownload: false,
      approveDownload: true,
      managePolicies: false,
      viewAuditLog: true,
      manageSettings: false,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'dgo',
    nameTh: 'เจ้าหน้าที่ธรรมาภิบาลข้อมูล (DGO)',
    nameEn: 'Data Governance Officer',
    department: 'ศูนย์ธรรมาภิบาลข้อมูล (Simulated)',
    summary: 'กำกับนโยบาย มาตรฐาน Workflow และภาพรวมความสอดคล้อง',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: true,
      manageQuality: true,
      approveSteward: true,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: true,
      requestDownload: true,
      approveDownload: true,
      managePolicies: true,
      viewAuditLog: true,
      manageSettings: true,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'owner',
    nameTh: 'เจ้าของข้อมูล (Data Owner)',
    nameEn: 'Data Owner',
    department: 'เจ้าของชุดข้อมูลตามภารกิจ (Simulated)',
    summary: 'อนุมัติสิทธิ์การเข้าถึง การแลกเปลี่ยนข้อมูล และรับผิดชอบความเป็นเจ้าของข้อมูล',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: true,
      manageQuality: false,
      approveSteward: false,
      approveOwner: true,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: true,
      requestDownload: true,
      approveDownload: true,
      managePolicies: false,
      viewAuditLog: true,
      manageSettings: false,
      unmaskTokenizedPreview: true,
    },
  },
  {
    id: 'steward',
    nameTh: 'ผู้ดูแลข้อมูล (Data Steward)',
    nameEn: 'Data Steward',
    department: 'ฝ่ายบริหารจัดการข้อมูล (Simulated)',
    summary: 'จัดการ Metadata, Data Dictionary, คุณภาพข้อมูล และทบทวนชั้นความลับ',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: true,
      manageQuality: true,
      approveSteward: true,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: false,
      requestDownload: true,
      approveDownload: false,
      managePolicies: false,
      viewAuditLog: true,
      manageSettings: false,
      unmaskTokenizedPreview: true,
    },
  },
  {
    id: 'custodian',
    nameTh: 'ผู้เก็บรักษาข้อมูล (Data Custodian)',
    nameEn: 'Data Custodian',
    department: 'ฝ่ายโครงสร้างพื้นฐานข้อมูล (Simulated)',
    summary: 'ดูแลการจัดเก็บ การสำรอง การย้าย Archive และกระบวนการทำลายข้อมูล',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: true,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: false,
      requestDownload: false,
      approveDownload: false,
      managePolicies: false,
      viewAuditLog: true,
      manageSettings: true,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'analyst',
    nameTh: 'นักวิเคราะห์ข้อมูล (Data Analyst)',
    nameEn: 'Data Analyst',
    department: 'ฝ่ายวิเคราะห์ข่าวกรองทางการเงิน (Simulated)',
    summary: 'ใช้งานชุดข้อมูลที่ได้รับอนุมัติและสร้างร่าง Dashboard (ถูก Mask PII)',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: false,
      requestDownload: true,
      approveDownload: false,
      managePolicies: false,
      viewAuditLog: false,
      manageSettings: false,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'api_admin',
    nameTh: 'ผู้ดูแลระบบ API (API Administrator)',
    nameEn: 'API Administrator',
    department: 'ฝ่ายบริการแลกเปลี่ยนข้อมูล (Simulated)',
    summary: 'จัดการ API Catalog, Rate Limit, วงจรชีวิต API และทดสอบการเชื่อมต่อ',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: true,
      publishDashboard: false,
      requestDownload: false,
      approveDownload: false,
      managePolicies: false,
      viewAuditLog: true,
      manageSettings: false,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'security_officer',
    nameTh: 'เจ้าหน้าที่ความมั่นคงปลอดภัย (Security Officer)',
    nameEn: 'Security Officer',
    department: 'ฝ่ายความมั่นคงปลอดภัยไซเบอร์ (Simulated)',
    summary: 'ตรวจสอบนโยบายความปลอดภัย API, mTLS, Zero Trust และอนุมัติ Security Review',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: true,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: true,
      publishDashboard: false,
      requestDownload: false,
      approveDownload: true,
      managePolicies: true,
      viewAuditLog: true,
      manageSettings: true,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'dpo',
    nameTh: 'เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (DPO)',
    nameEn: 'Privacy Officer / DPO',
    department: 'คณะทำงานคุ้มครองข้อมูลส่วนบุคคล (Simulated)',
    summary: 'ทบทวน PDPA, DPIA, การปกปิดข้อมูล (Masking) และอนุมัติ Privacy Review',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: true,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: false,
      requestDownload: false,
      approveDownload: true,
      managePolicies: true,
      viewAuditLog: true,
      manageSettings: false,
      unmaskTokenizedPreview: true,
    },
  },
  {
    id: 'legal_officer',
    nameTh: 'นิติกร / เจ้าหน้าที่กฎหมาย (Legal Officer)',
    nameEn: 'Legal Officer',
    department: 'ฝ่ายกฎหมายและพันธกรณี (Simulated)',
    summary: 'ทบทวนฐานกฎหมาย พ.ร.บ. ปปง. / PDPA และอนุมัติ Legal Review (ไม่ให้คำแนะนำทางกฎหมายอัตโนมัติ)',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: true,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: false,
      requestDownload: false,
      approveDownload: false,
      managePolicies: true,
      viewAuditLog: true,
      manageSettings: false,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'auditor',
    nameTh: 'ผู้ตรวจสอบภายใน (Auditor)',
    nameEn: 'Auditor',
    department: 'ฝ่ายตรวจสอบและกำกับดูแล (Simulated)',
    summary: 'สิทธิ์อ่านอย่างเดียว (Read-Only) สำหรับ Audit Log และ Compliance Evidence',
    permissions: {
      viewExecutiveDashboard: true,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: false,
      requestDownload: false,
      approveDownload: false,
      managePolicies: false,
      viewAuditLog: true,
      manageSettings: false,
      unmaskTokenizedPreview: false,
    },
  },
  {
    id: 'external_consumer',
    nameTh: 'ผู้ใช้ข้อมูลภายนอก (External Consumer)',
    nameEn: 'External Data Consumer',
    department: 'หน่วยงานพันธมิตรภายนอก (Simulated)',
    summary: 'ดูเฉพาะชุดข้อมูลที่ได้รับอนุญาต ยื่นคำขอเข้าถึง และติดตามสถานะคำขอของตน',
    permissions: {
      viewExecutiveDashboard: false,
      editMetadata: false,
      manageQuality: false,
      approveSteward: false,
      approveOwner: false,
      approveSecurity: false,
      approvePrivacy: false,
      approveLegal: false,
      approveExecutive: false,
      manageApis: false,
      publishDashboard: false,
      requestDownload: true,
      approveDownload: false,
      managePolicies: false,
      viewAuditLog: false,
      manageSettings: false,
      unmaskTokenizedPreview: false,
    },
  },
];

export function getRoleDefinition(roleId: RoleId): RoleDefinition {
  return ROLES_12.find((r) => r.id === roleId) ?? ROLES_12[3];
}

export function computeQuality7Score(
  breakdown: Record<QualityDimension7, number>
): number {
  const vals = Object.values(breakdown);
  const avg = vals.reduce((acc, n) => acc + n, 0) / vals.length;
  return Math.round(avg * 10) / 10;
}

export function validateExternalSharingGate(asset: DataAsset): {
  allowed: boolean;
  blockers: string[];
} {
  const blockers: string[] = [];
  if (asset.metadataCompleteness < 85) {
    blockers.push('ความครบถ้วนของ Metadata ต่ำกว่าเกณฑ์ 85%');
  }
  if (!asset.owner || asset.owner === 'Unassigned') {
    blockers.push('ยังไม่ได้กำหนด Data Owner');
  }
  if (!asset.classification) {
    blockers.push('ยังไม่ได้จัดระดับชั้นความลับ (Classification)');
  }
  if (asset.qualityScore < 80) {
    blockers.push('คะแนนคุณภาพข้อมูลต่ำกว่าเกณฑ์ขั้นต่ำ 80%');
  }
  if (!asset.purposeOfUse.trim()) {
    blockers.push('ยังไม่ได้ระบุวัตถุประสงค์การแลกเปลี่ยนข้อมูล (Purpose of Use)');
  }
  if (asset.approvalStatus !== 'Approved') {
    blockers.push('สถานะการอนุมัติข้อมูลยังไม่สมบูรณ์ (Approval Pending/Draft)');
  }
  if (
    asset.containsPersonalData &&
    asset.privacyAssessmentStatus !== 'Completed (For DPO Review)'
  ) {
    blockers.push('ข้อมูลมีส่วนบุคคล ต้องผ่าน Privacy Assessment (For DPO Review) ก่อน');
  }

  return { allowed: blockers.length === 0, blockers };
}

export function canRoleActOnApproval(
  roleId: RoleId,
  step: ApprovalStep12
): { allowed: boolean; reason?: string } {
  const role = getRoleDefinition(roleId);
  const p = role.permissions;

  if (step === 'steward_review' && p.approveSteward) return { allowed: true };
  if (step === 'owner_review' && p.approveOwner) return { allowed: true };
  if (step === 'security_review' && p.approveSecurity) return { allowed: true };
  if (step === 'privacy_review' && p.approvePrivacy) return { allowed: true };
  if (step === 'legal_review' && p.approveLegal) return { allowed: true };
  if (step === 'executive_approval' && p.approveExecutive) return { allowed: true };
  // DGO or Steward can also advance newly submitted items into steward review
  if (step === 'submitted' && (p.approveSteward || roleId === 'dgo')) {
    return { allowed: true };
  }

  return {
    allowed: false,
    reason: `บทบาท "${role.nameEn}" ไม่มีสิทธิ์อนุมัติในขั้นตอน "${step}" (Least Privilege Control)`,
  };
}

export function nextApprovalStepForRequest(
  req: ApprovalRequest
): ApprovalStep12 {
  if (req.currentStep === 'submitted') return 'steward_review';
  if (req.currentStep === 'steward_review') return 'owner_review';
  if (req.currentStep === 'owner_review') {
    if (req.classification === 'RESTRICTED' || req.isExternal) {
      return 'security_review';
    }
    return 'approved';
  }
  if (req.currentStep === 'security_review') return 'privacy_review';
  if (req.currentStep === 'privacy_review') {
    return req.isExternal ? 'legal_review' : 'approved';
  }
  if (req.currentStep === 'legal_review') {
    return req.riskLevel === 'High' ? 'executive_approval' : 'approved';
  }
  if (req.currentStep === 'executive_approval') return 'approved';
  return 'completed';
}

export function applyApprovalAction(
  requests: ApprovalRequest[],
  auditLogs: AuditEvent[],
  requestId: string,
  action: 'approve' | 'reject' | 'return',
  actorName: string,
  roleId: RoleId,
  comment: string,
  timestampIso: string
): {
  ok: boolean;
  error?: string;
  requests: ApprovalRequest[];
  auditLogs: AuditEvent[];
} {
  const target = requests.find((r) => r.id === requestId);
  if (!target) {
    return { ok: false, error: 'ไม่พบคำขอที่ระบุ', requests, auditLogs };
  }
  if (target.status !== 'Pending') {
    return { ok: false, error: 'คำขอนี้ดำเนินการเสร็จสิ้นแล้ว', requests, auditLogs };
  }

  const permCheck = canRoleActOnApproval(roleId, target.currentStep);
  if (!permCheck.allowed) {
    return { ok: false, error: permCheck.reason, requests, auditLogs };
  }

  const nextStep: ApprovalStep12 =
    action === 'reject'
      ? 'rejected'
      : action === 'return'
        ? 'returned'
        : nextApprovalStepForRequest(target);

  const nextStatus: ApprovalRequest['status'] =
    action === 'reject'
      ? 'Rejected'
      : action === 'return'
        ? 'Returned'
        : nextStep === 'approved' || nextStep === 'completed'
          ? 'Approved'
          : 'Pending';

  const cleanComment =
    comment.trim() ||
    (action === 'approve'
      ? `อนุมัติขั้นตอน ${target.currentStep} (DEMO SIMULATION)`
      : action === 'return'
        ? 'ส่งกลับเพื่อเพิ่มเติมเอกสารและวัตถุประสงค์การใช้ข้อมูล'
        : 'ปฏิเสธคำขอเนื่องจากไม่เป็นไปตามนโยบายการจำแนกชั้นข้อมูล');

  const updatedRequests = requests.map((r) =>
    r.id === requestId
      ? {
          ...r,
          currentStep: nextStep,
          status: nextStatus,
          timeline: [
            ...r.timeline,
            {
              step: nextStep,
              actor: actorName,
              role: roleId,
              timestamp: timestampIso,
              comment: cleanComment,
            },
          ],
        }
      : r
  );

  const auditAction: AuditEvent['action'] =
    action === 'approve'
      ? 'Approval'
      : action === 'reject'
        ? 'Rejection'
        : 'Return for Revision';

  const newEvent: AuditEvent = {
    id: `DEMO-AUD-${Date.now().toString().slice(-6)}`,
    timestamp: timestampIso,
    user: actorName,
    role: roleId,
    organization: 'AMGOAL Prototype Environment',
    action: auditAction,
    module: 'Approval Queue',
    objectId: target.id,
    objectType: target.requestType,
    assetName: target.assetName,
    previousValue: `${target.currentStep} (${target.status})`,
    newValue: `${nextStep} (${nextStatus})`,
    reason: cleanComment,
    ipAddress: '10.240.18.42',
    sessionId: 'SESS-DEMO-9041',
    requestId: target.id,
    approvalId: `APR-${target.id}`,
    result: action === 'reject' ? 'BLOCKED' : 'SUCCESS',
    severity: target.riskLevel === 'High' ? 'High' : 'Medium',
  };

  return {
    ok: true,
    requests: updatedRequests,
    auditLogs: [newEvent, ...auditLogs],
  };
}

export function computeImpactAnalysis(
  startNodeId: string,
  nodes: LineageNodeItem[],
  edges: LineageEdgeItem[]
): {
  upstreamIds: string[];
  downstreamIds: string[];
  affectedApis: LineageNodeItem[];
  affectedDashboards: LineageNodeItem[];
  affectedConsumers: LineageNodeItem[];
  riskLevel: 'Low' | 'Medium' | 'High';
} {
  const downstreamSet = new Set<string>();
  const queueDown = [startNodeId];
  while (queueDown.length > 0) {
    const current = queueDown.shift()!;
    for (const edge of edges) {
      if (edge.from === current && !downstreamSet.has(edge.to)) {
        downstreamSet.add(edge.to);
        queueDown.push(edge.to);
      }
    }
  }

  const upstreamSet = new Set<string>();
  const queueUp = [startNodeId];
  while (queueUp.length > 0) {
    const current = queueUp.shift()!;
    for (const edge of edges) {
      if (edge.to === current && !upstreamSet.has(edge.from)) {
        upstreamSet.add(edge.from);
        queueUp.push(edge.from);
      }
    }
  }

  const downstreamNodes = nodes.filter((n) => downstreamSet.has(n.id));
  const affectedApis = downstreamNodes.filter((n) => n.nodeType === 'API');
  const affectedDashboards = downstreamNodes.filter((n) => n.nodeType === 'Dashboard');
  const affectedConsumers = downstreamNodes.filter(
    (n) => n.nodeType === 'User / Consumer' || n.nodeType === 'Data Sharing'
  );

  const hasRestricted = downstreamNodes.some((n) => n.classification === 'RESTRICTED');
  const riskLevel =
    hasRestricted || downstreamNodes.length >= 6
      ? 'High'
      : downstreamNodes.length >= 3
        ? 'Medium'
        : 'Low';

  return {
    upstreamIds: Array.from(upstreamSet),
    downstreamIds: Array.from(downstreamSet),
    affectedApis,
    affectedDashboards,
    affectedConsumers,
    riskLevel,
  };
}

export function generateGovernanceInsights(
  assets: DataAsset[],
  requests: ApprovalRequest[],
  apiCallsOverThreshold: number
): GovernanceInsight[] {
  const lowMetaAssets = assets.filter((a) => a.metadataCompleteness < 85);
  const unassignedOwners = assets.filter((a) => !a.owner || a.owner === 'Unassigned');
  const qualityIssueAssets = assets.filter((a) => a.qualityScore < 88);
  const retentionDue = assets.filter(
    (a) => a.retentionStatus === 'Retention Review' || a.retentionStatus === 'Expiring Soon'
  );
  const pendingReqs = requests.filter((r) => r.status === 'Pending');

  const insights: GovernanceInsight[] = [];

  if (lowMetaAssets.length > 0) {
    insights.push({
      id: 'INS-01',
      severity: 'High',
      title: 'Metadata completeness is below target (<85%)',
      description: `พบ ${lowMetaAssets.length} ชุดข้อมูลที่มีความครบถ้วนของ Metadata ต่ำกว่าเกณฑ์มาตรฐาน ISO/IEC 11179`,
      recommendedAction: 'มอบหมาย Data Steward ปรับปรุงคำอธิบาย Business & Technical Metadata',
      relatedAssetIds: lowMetaAssets.slice(0, 4).map((a) => a.id),
      responsibleRole: 'Data Steward',
      dueDate: '2026-12-15',
    });
  }

  if (unassignedOwners.length > 0) {
    insights.push({
      id: 'INS-02',
      severity: 'Critical',
      title: 'Data assets missing assigned Data Owner',
      description: `พบ ${unassignedOwners.length} ชุดข้อมูลที่ยังไม่ได้ระบุ Data Owner อย่างเป็นทางการ`,
      recommendedAction: 'เสนอคณะกรรมการธรรมาภิบาลข้อมูลแต่งตั้ง Data Owner ประจำโดเมน',
      relatedAssetIds: unassignedOwners.slice(0, 4).map((a) => a.id),
      responsibleRole: 'Data Governance Officer',
      dueDate: '2026-12-08',
    });
  }

  if (qualityIssueAssets.length > 0) {
    insights.push({
      id: 'INS-03',
      severity: 'High',
      title: 'Data quality score below analytical threshold',
      description: `มี ${qualityIssueAssets.length} ชุดข้อมูลที่คะแนนคุณภาพต่ำกว่า 88% ซึ่งอาจกระทบงานวิเคราะห์ข่าวกรอง`,
      recommendedAction: 'ตรวจสอบ Quality Issues และรัน Data Validation Pipeline ซ้ำ',
      relatedAssetIds: qualityIssueAssets.slice(0, 4).map((a) => a.id),
      responsibleRole: 'Data Steward',
      dueDate: '2026-12-10',
    });
  }

  if (pendingReqs.length > 0) {
    insights.push({
      id: 'INS-04',
      severity: 'Medium',
      title: `${pendingReqs.length} access & governance approvals pending`,
      description: 'มีคำขอเข้าถึงข้อมูล API และคำขอแลกเปลี่ยนข้อมูลระหว่างหน่วยงานรอการพิจารณาใน Inbox',
      recommendedAction: 'ตรวจสอบวัตถุประสงค์ ฐานกฎหมาย และลงนามอนุมัติตาม Role ใน Approval Queue',
      relatedAssetIds: pendingReqs.slice(0, 4).map((r) => r.assetId),
      responsibleRole: 'Data Owner / DPO / Security Officer',
      dueDate: '2026-12-03',
    });
  }

  if (retentionDue.length > 0) {
    insights.push({
      id: 'INS-05',
      severity: 'Medium',
      title: 'Data retention & disposal review required',
      description: `พบ ${retentionDue.length} ชุดข้อมูลที่ใกล้ครบกำหนดอายุการจัดเก็บหรืออยู่ในสถานะ Retention Review`,
      recommendedAction: 'ตรวจสอบ Legal Hold หรือดำเนินการ Archive/Disposal Certificate Simulation',
      relatedAssetIds: retentionDue.slice(0, 4).map((a) => a.id),
      responsibleRole: 'Data Custodian / Legal Officer',
      dueDate: '2026-12-20',
    });
  }

  if (apiCallsOverThreshold > 0) {
    insights.push({
      id: 'INS-06',
      severity: 'High',
      title: 'API rate threshold monitoring alert',
      description: `มี ${apiCallsOverThreshold} API Endpoints ที่มีปริมาณการใช้งานใกล้ถึงขีดจำกัด Rate Limit ที่กำหนดไว้`,
      recommendedAction: 'ทบทวนโควตา Consumer และตรวจสอบบันทึก Security Events',
      relatedAssetIds: ['DEMO-ASSET-001', 'DEMO-ASSET-003'],
      responsibleRole: 'API Administrator / Security Officer',
      dueDate: '2026-12-05',
    });
  }

  return insights;
}

export function maskFieldForDisplay(
  value: string,
  classification: ClassificationLevel,
  roleId: RoleId,
  unmaskAuthorized: boolean
): string {
  const role = getRoleDefinition(roleId);
  if (unmaskAuthorized && role.permissions.unmaskTokenizedPreview) {
    return value;
  }
  if (classification === 'PUBLIC') return value;
  if (value.length <= 6) return '***MASKED***';
  return `${value.slice(0, 5)}••••${value.slice(-3)}`;
}

export function exportRowsToCsv(
  headers: string[],
  rows: Array<Array<string | number | boolean>>
): string {
  const escapeCell = (cell: string | number | boolean) => {
    const str = String(cell ?? '');
    return `"${str.replace(/"/g, '""')}"`;
  };
  return [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\n');
}

export const QUALITY_6_DIMENSIONS: Array<{
  key: Exclude<QualityDimension7, 'integrity'>;
  labelTh: string;
  labelEn: string;
  descTh: string;
}> = [
  { key: 'accuracy', labelTh: 'ความถูกต้อง', labelEn: 'Accuracy', descTh: 'ข้อมูลตรงตามข้อเท็จจริงจากแหล่งอ้างอิง' },
  { key: 'completeness', labelTh: 'ความครบถ้วน', labelEn: 'Completeness', descTh: 'ฟิลด์บังคับไม่มีค่าว่าง (Null/Missing)' },
  { key: 'consistency', labelTh: 'ความสอดคล้อง', labelEn: 'Consistency', descTh: 'ข้อมูลตรงกันระหว่างระบบต้นทางและปลายทาง' },
  { key: 'validity', labelTh: 'ถูกต้องตามรูปแบบ', labelEn: 'Validity', descTh: 'เป็นไปตามโครงสร้าง วันที่ รหัสมาตรฐาน ISO' },
  { key: 'uniqueness', labelTh: 'ไม่ซ้ำซ้อน', labelEn: 'Uniqueness', descTh: 'ไม่มีรายการรหัสหลักซ้ำกัน (No Duplicates)' },
  { key: 'timeliness', labelTh: 'ความทันเวลา', labelEn: 'Timeliness', descTh: 'ปรับปรุงข้อมูลตรงตามกำหนด SLA ที่ตกลงไว้' },
];

export function computeQuality6Summary(assets: DataAsset[]): {
  overallAvg: number;
  dimensions: Array<{
    key: Exclude<QualityDimension7, 'integrity'>;
    labelTh: string;
    labelEn: string;
    descTh: string;
    score: number;
  }>;
} {
  const count = Math.max(1, assets.length);
  const dimensions = QUALITY_6_DIMENSIONS.map((d) => {
    const sum = assets.reduce((acc, a) => acc + (a.qualityBreakdown?.[d.key] ?? a.qualityScore), 0);
    return {
      ...d,
      score: Math.round((sum / count) * 10) / 10,
    };
  });
  const overallAvg =
    Math.round((dimensions.reduce((s, d) => s + d.score, 0) / dimensions.length) * 10) / 10;
  return { overallAvg, dimensions };
}

export function computeDatasetReviewMetrics(
  asset: DataAsset,
  referenceDateIso: string = '2026-11-29'
): {
  createdDate: string;
  lastReviewedDate: string;
  nextReviewDate: string;
  ageDays: number;
  daysSinceLastReview: number;
  daysUntilReview: number;
  reviewDue: boolean;
  totalUsages: number;
  monthlyUsageAvg: number;
  valueTier: 'คุ้มค่าสูงมาก' | 'คุ้มค่าปานกลาง' | 'ใช้งานน้อย — ควรทบทวน';
  reviewRecommendation: string;
} {
  const created = asset.createdDate ?? '2025-11-01';
  const lastRev = asset.lastReviewedDate ?? created;
  const refMs = Date.parse(referenceDateIso);
  const createdMs = Date.parse(created);
  const lastRevMs = Date.parse(lastRev);

  const ageDays = Math.max(1, Math.round((refMs - createdMs) / 86_400_000));
  const daysSinceLastReview = Math.max(0, Math.round((refMs - lastRevMs) / 86_400_000));
  const daysUntilReview = 365 - daysSinceLastReview;
  const reviewDue = daysUntilReview <= 30;

  const nextRevDateObj = new Date(lastRevMs + 365 * 86_400_000);
  const nextReviewDate = nextRevDateObj.toISOString().slice(0, 10);

  const totalUsages =
    asset.usageCount + (asset.apiCallsTotal ?? 0) + (asset.exportCountTotal ?? 0);
  const monthsActive = Math.max(1, ageDays / 30);
  const monthlyUsageAvg = Math.round(totalUsages / monthsActive);

  let valueTier: 'คุ้มค่าสูงมาก' | 'คุ้มค่าปานกลาง' | 'ใช้งานน้อย — ควรทบทวน' = 'คุ้มค่าปานกลาง';
  let reviewRecommendation = 'มีการใช้งานสม่ำเสมอ แนะนำคงสถานะและทบทวน Metadata ตามรอบ 1 ปี';
  if (monthlyUsageAvg >= 150) {
    valueTier = 'คุ้มค่าสูงมาก';
    reviewRecommendation = 'ข้อมูลสำคัญถูกเรียกใช้ต่อเนื่อง ควรจัดลำดับความสำคัญ SLA ระดับสูง';
  } else if (monthlyUsageAvg < 40) {
    valueTier = 'ใช้งานน้อย — ควรทบทวน';
    reviewRecommendation = 'ยอดใช้งานเฉลี่ยต่ำกว่าเกณฑ์ ควรทบทวนความจำเป็นหรือย้ายเข้าคลังเก็บ (Archive)';
  }

  return {
    createdDate: created,
    lastReviewedDate: lastRev,
    nextReviewDate,
    ageDays,
    daysSinceLastReview,
    daysUntilReview,
    reviewDue,
    totalUsages,
    monthlyUsageAvg,
    valueTier,
    reviewRecommendation,
  };
}

export const PLATFORM_HUBS: Array<{
  id: 'data.go.th' | 'gdcatalog.go.th' | 'dxc' | 'linkage_center' | 'thang_rath' | 'fatf';
  name: string;
  scope: 'ประเทศไทย' | 'สากล';
  description: string;
  requirementNote: string;
}> = [
  {
    id: 'data.go.th',
    name: 'data.go.th (Open Data กลาง)',
    scope: 'ประเทศไทย',
    description: 'ศูนย์กลางข้อมูลเปิดภาครัฐ (เฉพาะชุดข้อมูลสาธารณะ PUBLIC / สถิติรวม)',
    requirementNote: 'ต้องเป็นระดับ PUBLIC และไม่เปิดเผยข้อมูลส่วนบุคคล',
  },
  {
    id: 'gdcatalog.go.th',
    name: 'GD Catalog (บัญชีข้อมูลภาครัฐ DGA)',
    scope: 'ประเทศไทย',
    description: 'ระบบบัญชีข้อมูลภาครัฐตามมาตรฐานสำนักงานพัฒนารัฐบาลดิจิทัล (DGA)',
    requirementNote: 'ส่งเฉพาะคำอธิบาย Metadata และ Data Dictionary ตามมาตรฐาน DGA',
  },
  {
    id: 'dxc',
    name: 'DXC (ศูนย์แลกเปลี่ยนข้อมูลกระบวนการยุติธรรม)',
    scope: 'ประเทศไทย',
    description: 'แลกเปลี่ยนข้อมูลสนับสนุนการบังคับใช้กฎหมายและกระบวนการยุติธรรม',
    requirementNote: 'ต้องมี MOU + ยืนยัน mTLS และผ่าน DPO Review',
  },
  {
    id: 'linkage_center',
    name: 'Linkage Center (กรมการปกครอง)',
    scope: 'ประเทศไทย',
    description: 'เชื่อมโยงตรวจสอบข้อมูลทะเบียนราษฎรและตัวตนภาครัฐแบบปลอดภัย',
    requirementNote: 'จำกัดเฉพาะ Purpose Limitation + บันทึก Audit 100%',
  },
  {
    id: 'thang_rath',
    name: 'ทางรัฐ (Super App ภาครัฐ)',
    scope: 'ประเทศไทย',
    description: 'บริการข้อมูลสถิติ/แจ้งเตือนสาธารณะและบริการประชาชนผ่านแอปทางรัฐ',
    requirementNote: 'ต้องเป็นข้อมูลระดับ PUBLIC หรือ K-Anonymized เท่านั้น',
  },
  {
    id: 'fatf',
    name: 'FATF / Egmont Secure Web',
    scope: 'สากล',
    description: 'เครือข่ายแลกเปลี่ยนข่าวกรองทางการเงินระหว่างหน่วย FIU นานาชาติ',
    requirementNote: 'ต้องผ่าน Security, Legal และ Privacy Review ระดับสากล',
  },
];

export function checkPlatformEligibility(
  asset: DataAsset,
  hubId: 'data.go.th' | 'gdcatalog.go.th' | 'dxc' | 'linkage_center' | 'thang_rath' | 'fatf'
): { eligible: boolean; reason: string } {
  if (hubId === 'data.go.th' || hubId === 'thang_rath') {
    if (asset.classification !== 'PUBLIC' || asset.containsPersonalData) {
      return {
        eligible: false,
        reason: `แพลตฟอร์ม ${hubId} เผยแพร่ได้เฉพาะข้อมูล PUBLIC ที่ไม่มีข้อมูลส่วนบุคคล (ชุดนี้คือ ${asset.classification})`,
      };
    }
    return { eligible: true, reason: 'ผ่านเกณฑ์ข้อมูลเปิดเผยสาธารณะ' };
  }
  if (hubId === 'gdcatalog.go.th') {
    if (asset.metadataCompleteness < 80) {
      return { eligible: false, reason: 'ความครบถ้วนของ Metadata ต้อง >= 80% ตามเกณฑ์ DGA' };
    }
    return { eligible: true, reason: 'พร้อมส่งรายการบัญชี Metadata เข้า GD Catalog' };
  }
  if (asset.approvalStatus !== 'Approved') {
    return { eligible: false, reason: 'ชุดข้อมูลยังไม่ได้รับการอนุมัติครบขั้นตอน' };
  }
  return { eligible: true, reason: 'ผ่านเกณฑ์การแลกเปลี่ยนข้อมูลความมั่นคงปลอดภัยสูง' };
}

export function maskSandboxValue(
  value: string,
  classification: ClassificationLevel,
  roleId: RoleId,
  eyeOpen: boolean
): { display: string; masked: boolean; reason: string } {
  const role = getRoleDefinition(roleId);
  if (!eyeOpen) {
    if (classification === 'PUBLIC') {
      return { display: value, masked: false, reason: 'ข้อมูลเปิดเผย (PUBLIC)' };
    }
    if (value.length <= 5) {
      return { display: '•••••', masked: true, reason: 'ปิดตาซ่อนข้อมูลส่วนบุคคล' };
    }
    return {
      display: `${value.slice(0, 3)}••••••${value.slice(-2)}`,
      masked: true,
      reason: 'ปิดตาปกปิดข้อมูลตาม PDPA',
    };
  }
  if (classification === 'PUBLIC' || role.permissions.unmaskTokenizedPreview) {
    return { display: value, masked: false, reason: `เปิดดูข้อมูลจริงตามสิทธิ์ ${role.nameTh}` };
  }
  return {
    display: value.length <= 5 ? '•••••' : `${value.slice(0, 3)}••••••${value.slice(-2)}`,
    masked: true,
    reason: `บทบาท ${role.nameTh} ไม่มีสิทธิ์เปิดดูข้อมูล ${classification}`,
  };
}
