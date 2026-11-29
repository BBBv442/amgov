import { ArrowRight } from 'lucide-react';
import { INTERNATIONAL_BENCHMARKS } from '../data/amgoalData';
import type {
  ApiEndpoint,
  ApprovalRequest,
  AuditLogEntry,
  DatasetRecord,
  NavTab,
} from '../types/governance';
import {
  LIFECYCLE_LABELS,
  LIFECYCLE_ORDER,
  computeOverallQualityScore,
} from '../utils/governanceLogic';

interface OverviewViewProps {
  datasets: DatasetRecord[];
  requests: ApprovalRequest[];
  endpoints: ApiEndpoint[];
  auditLogs: AuditLogEntry[];
  onNavigate: (tab: NavTab) => void;
}

export function OverviewView({
  datasets,
  requests,
  endpoints,
  auditLogs,
  onNavigate,
}: OverviewViewProps) {
  const avgQuality =
    datasets.reduce(
      (sum, ds) => sum + computeOverallQualityScore(ds.qualityDimensions),
      0
    ) / Math.max(1, datasets.length);

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const totalApiCallsToday = endpoints.reduce((sum, ep) => sum + ep.callsToday, 0);
  const totalRecords = datasets.reduce((sum, ds) => sum + ds.recordCount, 0);

  return (
    <div className="space-y-8">
      {/* Executive Header Strip */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="text-xs font-medium text-slate-500">
              AMLO Enterprise Data Governance · FATF · FIU Best Practices · PDPA
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              ศูนย์กำกับดูแลและแลกเปลี่ยนข้อมูลทางการเงิน (AMGOAL)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              บริหารจัดการข้อมูลข่าวกรองทางการเงินของสำนักงาน ปปง. ตลอดวงจรชีวิตข้อมูล
              ตั้งแต่การรับรายงานจากธนาคารและผู้ประกอบธุรกิจสินทรัพย์ดิจิทัล
              การตรวจคุณภาพ 6 มิติ การคุ้มครองข้อมูลส่วนบุคคลตาม พ.ร.บ. PDPA
              จนถึงการเชื่อมต่อ API ความปลอดภัยสูงและการตรวจสอบย้อนกลับทุกขั้นตอน
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('lineage')}
              className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <span>เปิด Node Graph การใช้ข้อมูล</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('docs')}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span>คู่มือและเอกสารระบบ</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label="ตัวชี้วัดหลักธรรมาภิบาลข้อมูล">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium text-slate-500">
              คะแนนคุณภาพข้อมูลเฉลี่ย (6 มิติ)
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-slate-900">
              {avgQuality.toFixed(1)}%
            </div>
            <div className="mt-2 text-xs text-emerald-700">
              ผ่านเกณฑ์มาตรฐาน FATF R.29 · {datasets.length} ชุดข้อมูลหลัก
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium text-slate-500">
              คำขอใช้ข้อมูลรออนุมัติ (Steward / DPO)
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-slate-900">
              {pendingCount}
            </div>
            <div className="mt-2 text-xs text-amber-700">
              รอตรวจสอบฐานกฎหมาย PDPA ม.24 / ม.26
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium text-slate-500">
              การเรียกใช้ API ความปลอดภัยสูงวันนี้
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-slate-900">
              {totalApiCallsToday.toLocaleString('en-US')}
            </div>
            <div className="mt-2 text-xs text-slate-600">
              mTLS 1.3 + OAuth 2.0 FAPI · {endpoints.length} Endpoints
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium text-slate-500">
              ปริมาณระเบียนข้อมูลภายใต้การกำกับ
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-slate-900">
              {(totalRecords / 1000000).toFixed(2)}M
            </div>
            <div className="mt-2 text-xs text-slate-600">
              {auditLogs.length} บันทึก Audit Trail ล่าสุดในระบบ
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle Distribution + Consumption Channels Summary */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                สถานะชุดข้อมูลตามวงจรชีวิตข้อมูล (Data Lifecycle)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                จำแนกชุดข้อมูลสำคัญของสำนักงาน ปปง. ใน 5 ระยะการกำกับดูแล
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('lifecycle')}
              className="text-xs font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              จัดการวงจรชีวิตข้อมูล
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">ชุดข้อมูล</th>
                  <th className="py-2.5 pr-4">ชั้นความลับ</th>
                  <th className="py-2.5 pr-4">ระยะวงจรชีวิต</th>
                  <th className="py-2.5 text-right">คุณภาพ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {datasets.map((ds) => {
                  const score = computeOverallQualityScore(ds.qualityDimensions);
                  const stageIndex = LIFECYCLE_ORDER.indexOf(ds.lifecycleStage) + 1;
                  return (
                    <tr key={ds.id} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4">
                        <div className="font-medium text-slate-900">{ds.nameTh}</div>
                        <div className="mt-0.5 font-mono text-xs text-slate-500">
                          {ds.code} · {ds.ownerDept}
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-700 whitespace-nowrap">
                        {ds.classification}
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-700">
                        <span className="font-mono text-slate-500">[{stageIndex}/5]</span>{' '}
                        {LIFECYCLE_LABELS[ds.lifecycleStage].replace(/^\d+\.\s*/, '')}
                      </td>
                      <td className="py-3 text-right font-mono text-sm font-medium tabular-nums text-slate-900">
                        {score.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Immutable Audit Logs */}
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                บันทึกการตรวจสอบย้อนกลับล่าสุด
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Immutable Audit Trail
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('api-audit')}
              className="text-xs font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              ดูทั้งหมด
            </button>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {auditLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium text-slate-700">
                    {log.actionType}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      log.result === 'SUCCESS'
                        ? 'text-emerald-700'
                        : log.result === 'MASKED'
                          ? 'text-amber-700'
                          : 'text-red-700'
                    }`}
                  >
                    {log.result}
                  </span>
                </div>
                <div className="mt-1 text-sm font-medium text-slate-900">
                  {log.targetName}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {log.actor} · {log.pdpaPolicyApplied}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* International Standards & PDPA Benchmark Table */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            ความสอดคล้องตามมาตรฐานสากล FATF, FIU Best Practices และกฎหมาย PDPA
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            เปรียบเทียบข้อกำหนดระหว่างประเทศและกฎหมายไทยกับการออกแบบกลไกควบคุมในระบบ AMGOAL
          </p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">มาตรฐาน / กฎหมาย</th>
                <th className="py-2.5 pr-4">สาระสำคัญ</th>
                <th className="py-2.5">การบังคับใช้ในระบบ AMGOAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INTERNATIONAL_BENCHMARKS.map((row) => (
                <tr key={row.standard} className="align-top">
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                    {row.standard}
                  </td>
                  <td className="py-3 pr-4 text-xs leading-relaxed text-slate-700">
                    {row.scopeTh}
                  </td>
                  <td className="py-3 text-xs leading-relaxed text-slate-700">
                    {row.amgoalImplementation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
