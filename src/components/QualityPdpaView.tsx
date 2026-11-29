import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Play, AlertTriangle } from 'lucide-react';
import { PDPA_SAMPLE_SUBJECTS } from '../data/amgoalData';
import type { DatasetRecord, QualityDimensions, UserRole } from '../types/governance';
import {
  applyPdpaMasking,
  computeOverallQualityScore,
} from '../utils/governanceLogic';

interface QualityPdpaViewProps {
  datasets: DatasetRecord[];
  role: UserRole;
  onRunQualityAudit: (datasetId: string) => void;
}

const DIMENSION_LABELS: Record<keyof QualityDimensions, string> = {
  completeness: 'ความครบถ้วน (Completeness)',
  accuracy: 'ความถูกต้อง (Accuracy)',
  consistency: 'ความสอดคล้อง (Consistency)',
  timeliness: 'ความทันเวลา (Timeliness)',
  validity: 'ความสมบูรณ์ตามรูปแบบ (Validity)',
  uniqueness: 'ความไม่ซ้ำซ้อน (Uniqueness)',
};

export function QualityPdpaView({
  datasets,
  role,
  onRunQualityAudit,
}: QualityPdpaViewProps) {
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>(
    datasets[0]?.id ?? 'DS-STR'
  );
  const [revealAuthorized, setRevealAuthorized] = useState<boolean>(false);

  const activeDataset =
    datasets.find((d) => d.id === selectedDatasetId) ?? datasets[0];
  const overallScore = computeOverallQualityScore(
    activeDataset.qualityDimensions
  );
  const canUnmask = role === 'dpo' || role === 'steward';

  return (
    <div className="space-y-6">
      {/* Dataset Selector & Action Header */}
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              การตรวจสอบคุณภาพข้อมูล 6 มิติ และการคุ้มครองข้อมูลส่วนบุคคล (PDPA)
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              ประเมินคุณภาพตามกรอบ AUSTRAC / FATF R.29 พร้อมจำลองการปกปิดข้อมูลส่วนบุคคลตามบทบาทผู้ใช้งาน
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="dq-dataset-select" className="sr-only">
              เลือกชุดข้อมูล
            </label>
            <select
              id="dq-dataset-select"
              value={activeDataset.id}
              onChange={(e) => setSelectedDatasetId(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-slate-900 focus:outline-none"
            >
              {datasets.map((ds) => (
                <option key={ds.id} value={ds.id}>
                  {ds.code} — {ds.nameTh}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => onRunQualityAudit(activeDataset.id)}
              className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" />
              <span>รันการตรวจสอบคุณภาพข้อมูล</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quality Breakdown + Rules */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-lg border border-slate-200 bg-white p-6 xl:col-span-5">
          <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                คะแนนคุณภาพข้อมูลรวม
              </h2>
              <div className="mt-0.5 font-mono text-xs text-slate-500">
                {activeDataset.code} · {activeDataset.recordCount.toLocaleString('en-US')} ระเบียน
              </div>
            </div>
            <div className="font-mono text-3xl font-bold tabular-nums text-slate-900">
              {overallScore.toFixed(1)}%
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {(
              Object.keys(DIMENSION_LABELS) as Array<keyof QualityDimensions>
            ).map((dimKey) => {
              const val = activeDataset.qualityDimensions[dimKey];
              return (
                <div key={dimKey}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">
                      {DIMENSION_LABELS[dimKey]}
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-slate-900">
                      {val.toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${
                        val >= 97
                          ? 'bg-emerald-600'
                          : val >= 95
                            ? 'bg-slate-800'
                            : 'bg-amber-600'
                      }`}
                      style={{ width: `${Math.min(100, val)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <div>
              <span className="font-medium text-slate-800">ฐานกฎหมาย:</span>{' '}
              {activeDataset.legalBasisTh}
            </div>
            <div className="mt-1">
              <span className="font-medium text-slate-800">มาตรฐาน FATF:</span>{' '}
              {activeDataset.fatfRecommendations.join(' · ')}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 xl:col-span-7">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-semibold text-slate-900">
              กฎเกณฑ์การตรวจสอบคุณภาพอัตโนมัติ (Validation Rules)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              ตรวจสอบล่าสุด: {new Date(activeDataset.lastAuditAt).toLocaleString('th-TH')}
            </p>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">กฎการตรวจสอบ</th>
                  <th className="py-2.5 pr-4">อ้างอิงมาตรฐาน</th>
                  <th className="py-2.5 pr-4 text-right">ผ่านเกณฑ์</th>
                  <th className="py-2.5 pr-4 text-right">พบความคลาดเคลื่อน</th>
                  <th className="py-2.5 text-right">สถานะ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeDataset.qualityRules.map((rule) => (
                  <tr key={rule.id}>
                    <td className="py-3 pr-4 text-xs font-medium text-slate-900">
                      {rule.nameTh}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-slate-600 whitespace-nowrap">
                      {rule.standardRef}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs tabular-nums text-slate-900">
                      {rule.passRate.toFixed(1)}%
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs tabular-nums text-slate-700">
                      {rule.failedCount.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 text-right whitespace-nowrap">
                      {rule.passed ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>ผ่านเกณฑ์</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>ต้องปรับปรุง</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PDPA Role-Based Dynamic Masking Simulator */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              การคุ้มครองข้อมูลส่วนบุคคล (PDPA Dynamic Masking & Pseudonymization)
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              สิทธิ์ปัจจุบันของคุณ: <span className="font-semibold text-slate-900">{role.toUpperCase()}</span> —{' '}
              {canUnmask
                ? 'สามารถขอเปิดดูข้อมูลที่ไม่ปกปิดได้เมื่อระบุเหตุผลตามกฎหมาย'
                : 'ถูกจำกัดสิทธิ์ให้เห็นเฉพาะข้อมูลที่ปกปิด (Masked) ตามหลัก Data Minimization'}
            </p>
          </div>

          <button
            type="button"
            disabled={!canUnmask}
            onClick={() => setRevealAuthorized((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              !canUnmask
                ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                : revealAuthorized
                  ? 'border-amber-600 bg-amber-50 text-amber-900'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            {revealAuthorized && canUnmask ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>ซ่อนข้อมูลส่วนบุคคล (Mask PII)</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>
                  {canUnmask
                    ? 'เปิดดูข้อมูลจริงตามอำนาจ DPO/Steward'
                    : 'สิทธิ์ Analyst ไม่อนุญาตให้ Unmask'}
                </span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">รหัสเคส</th>
                <th className="py-2.5 pr-4">เลขประจำตัวประชาชน (PDPA PII)</th>
                <th className="py-2.5 pr-4">ชื่อ-สกุล</th>
                <th className="py-2.5 pr-4">เลขบัญชี / Wallet</th>
                <th className="py-2.5 pr-4 text-right">มูลค่าธุรกรรม (บาท)</th>
                <th className="py-2.5">เหตุบ่งชี้ความเสี่ยง</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PDPA_SAMPLE_SUBJECTS.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                    {sub.caseRef}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs tabular-nums text-slate-800 whitespace-nowrap">
                    {applyPdpaMasking(
                      sub.citizenId,
                      'citizenId',
                      role,
                      revealAuthorized
                    )}
                  </td>
                  <td className="py-3 pr-4 text-xs text-slate-800 whitespace-nowrap">
                    {applyPdpaMasking(
                      sub.fullName,
                      'fullName',
                      role,
                      revealAuthorized
                    )}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs tabular-nums text-slate-800 whitespace-nowrap">
                    {applyPdpaMasking(
                      sub.bankAccount,
                      'bankAccount',
                      role,
                      revealAuthorized
                    )}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono text-xs font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                    {sub.transactionAmount.toLocaleString('en-US')}
                  </td>
                  <td className="py-3 text-xs text-slate-700">{sub.riskFlag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
