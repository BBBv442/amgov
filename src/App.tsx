/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, RotateCcw } from 'lucide-react';
import { ApiAuditView } from './components/ApiAuditView';
import { DocumentationView } from './components/DocumentationView';
import { LifecycleApprovalView } from './components/LifecycleApprovalView';
import { NodeGraphView } from './components/NodeGraphView';
import { OverviewView } from './components/OverviewView';
import { QualityPdpaView } from './components/QualityPdpaView';
import { Sidebar } from './components/Sidebar';
import {
  API_ENDPOINTS,
  INITIAL_APPROVAL_REQUESTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_DATASETS,
} from './data/amgoalData';
import type {
  ApiEndpoint,
  ApprovalRequest,
  AuditLogEntry,
  DatasetRecord,
  LifecycleStage,
  NavTab,
  UserRole,
} from './types/governance';
import {
  ROLE_LABELS,
  advanceDatasetLifecycle,
  processApprovalDecision,
  runDatasetQualityAudit,
} from './utils/governanceLogic';

const STORAGE_KEY = 'amgoal_governance_state_v1';

interface PersistedState {
  datasets: DatasetRecord[];
  requests: ApprovalRequest[];
  endpoints: ApiEndpoint[];
  auditLogs: AuditLogEntry[];
  role: UserRole;
}

