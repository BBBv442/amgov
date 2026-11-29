import { useState } from 'react';
import { Check, XCircle } from 'lucide-react';
import type {
  ApprovalRequest,
  DatasetRecord,
  LifecycleStage,
} from '../types/governance';
import { LIFECYCLE_LABELS, LIFECYCLE_ORDER } from '../utils/governanceLogic';

interface LifecycleApprovalViewProps {
  datasets: DatasetRecord[];
  requests: ApprovalRequest[];
  onApproveRequest: (requestId: string, note: string) => void;
  onRejectRequest: (requestId: string, note: string) => void;
  onMoveLifecycle: (datasetId: string, targetStage: LifecycleStage) => void;
}

export function LifecycleApprovalView({
  datasets,
  requests,
  onApproveRequest,
  onRejectRequest,
  onMoveLifecycle,
}: LifecycleApprovalViewProps) {
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'pending' | 'approved' | 'rejected'
  >('all');
  const [notesByReq, setNotesByReq] = useState<Record<string, string>>({});

  const filteredRequests =
    statusFilter === 'all'
      ? requests
      : requests.filter((r) => r.status === statusFilter);

  const pendingCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className="space-y-8">
      {/* 5-Stage Lifecycle Pipeline */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="border-b border-slate-100 pb-4">
          <h1 className="text-xl font-bold text-slate-900">
            วงจรชีวิตข้อมูลและกระบวนการอนุมัติ (Data Lifecycle & Approval Workflow)
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            กำกับดูแลชุดข้อมูลตั้งแต่การนำเข้า การตรวจคุณภาพและ PDPA การอนุมัติโดย Data Steward และ DPO จนถึงการทำลายเมื่อครบอายุความ
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-5">
          {LIFECYCLE_ORDER.map((stage) => {
            const stageDatasets = datasets.filter(
              (d) => d.lifecycleStage === stage
            );
            return (
              <div
                key={stage}
                className="flex flex-col justify-between rounded-md border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-900">
                    {LIFECYCLE_LABELS[stage]}
                  </div>
                  <div className="mt-1 font-mono text-xs tabular-nums text-slate-500">
                    {stageDatasets.length} ชุดข้อมูล
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  {stageDatasets.length === 0 ? (
                    <div className="text-[11px] text-slate-400">
                      ไม่มีชุดข้อมูลในระยะนี้
                    </div>
                  ) : (
                    stageDatasets.map((ds) => (
                      <div
                        key={ds.id}
                        className="rounded border border-slate-200 bg-white p-2 text-xs"
                      >
                        <div className="font-mono text-[11px] font-semibold text-slate-900">
                          {ds.code}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-600 line-clamp-2">
                          {ds.nameTh}
                        </div>
                        <div className="mt-2">
                          <label
                            htmlFor={`stage-select-${ds.id}`}
                            className="sr-only"
                          >
                            เปลี่ยนระยะวงจรชีวิตของ {ds.nameTh}
                          </label>
                          <select
                            id={`stage-select-${ds.id}`}
                            value={ds.lifecycleStage}
                            onChange={(e) =>
                              onMoveLifecycle(
                                ds.id,
                                e.target.value as LifecycleStage
                              )
                            }
                            className="w-full rounded border border-slate-200 bg-slate-50 px-1.5 py-1 text-[11px] text-slate-700 focus:border-slate-900 focus:outline-none"
                          >
                            {LIFECYCLE_ORDER.map((opt) => (
                              <option key={opt} value={opt}>
                                {LIFECYCLE_LABELS[opt]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pending & Historical Approval Queue */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              คิวคำขออนุมัติการเข้าถึงและแลกเปลี่ยนข้อมูล ({pendingCount} รออนุมัติ)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              ทุกการอนุมัติหรือปฏิเสธจะถูกบันทึกลงใน Immutable Audit Trail ทันที
            </p>
          </div>

          <div
            role="group"
            aria-label="กรองสถานะคำขออนุมัติ"
            className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1"
          >
            {(
              [
                { id: 'all', label: 'ทั้งหมด' },
                { id: 'pending', label: 'รออนุมัติ' },
                { id: 'approved', label: 'อนุมัติแล้ว' },
                { id: 'rejected', label: 'ส่งกลับ/ปฏิเสธ' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                aria-pressed={statusFilter === tab.id}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="rounded-md border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              ไม่พบคำขออนุมัติในสถานะที่เลือก
            </div>
          ) : (
            filteredRequests.map((req) => (
              <article
                key={req.id}
                className="rounded-md border border-slate-200 bg-slate-50/40 p-5"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900">
                        {req.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{req.organizationType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono uppercase">{req.channel}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {new Date(req.requestedAt).toLocaleString('th-TH')}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-slate-900">
                      {req.datasetName} — {req.requesterOrg}
                    </h3>
                    <div className="mt-0.5 text-xs text-slate-600">
                      ผู้ยื่นคำขอ: {req.requesterName}
                    </div>
                  </div>

                  <div className="shrink-0 text-xs font-semibold">
                    {req.status === 'pending' && (
                      <span className="text-amber-700">สถานะ: รออนุมัติ (Pending)</span>
                    )}
                    {req.status === 'approved' && (
                      <span className="text-emerald-700">สถานะ: อนุมัติแล้ว (Approved)</span>
                    )}
                    {req.status === 'rejected' && (
                      <span className="text-red-700">สถานะ: ปฏิเสธ/ส่งกลับ (Rejected)</span>
                    )}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
                  <div>
                    <span className="font-medium text-slate-500">วัตถุประสงค์การใช้ข้อมูล:</span>
                    <p className="mt-1 leading-relaxed text-slate-800">
                      {req.purpose}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-slate-500">ฐานกฎหมายและ PDPA:</span>
                    <p className="mt-1 leading-relaxed text-slate-800">
                      {req.pdpaLegalBasis}
                    </p>
                  </div>
                </div>

                {req.status === 'pending' ? (
                  <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center">
                    <label htmlFor={`note-${req.id}`} className="sr-only">
                      บันทึกความเห็นผู้อนุมัติสำหรับ {req.id}
                    </label>
                    <input
                      id={`note-${req.id}`}
                      type="text"
                      value={notesByReq[req.id] ?? ''}
                      onChange={(e) =>
                        setNotesByReq((prev) => ({
                          ...prev,
                          [req.id]: e.target.value,
                        }))
                      }
                      placeholder="ระบุความเห็น / เงื่อนไข PDPA ประกอบการอนุมัติ (ถ้ามี)"
                      className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onApproveRequest(req.id, notesByReq[req.id] ?? '')
                        }
                        aria-label={`อนุมัติคำขอ ${req.id}`}
                        className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>อนุมัติคำขอ</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onRejectRequest(req.id, notesByReq[req.id] ?? '')
                        }
                        aria-label={`ส่งกลับคำขอ ${req.id}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-red-300 bg-white px-3.5 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-50 whitespace-nowrap shrink-0"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>ส่งกลับแก้ไข</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 border-t border-slate-200 pt-3 text-xs text-slate-600">
                    <span className="font-medium text-slate-800">
                      ผู้พิจารณา: {req.reviewedBy}
                    </span>{' '}
                    · ความเห็น: {req.reviewNote}
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
