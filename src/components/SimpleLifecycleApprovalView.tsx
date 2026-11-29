import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useAmgoal } from '../context/AmgoalContext';
import { canRoleActOnApproval } from '../utils/amgoalEngine';

const SIMPLE_STAGES = [
  { step: '1. รับข้อมูลเข้า', desc: 'รับข้อมูลจากสถาบันการเงิน/หน่วยงานรัฐผ่านช่องทางเข้ารหัส' },
  { step: '2. ตรวจคุณภาพ & PDPA', desc: 'ตรวจความครบถ้วนและทำ Tokenization ข้อมูลส่วนบุคคล' },
  { step: '3. จัดเก็บ & แบ่งชั้นความลับ', desc: 'เก็บในคลังข้อมูลพร้อมกำหนดระดับ PUBLIC ถึง RESTRICTED' },
  { step: '4. อนุมัติการใช้งาน', desc: 'ตรวจสอบวัตถุประสงค์และอนุมัติตามบทบาทผู้รับผิดชอบ' },
  { step: '5. เผยแพร่ / ทำลายตามอายุ', desc: 'ส่งต่อผ่าน API/Dashboard และทำลายเมื่อครบอายุความ' },
];

export function SimpleLifecycleApprovalView() {
  const { state, handleApprovalDecision, setRole } = useAmgoal();
  const requests = state.approvals.slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-[#14243A]">
          วงจรชีวิตข้อมูล & การอนุมัติคำขอ (Lifecycle & Approval)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          แสดง 5 ระยะหลักของข้อมูลตั้งแต่ต้นจนจบ พร้อมรายการคำขอใช้ข้อมูลที่สามารถกดอนุมัติหรือส่งกลับแก้ไขได้
        </p>
      </div>

      {/* 5-Stage Lifecycle */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {SIMPLE_STAGES.map((st) => (
          <div key={st.step} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-sm font-bold text-[#2563EB]">{st.step}</div>
            <div className="mt-1.5 text-xs leading-relaxed text-slate-600">{st.desc}</div>
          </div>
        ))}
      </div>

      {/* Simple Approval List */}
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