const TAB_TITLES: Record<NavTab, string> = {
  overview: 'ภาพรวมธรรมาภิบาลข้อมูล',
  lineage: 'Node Graph การใช้ข้อมูล',
  quality: 'คุณภาพข้อมูลและ PDPA',
  lifecycle: 'วงจรชีวิตและการอนุมัติ',
  'api-audit': 'API Security & Audit Trail',
  docs: 'เอกสารประกอบการใช้งาน',
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (
        Array.isArray(parsed.datasets) &&
        Array.isArray(parsed.requests) &&
        Array.isArray(parsed.endpoints) &&
        Array.isArray(parsed.auditLogs) &&
        parsed.role
      ) {
        return {
          datasets: parsed.datasets,
          requests: parsed.requests,
          endpoints: parsed.endpoints,
          auditLogs: parsed.auditLogs,
          role: parsed.role,
        };
      }
    }
  } catch {
    // Fallback to clean seed data if localStorage is unavailable or malformed
  }
  return {
    datasets: INITIAL_DATASETS,
    requests: INITIAL_APPROVAL_REQUESTS,
    endpoints: API_ENDPOINTS,
    auditLogs: INITIAL_AUDIT_LOGS,
    role: 'steward',
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [state]);

  const showNotice = (msg: string) => {
    setNotice(msg);
  };

  const pendingCount = state.requests.filter((r) => r.status === 'pending').length;
  const actorLabel = ROLE_LABELS[state.role].titleTh;
  const actorName =
    state.role === 'dpo'
      ? 'คุณนภัสสร เศรษฐภักดี'
      : state.role === 'steward'
        ? 'คุณสมชาย วัฒนากูล'
        : 'คุณธนากร พิทักษ์ธรรม';

  const handleApproveRequest = (requestId: string, note: string) => {
    const now = new Date().toISOString();
    const res = processApprovalDecision(
      state.requests,
      state.auditLogs,
      requestId,
      'approved',
      actorName,
      actorLabel,
      note,
      now
    );
    setState((prev) => ({
      ...prev,
      requests: res.requests,
      auditLogs: res.auditLogs,
    }));
    showNotice(`อนุมัติคำขอ ${requestId} และบันทึกใน Audit Trail เรียบร้อยแล้ว`);
  };

  const handleRejectRequest = (requestId: string, note: string) => {
    const now = new Date().toISOString();
    const res = processApprovalDecision(
      state.requests,
      state.auditLogs,
      requestId,
      'rejected',
      actorName,
      actorLabel,
      note,
      now
    );
    setState((prev) => ({
      ...prev,
      requests: res.requests,
      auditLogs: res.auditLogs,
    }));
    showNotice(`ส่งกลับแก้ไขคำขอ ${requestId} และบันทึกใน Audit Trail เรียบร้อยแล้ว`);
  };

  const handleMoveLifecycle = (
    datasetId: string,
    targetStage: LifecycleStage
  ) => {
    const now = new Date().toISOString();
    const res = advanceDatasetLifecycle(
      state.datasets,
      state.auditLogs,
      datasetId,
      targetStage,
      actorName,
      actorLabel,
      now
    );
    setState((prev) => ({
      ...prev,
      datasets: res.datasets,
      auditLogs: res.auditLogs,
    }));
    showNotice(`อัปเดตระยะวงจรชีวิตของชุดข้อมูล ${datasetId} เรียบร้อยแล้ว`);
  };

  const handleRunQualityAudit = (datasetId: string) => {
    const now = new Date().toISOString();
    const res = runDatasetQualityAudit(
      state.datasets,
      state.auditLogs,
      datasetId,
      actorName,
      actorLabel,
      now
    );
    setState((prev) => ({
      ...prev,
      datasets: res.datasets,
      auditLogs: res.auditLogs,
    }));
    showNotice(
      `ตรวจสอบคุณภาพข้อมูล ${datasetId} สำเร็จ — คะแนนเฉลี่ยล่าสุด ${res.updatedScore.toFixed(1)}%`
    );
  };

  const handleSimulateApiCall = (endpointId: string) => {
    const ep = state.endpoints.find((item) => item.id === endpointId);
    if (!ep) return;
    const now = new Date().toISOString();
    const newAudit: AuditLogEntry = {
      id: `AUD-${Date.now().toString().slice(-6)}`,
      timestamp: now,
      actor: actorName,
      actorRole: actorLabel,
      actionType: 'API_QUERY',
      targetName: `${ep.method} ${ep.path}`,
      channel: 'api',
      securityMethod: ep.securityProtocol,
      pdpaPolicyApplied: ep.pdpaFilter,
      result: ep.status === 'restricted' ? 'MASKED' : 'SUCCESS',
      detail: `จำลองการเรียกใช้ ${ep.path} (Scope: ${ep.authScope}) สำเร็จภายใน ${ep.avgLatencyMs}ms`,
    };

    setState((prev) => ({
      ...prev,
      endpoints: prev.endpoints.map((item) =>
        item.id === endpointId
          ? { ...item, callsToday: item.callsToday + 1 }
          : item
      ),
      auditLogs: [newAudit, ...prev.auditLogs],
    }));
    showNotice(`จำลองเรียกใช้ ${ep.path} และบันทึก Audit Trail (${newAudit.id}) สำเร็จ`);
  };

  const handleResetDemo = () => {
    const fresh: PersistedState = {
      datasets: INITIAL_DATASETS,
      requests: INITIAL_APPROVAL_REQUESTS,
      endpoints: API_ENDPOINTS,
      auditLogs: INITIAL_AUDIT_LOGS,
      role: 'steward',
    };
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showNotice('รีเซ็ตข้อมูลสาธิต AMGOAL กลับสู่ค่าเริ่มต้นแล้ว');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        role={state.role}
        onChangeRole={(role) => setState((prev) => ({ ...prev, role }))}
        pendingCount={pendingCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar Contract: Breadcrumb on left + Single Action on right */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="เปิดเมนูนำทาง"
              className="rounded-md border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden font-semibold text-slate-500 whitespace-nowrap sm:inline">
                สำนักงาน ปปง. / AMGOAL
              </span>
              <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                /
              </span>
              <span className="truncate font-semibold text-slate-900">
                {TAB_TITLES[activeTab]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden text-xs text-slate-500 md:inline whitespace-nowrap">
              {actorLabel}
            </span>
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>รีเซ็ตข้อมูลสาธิต</span>
            </button>
          </div>
        </header>

        {/* Inline Action Feedback Banner */}
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-4 border-b border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900 sm:px-8"
          >
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950 whitespace-nowrap shrink-0"
            >
              ปิดข้อความ
            </button>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {activeTab === 'overview' && (
            <OverviewView
              datasets={state.datasets}
              requests={state.requests}
              endpoints={state.endpoints}
              auditLogs={state.auditLogs}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'lineage' && <NodeGraphView />}

          {activeTab === 'quality' && (
            <QualityPdpaView
              datasets={state.datasets}
              role={state.role}
              onRunQualityAudit={handleRunQualityAudit}
            />
          )}

          {activeTab === 'lifecycle' && (
            <LifecycleApprovalView
              datasets={state.datasets}
              requests={state.requests}
              onApproveRequest={handleApproveRequest}
              onRejectRequest={handleRejectRequest}
              onMoveLifecycle={handleMoveLifecycle}
            />
          )}

          {activeTab === 'api-audit' && (
            <ApiAuditView
              endpoints={state.endpoints}
              auditLogs={state.auditLogs}
              onSimulateApiCall={handleSimulateApiCall}
            />
          )}

          {activeTab === 'docs' && <DocumentationView />}
        </main>
      </div>
    </div>
  );
}
