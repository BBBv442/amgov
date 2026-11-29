import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Play, ShieldCheck } from 'lucide-react';
import { useAmgoal } from '../context/AmgoalContext';
import { maskFieldForDisplay } from '../utils/amgoalEngine';

export function SimpleQualityPdpaView() {
  const { state, runQualityRule, resolveQualityIssue } = useAmgoal();
  const [showUnmasked, setShowUnmasked] = useState(false);

  const topRules = state.qualityRules.slice(0, 6);
  const openIssues = state.qualityIssues.filter((i) => i.status !== 'Resolved').slice(0, 4);
  const sampleFields = state.dictionary.slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-[#14243A]">
          การตรวจสอบคุณภาพข้อมูล & การคุ้มครองข้อมูลส่วนบุคคล (PDPA)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          ตรวจสอบความถูกต้องครบถ้วนของข้อมูลก่อนนำไปใช้งาน และดูวิธีปกปิดข้อมูลส่วนบุคคลตามบทบาทผู้ใช้งาน
        </p>
      </div>

      {/* Quality Check Section */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-[#14243A]">1. กฎตรวจสอบคุณภาพข้อมูลสำคัญ</h2>
        <div className="mt-4 space-y-3">
          {topRules.map((rule) => (
            <div
              key={rule.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 p-4 text-sm"
            >
              <div>
                <div className="font-bold text-[#14243A]">{rule.name}</div>
                <div className="mt-0.5 text-xs text-slate-500">
                  ชุดข้อมูล: {rule.assetId} · เกณฑ์มาตรฐาน: {rule.expectedResult} · ผลล่าสุด:{' '}
                  <span className="font-mono font-bold text-slate-800">{rule.actualResult}%</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1 font-mono text-xs font-bold ${
                    rule.passed ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {rule.passed ? 'ผ่านเกณฑ์' : 'ต่ำกว่าเกณฑ์'}
                </span>
                <button
                  type="button"
                  onClick={() => runQualityRule(rule.id)}
                  className="inline-flex items-center gap-1.5 rounded bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Play className="h-3.5 w-3.5" />
                  ตรวจซ้ำ
                </button>
              </div>
            </div>
          ))}
        </div>

        {openIssues.length > 0 && (
          <div className="mt-6 border-t border-slate-200 pt-5">
            <h3 className="text-base font-bold text-[#14243A]">ประเด็นคุณภาพข้อมูลที่รอแก้ไข</h3>
            <div className="mt-3 space-y-2.5">
              {openIssues.map((iss) => (
                <div
                  key={iss.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded border border-amber-200 bg-amber-50/50 p-3 text-sm"
                >
                  <div>
                    <div className="font-semibold text-slate-900">{iss.title}</div>
                    <div className="text-xs text-slate-600">
                      ผู้รับผิดชอบ: {iss.assignedTo} · สถานะ: {iss.status}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => resolveQualityIssue(iss.id, 'แก้ไขและทวนสอบเรียบร้อยแล้ว')}
                    className="rounded bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    ทำเครื่องหมายว่าแก้ไขแล้ว
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PDPA Masking Section */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#14243A]">
              <ShieldCheck className="h-5 w-5 text-[#14B8A6]" />
              2. ตัวอย่างการปกปิดข้อมูลส่วนบุคคลตาม PDPA (Masking Preview)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              บทบาทปัจจุบัน: <span className="font-semibold text-[#2563EB]">{state.role}</span> — เฉพาะบทบาทที่ได้รับสิทธิ์ (เช่น Data Steward, Owner, DPO) จึงจะขอดูข้อมูลแบบไม่ปกปิดได้
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowUnmasked((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {showUnmasked ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showUnmasked ? 'ซ่อนข้อมูล (Mask)' : 'ขอดูตัวอย่างข้อมูล (ตามสิทธิ์ Role)'}
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                <th className="p-3">ชื่อฟิลด์</th>
                <th className="p-3">ความหมายภาษาไทย</th>
                <th className="p-3">ชั้นความลับ</th>
                <th className="p-3">ค่าตัวอย่างที่แสดงผล</th>
                <th className="p-3">นโยบาย PDPA</th>
              </tr>
            </thead>
            <tbody>
              {sampleFields.map((f) => (
                <tr key={f.id} className="border-b border-slate-100">
                  <td className="p-3 font-mono text-xs font-bold text-[#14243A]">{f.fieldName}</td>
                  <td className="p-3 text-xs">{f.thaiFieldName}</td>
                  <td className="p-3 font-mono text-xs font-semibold">{f.classification}</td>
                  <td className="p-3 font-mono text-xs text-[#2563EB]">
                    {maskFieldForDisplay(f.exampleValue, f.classification, state.role, showUnmasked)}
                  </td>
                  <td className="p-3 text-xs text-slate-600">{f.maskingPolicy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
