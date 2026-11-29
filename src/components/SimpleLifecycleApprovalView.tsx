import { useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAmgoal } from '../context/AmgoalContext';
import {
  canRoleActOnApproval,
  computeDatasetReviewMetrics,
} from '../utils/amgoalEngine';

const MILESTONE_STEPS = [
  { key: 'create', step: '1. เริ่มสร้าง & รับข้อมูล', desc: 'นำเข้าจากระบบต้นทางและลงทะเบียน Metadata' },
  { key: 'validate', step: '2. ตรวจคุณภาพ & PDPA', desc: 'ผ่านเกณฑ์ 6 มิติและ Masking ข้อมูลบุคคล' },
  { key: 'serve', step: '3. เผยแพร่ API / Export', desc: 'ให้บริการหน่วยงานและผู้วิเคราะห์ตามสิทธิ์' },
  { key: 'review1y', step: '4. ทบทวนครบรอบ 1 ปี', desc: 'ประเมินความคุ้มค่าและอายุความทุก 365 วัน' },
  { key: 'archive', step: '5. คงไว้ / Archive / ทำลาย', desc: 'ขยายอายุใช้งานต่อหรือทำลายตามระเบียบ' },
];

export function SimpleLifecycleApprovalView() {
  const { state, handleApprovalDecision, setRole, markDatasetReviewed } = useAmgoal();
  const [selectedAssetId, setSelectedAssetId] = useState<string>(state.assets[0]?.id ?? 'DEMO-ASSET-001');

  const selectedAsset =
    state.assets.find((a) => a.id === selectedAssetId) ?? state.assets[0];
  const metrics = useMemo(
    () => computeDatasetReviewMetrics(selectedAsset, '2026-11-29'),
    [selectedAsset]
  );

  const reviewDueAssets = useMemo(
    () =>
      state.assets
        .map((a) => ({ asset: a, m: computeDatasetReviewMetrics(a, '2026-11-29') }))
        .filter((x) => x.m.reviewDue),
    [state.assets]
  );

  // Determine active milestone index (0..4)
  const activeMilestoneIndex =
    selectedAsset.lifecycleStage === 'archiving' || selectedAsset.lifecycleStage === 'disposal'
      ? 4
      : metrics.reviewDue
        ? 3
        : selectedAsset.approvalStatus === 'Approved'
          ? 2
          : 1;

  const yearProgressPct = Math.min(100, Math.round((metrics.daysSinceLastReview / 365) * 100));
  const requests = state.approvals.slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-[#14243A]">
          วงจรชีวิตข้อมูล (Milestone 1 ปี & ความคุ้มค่า) & การอนุมัติคำขอ
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          ติดตามอายุข้อมูลตั้งแต่เริ่มสร้างจนถึงรอบทบทวน 1 ปี (365 วัน) พร้อมประเมินความถี่และความคุ้มค่าของการใช้งานจริงก่อนอนุมัติหรือทบทวน
        </p>
      </div>

      {/* Req #8: Motion Graphic Milestone + 1-Year Review & Data Value ROI */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#14243A]">
              <CalendarClock className="h-5 w-5 text-[#2563EB]" />
              Motion Graphic Milestone · รอบทบทวน 1 ปี & ความคุ้มค่าข้อมูล
            </h2>
            <p className="text-xs text-slate-500">
              พบ {reviewDueAssets.length} ชุดข้อมูลที่ใกล้ครบหรือเลยกำหนดทบทวนรอบ 1 ปี (365 วัน)
            </p>
          </div>
          <select
            value={selectedAsset.id}
            onChange={(e) => setSelectedAssetId(e.target.value)}
            aria-label="เลือกชุดข้อมูลเพื่อดูวงจรชีวิตและความคุ้มค่า"
            className="w-full max-w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#14243A] md:w-auto md:max-w-md"
          >
            {state.assets.map((a) => {
              const m = computeDatasetReviewMetrics(a, '2026-11-29');
              return (
                <option key={a.id} value={a.id}>
                  {a.id} — {a.thaiName.slice(0, 32)} ({m.reviewDue ? 'ครบกำหนดทบทวน 1 ปี' : `อีก ${m.daysUntilReview} วัน`})
                </option>
              );
            })}
          </select>
        </div>

        {/* Animated 5-Milestone Rail */}
        <div className="relative pt-2">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            {MILESTONE_STEPS.map((ms, idx) => {
              const passed = idx < activeMilestoneIndex;
              const current = idx === activeMilestoneIndex;
              return (
                <motion.div
                  key={ms.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.07 }}
                  className={`relative rounded-lg border p-3.5 ${
                    current
                      ? 'border-[#2563EB] bg-blue-50/80 ring-2 ring-[#2563EB]/20'
                      : passed
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold ${
                        current ? 'text-[#2563EB]' : passed ? 'text-emerald-700' : 'text-slate-600'
                      }`}
                    >
                      {ms.step}
                    </span>
                    {passed ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : current ? (
                      <motion.span
                        animate={{ scale: [1, 1.25, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#2563EB]"
                      />
                    ) : null}
                  </div>
                  <div className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{ms.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 1-Year Timeline Meter + Data Value / ROI Analysis */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Left: 1-Year Review Clock */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#14243A]">
                ระยะเวลาตั้งแต่เริ่มสร้างถึงกำหนดทบทวน (1 ปี / 365 วัน)
              </div>
              <span
                className={`font-mono text-xs font-bold ${
                  metrics.reviewDue ? 'text-amber-700' : 'text-emerald-700'
                }`}
              >
                {metrics.daysUntilReview <= 0
                  ? `เลยกำหนด ${Math.abs(metrics.daysUntilReview)} วัน`
                  : `เหลือ ${metrics.daysUntilReview} วัน`}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <div className="text-slate-500">วันที่เริ่มสร้างข้อมูล</div>
                <div className="mt-0.5 font-mono font-bold text-[#14243A]">{metrics.createdDate}</div>
                <div className="text-[11px] text-slate-500">อายุรวม {metrics.ageDays} วัน</div>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <div className="text-slate-500">ทบทวนครั้งล่าสุด</div>
                <div className="mt-0.5 font-mono font-bold text-[#14243A]">{metrics.lastReviewedDate}</div>
                <div className="text-[11px] text-slate-500">ผ่านมา {metrics.daysSinceLastReview} วัน</div>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <div className="text-slate-500">กำหนดทบทวน 1 ปี</div>
                <div className="mt-0.5 font-mono font-bold text-[#2563EB]">{metrics.nextReviewDate}</div>
                <div className="text-[11px] text-slate-500">รอบมาตรฐาน 365 วัน</div>
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-[11px] text-slate-600">
                <span>ความคืบหน้ารอบอายุ 1 ปี</span>
                <span className="font-mono font-bold tabular-nums">{yearProgressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  key={selectedAsset.id + metrics.lastReviewedDate}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: yearProgressPct / 100 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className={`h-full rounded-full ${
                    metrics.reviewDue ? 'bg-amber-500' : 'bg-[#2563EB]'
                  }`}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => markDatasetReviewed(selectedAsset.id)}
                className="inline-flex items-center gap-1.5 rounded bg-[#14243A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <ClipboardCheck className="h-4 w-4" />
                บันทึกผลการทบทวนรอบ 1 ปี
              </button>
            </div>
          </div>

          {/* Right: Data Value & Frequency ROI */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-[#14243A]">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                ความคุ้มค่าและความถี่ในการใช้งานตลอดอายุข้อมูล
              </div>
              <span
                className={`font-mono text-xs font-bold ${
                  metrics.valueTier === 'คุ้มค่าสูงมาก'
                    ? 'text-emerald-700'
                    : metrics.valueTier === 'คุ้มค่าปานกลาง'
                      ? 'text-[#2563EB]'
                      : 'text-amber-700'
                }`}
              >
                {metrics.valueTier}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <div className="text-slate-500">ยอดใช้งานสะสม</div>
                <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#14243A]">
                  {metrics.totalUsages.toLocaleString()}
                </div>
                <div className="text-[11px] text-slate-500">ครั้งตั้งแต่สร้าง</div>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <div className="text-slate-500">ความถี่เฉลี่ย/เดือน</div>
                <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#2563EB]">
                  {metrics.monthlyUsageAvg.toLocaleString()}
                </div>
                <div className="text-[11px] text-slate-500">ครั้ง / เดือน</div>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <div className="text-slate-500">สัดส่วน API vs Export</div>
                <div className="mt-0.5 font-mono text-xs font-bold tabular-nums text-[#0F766E]">
                  {(selectedAsset.apiCallsTotal ?? 0).toLocaleString()} / {(selectedAsset.exportCountTotal ?? 0).toLocaleString()}
                </div>
                <div className="text-[11px] text-slate-500">API / Export</div>
              </div>
            </div>

            <div className="rounded border border-slate-200 bg-white p-3 text-xs text-slate-700">
              <span className="font-bold text-[#14243A]">ข้อเสนอแนะสำหรับการทบทวน: </span>
              {metrics.reviewRecommendation}
            </div>
          </div>
        </div>
      </div>

      {/* Approval List */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#14243A]">รายการคำขออนุมัติล่าสุด</h2>
          <div className="text-xs text-slate-500">
            * ระบบตรวจสอบสิทธิ์ตามบทบาท: หากปุ่มอนุมัติกดไม่ได้ สามารถกดปุ่ม "สลับเป็นผู้มีสิทธิ์" ในแต่ละรายการได้ทันที
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {requests.map((req) => {
            const perm = canRoleActOnApproval(state.role, req.currentStep);
            return (
              <div
                key={req.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-slate-200 p-4 text-sm"
              >
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="font-bold text-[#14243A]">{req.id}</span>
                    <span>·</span>
                    <span className="text-[#2563EB]">{req.requestType}</span>
                    <span>·</span>
                    <span
                      className={
                        req.status === 'Pending'
                          ? 'font-bold text-amber-700'
                          : req.status === 'Approved'
                            ? 'font-bold text-emerald-700'
                            : 'font-bold text-red-700'
                      }
                    >
                      {req.status} ({req.currentStep})
                    </span>
                  </div>
                  <div className="mt-1 font-bold text-slate-900">{req.assetName}</div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    ผู้ขอ: {req.organization} · ชั้นความลับ: {req.classification}
                  </div>
                </div>

                {req.status === 'Pending' && (
                  <div className="flex flex-wrap items-center gap-2">
                    {!perm.allowed && (
                      <button
                        type="button"
                        onClick={() => setRole(req.approverRole)}
                        className="rounded border border-blue-300 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-blue-100"
                      >
                        สลับเป็น {req.approverRole} เพื่ออนุมัติ
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={!perm.allowed}
                      onClick={() => handleApprovalDecision(req.id, 'approve', 'อนุมัติในโหมดสาธิต')}
                      className="inline-flex items-center gap-1 rounded bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      อนุมัติ
                    </button>
                    <button
                      type="button"
                      disabled={!perm.allowed}
                      onClick={() => handleApprovalDecision(req.id, 'return', 'ส่งกลับเพื่อเพิ่มเติมข้อมูล')}
                      className="inline-flex items-center gap-1 rounded border border-amber-400 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      ส่งกลับ
                    </button>
                    <button
                      type="button"
                      disabled={!perm.allowed}
                      onClick={() => handleApprovalDecision(req.id, 'reject', 'ไม่อนุมัติคำขอ')}
                      className="inline-flex items-center gap-1 rounded bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      ไม่อนุมัติ
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
