import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  PlusCircle,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useAmgoal } from '../context/AmgoalContext';
import type { ClassificationLevel, QualityDimension7, QualityRule } from '../types/amgoal';
import {
  computeQuality6Summary,
  getRoleDefinition,
  maskSandboxValue,
  QUALITY_6_DIMENSIONS,
} from '../utils/amgoalEngine';

interface SandboxRecord {
  id: string;
  txRef: string;
  citizenMock: string;
  accountMock: string;
  holderMock: string;
  amountBand: string;
  classification: ClassificationLevel;
}

const SANDBOX_ROWS: SandboxRecord[] = [
  {
    id: 'SBX-01',
    txRef: 'DEMO-TXN-00123',
    citizenMock: '1-1099-00123-99-1',
    accountMock: '089-2-44190-8',
    holderMock: 'นายสมชาย ตัวอย่าง (DEMO)',
    amountBand: '2,500,000 - 5,000,000 THB',
    classification: 'RESTRICTED',
  },
  {
    id: 'SBX-02',
    txRef: 'DEMO-TXN-00458',
    citizenMock: '3-2011-00845-12-4',
    accountMock: '412-9-88012-3',
    holderMock: 'บริษัท ตัวอย่างการค้า จำกัด (DEMO)',
    amountBand: '1,000,000 - 2,500,000 THB',
    classification: 'CONFIDENTIAL',
  },
  {
    id: 'SBX-03',
    txRef: 'DEMO-TXN-00719',
    citizenMock: '5-5002-00319-77-0',
    accountMock: '701-5-33219-1',
    holderMock: 'นางสาววิไล ทดสอบระบบ (DEMO)',
    amountBand: '500,000 - 1,000,000 THB',
    classification: 'CONFIDENTIAL',
  },
  {
    id: 'SBX-04',
    txRef: 'DEMO-REF-TH-001',
    citizenMock: 'ไม่ระบุตัวบุคคล (Aggregated)',
    accountMock: 'N/A (Open Statistical)',
    holderMock: 'กลุ่มธุรกิจอัญมณี (สถิติรวม)',
    amountBand: 'รวม 184 รายการ',
    classification: 'PUBLIC',
  },
];

export function SimpleQualityPdpaView() {
  const {
    state,
    runQualityRule,
    createQualityRule,
    resolveQualityIssue,
    logSandboxEyeToggle,
    setRole,
  } = useAmgoal();

  const [ruleFilter, setRuleFilter] = useState<'ALL' | 'FAILED'>('ALL');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add Quality Criterion Form State
  const [newAssetId, setNewAssetId] = useState(state.assets[0]?.id ?? 'DEMO-ASSET-001');
  const [newDimension, setNewDimension] =
    useState<Exclude<QualityDimension7, 'integrity'>>('completeness');
  const [newRuleName, setNewRuleName] = useState('');
  const [newThreshold, setNewThreshold] = useState(95);
  const [newSeverity, setNewSeverity] = useState<QualityRule['severity']>('High');

  // Sandbox Eye Toggle State (per-row and global)
  const [openedRows, setOpenedRows] = useState<Record<string, boolean>>({});
  const [sandboxNotice, setSandboxNotice] = useState<string | null>(null);

  const quality6 = useMemo(() => computeQuality6Summary(state.assets), [state.assets]);
  const roleDef = getRoleDefinition(state.role);

  const displayedRules = useMemo(() => {
    const list =
      ruleFilter === 'FAILED'
        ? state.qualityRules.filter((r) => !r.passed)
        : state.qualityRules;
    return list.slice(0, 8);
  }, [state.qualityRules, ruleFilter]);

  const passedCount = state.qualityRules.filter((r) => r.passed).length;
  const openIssues = state.qualityIssues.filter((i) => i.status !== 'Resolved').slice(0, 4);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;
    createQualityRule({
      name: `${newRuleName.trim()} (${newAssetId})`,
      description: `เกณฑ์ตรวจสอบคุณภาพเพิ่มเติมที่กำหนดโดยผู้ใช้ (${newDimension})`,
      ruleType: newDimension === 'completeness' ? 'Completeness' : newDimension === 'uniqueness' ? 'Uniqueness' : newDimension === 'timeliness' ? 'Timeliness' : 'Format',
      dimension: newDimension,
      assetId: newAssetId,
      field: 'custom_governed_field',
      severity: newSeverity,
      threshold: newThreshold,
      expectedResult: `>= ${newThreshold}%`,
      owner: roleDef.nameEn,
    });
    setNewRuleName('');
    setShowAddForm(false);
  };

  const toggleRowEye = (row: SandboxRecord) => {
    const nextOpen = !openedRows[row.id];
    const allowed = row.classification === 'PUBLIC' || roleDef.permissions.unmaskTokenizedPreview;
    setOpenedRows((prev) => ({ ...prev, [row.id]: nextOpen }));
    logSandboxEyeToggle(row.txRef, nextOpen, allowed);
    if (nextOpen && !allowed) {
      setSandboxNotice(
        `บทบาท "${roleDef.nameTh}" ไม่มีสิทธิ์เปิดดูข้อมูล ${row.classification} — ลองสลับเป็นเจ้าหน้าที่ PDPA (DPO) เพื่อทดสอบเปิดตาดูข้อมูลจริง`
      );
    } else {
      setSandboxNotice(null);
    }
  };

  const toggleAllEyes = (open: boolean) => {
    const allowed = roleDef.permissions.unmaskTokenizedPreview;
    const next: Record<string, boolean> = {};
    SANDBOX_ROWS.forEach((r) => {
      next[r.id] = open;
    });
    setOpenedRows(next);
    logSandboxEyeToggle('SANDBOX-ALL-ROWS', open, allowed);
    if (open && !allowed) {
      setSandboxNotice(
        `บทบาท "${roleDef.nameTh}" ดูได้เฉพาะแถว PUBLIC ส่วนแถว CONFIDENTIAL/RESTRICTED จะยังคงถูกปกปิดตาม PDPA`
      );
    } else {
      setSandboxNotice(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#14243A]">
              Motion Dashboard คุณภาพข้อมูล 6 มิติ & Sandbox PDPA
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              ติดตามคะแนนคุณภาพแบบ Motion Graphic, เพิ่มและปรับเกณฑ์การตรวจสอบ และทดสอบเปิด/ปิดตาดูตัวอย่างข้อมูล Sandbox ตามสิทธิ์ PDPA
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">คะแนนเฉลี่ย 6 มิติ</div>
            <div className="font-mono text-3xl font-bold tabular-nums text-emerald-700">
              {quality6.overallAvg}%
            </div>
          </div>
        </div>
      </div>

      {/* Req #5: Motion Dashboard (6 Dimensions + Radar Chart) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#14243A]">
              ดัชนีคุณภาพ 6 มิติมาตรฐานสากล (Motion Quality Monitor)
            </h2>
            <span className="font-mono text-xs font-semibold text-emerald-700">
              ผ่านกฎ {passedCount}/{state.qualityRules.length} ข้อ
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {quality6.dimensions.map((dim, idx) => (
              <motion.div
                key={dim.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.05 }}
                className="rounded-md border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#14243A]">
                    {idx + 1}. {dim.labelTh} ({dim.labelEn})
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums text-[#2563EB]">
                    {dim.score}%
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-slate-500">{dim.descTh}</div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: dim.score / 100 }}
                    transition={{ duration: 0.7, delay: 0.1 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'left' }}
                    className={`h-full rounded-full ${
                      dim.score >= 94
                        ? 'bg-emerald-600'
                        : dim.score >= 90
                          ? 'bg-[#2563EB]'
                          : 'bg-amber-500'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-5">
          <h2 className="text-base font-bold text-[#14243A]">
            สมดุลคุณภาพ 6 มิติ (Quality Radar)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            เปรียบเทียบความสมดุลของทุกมิติเทียบเป้าหมายองค์กร 92%
          </p>
          <div className="mt-2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={quality6.dimensions}>
                <PolarGrid stroke="#CBD5E1" />
                <PolarAngleAxis dataKey="labelTh" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis domain={[70, 100]} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v) => [`${v ?? 0}%`, 'คะแนนเฉลี่ย']} />
                <Radar
                  name="AMGOAL Quality"
                  dataKey="score"
                  stroke="#2563EB"
                  fill="#2563EB"
                  fillOpacity={0.28}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Manage & Add Custom Quality Rules (Req #5) */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#14243A]">
              <SlidersHorizontal className="h-5 w-5 text-[#2563EB]" />
              การจัดการเกณฑ์ตรวจสอบคุณภาพข้อมูลเพิ่มเติม
            </h2>
            <p className="text-xs text-slate-500">
              สร้างกฎเกณฑ์ใหม่ กำหนดค่าเกณฑ์ขั้นต่ำ (%) และกดตรวจสอบซ้ำแบบ Real-time
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-md bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setRuleFilter('ALL')}
                className={`rounded px-2.5 py-1 ${ruleFilter === 'ALL' ? 'bg-white text-[#14243A] shadow-sm' : 'text-slate-600'}`}
              >
                ทั้งหมด ({state.qualityRules.length})
              </button>
              <button
                type="button"
                onClick={() => setRuleFilter('FAILED')}
                className={`rounded px-2.5 py-1 ${ruleFilter === 'FAILED' ? 'bg-white text-red-700 shadow-sm' : 'text-slate-600'}`}
              >
                ต่ำกว่าเกณฑ์ ({state.qualityRules.filter((r) => !r.passed).length})
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#14243A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <PlusCircle className="h-4 w-4" />
              เพิ่มเกณฑ์ตรวจสอบใหม่
            </button>
          </div>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleCreateRule}
            className="grid grid-cols-1 gap-3 rounded-md border border-blue-200 bg-blue-50/40 p-4 text-xs sm:grid-cols-2 lg:grid-cols-5"
          >
            <div>
              <label htmlFor="qr-asset" className="block font-semibold text-slate-700">
                ชุดข้อมูลเป้าหมาย
              </label>
              <select
                id="qr-asset"
                value={newAssetId}
                onChange={(e) => setNewAssetId(e.target.value)}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              >
                {state.assets.slice(0, 12).map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.id} — {a.thaiName.slice(0, 26)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qr-dim" className="block font-semibold text-slate-700">
                มิติคุณภาพ (6 มิติ)
              </label>
              <select
                id="qr-dim"
                value={newDimension}
                onChange={(e) => setNewDimension(e.target.value as Exclude<QualityDimension7, 'integrity'>)}
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              >
                {QUALITY_6_DIMENSIONS.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.labelTh} ({d.labelEn})
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="qr-name" className="block font-semibold text-slate-700">
                ชื่อเกณฑ์ / เงื่อนไขที่ต้องการตรวจสอบ
              </label>
              <input
                id="qr-name"
                type="text"
                required
                value={newRuleName}
                onChange={(e) => setNewRuleName(e.target.value)}
                placeholder="เช่น ตรวจสอบรหัสธนาคารปลายทางต้องไม่เป็นค่าว่าง"
                className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              />
            </div>

            <div className="flex flex-col justify-between gap-2">
              <div>
                <label htmlFor="qr-threshold" className="block font-semibold text-slate-700">
                  เกณฑ์ผ่านขั้นต่ำ: <span className="font-mono text-[#2563EB]">{newThreshold}%</span>
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    id="qr-threshold"
                    type="range"
                    min={80}
                    max={99}
                    value={newThreshold}
                    onChange={(e) => setNewThreshold(Number(e.target.value))}
                    className="w-full"
                  />
                  <select
                    aria-label="ระดับความรุนแรง"
                    value={newSeverity}
                    onChange={(e) => setNewSeverity(e.target.value as QualityRule['severity'])}
                    className="rounded border border-slate-300 bg-white px-1.5 py-1"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="rounded bg-[#2563EB] px-3 py-1.5 font-semibold text-white hover:bg-blue-700"
              >
                บันทึกเกณฑ์ตรวจสอบ
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2.5">
          {displayedRules.map((rule) => (
            <div
              key={rule.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 p-3.5 text-sm"
            >
              <div>
                <div className="font-bold text-[#14243A]">{rule.name}</div>
                <div className="mt-0.5 text-xs text-slate-500">
                  ชุดข้อมูล: {rule.assetId} · มิติ: {rule.dimension} · เกณฑ์มาตรฐาน: {rule.expectedResult} · ผลล่าสุด:{' '}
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
          <div className="border-t border-slate-200 pt-4">
            <h3 className="text-sm font-bold text-[#14243A]">ประเด็นคุณภาพข้อมูลที่รอแก้ไข</h3>
            <div className="mt-2.5 space-y-2">
              {openIssues.map((iss) => (
                <div
                  key={iss.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded border border-amber-200 bg-amber-50/50 p-3 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900">{iss.title}</div>
                    <div className="text-slate-600">
                      ผู้รับผิดชอบ: {iss.assignedTo} · สถานะ: {iss.status}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => resolveQualityIssue(iss.id, 'แก้ไขและทวนสอบเรียบร้อยแล้ว')}
                    className="rounded bg-emerald-700 px-3 py-1.5 font-semibold text-white hover:bg-emerald-800"
                  >
                    ทำเครื่องหมายว่าแก้ไขแล้ว
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Req #6: Sandbox Sample Data Preview with Real Open/Close Eye Toggle */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#14243A]">
              <ShieldCheck className="h-5 w-5 text-[#14B8A6]" />
              ตัวอย่างข้อมูล Sandbox (ทดสอบเปิด/ปิดตาการปกปิดข้อมูลตาม PDPA)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              บทบาทปัจจุบัน: <span className="font-semibold text-[#2563EB]">{roleDef.nameTh}</span> — กดไอคอนรูปตาในแต่ละแถวหรือด้านขวาเพื่อเปิด/ปิดการแสดงข้อมูลจำลองจริง (บันทึก Audit ทุกครั้ง)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleAllEyes(true)}
              className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Eye className="h-4 w-4 text-[#2563EB]" />
              เปิดตาดูข้อมูลทั้งหมด
            </button>
            <button
              type="button"
              onClick={() => toggleAllEyes(false)}
              className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <EyeOff className="h-4 w-4 text-slate-500" />
              ปิดตาซ่อนทั้งหมด
            </button>
          </div>
        </div>

        {sandboxNotice && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
            <span className="flex items-center gap-2 font-medium">
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700" />
              {sandboxNotice}
            </span>
            <button
              type="button"
              onClick={() => setRole('dpo')}
              className="rounded bg-[#14243A] px-3 py-1.5 font-semibold text-white hover:bg-slate-800"
            >
              สลับเป็นเจ้าหน้าที่ PDPA (DPO)
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                <th className="p-3">รหัสอ้างอิง</th>
                <th className="p-3">เลขประจำตัวจำลอง (PII)</th>
                <th className="p-3">เลขบัญชีจำลอง</th>
                <th className="p-3">ชื่อเจ้าของบัญชีจำลอง</th>
                <th className="p-3">ช่วงมูลค่า</th>
                <th className="p-3">ชั้นความลับ</th>
                <th className="p-3">เปิด/ปิดตา</th>
              </tr>
            </thead>
            <tbody>
              {SANDBOX_ROWS.map((row) => {
                const isOpen = Boolean(openedRows[row.id]);
                const citizen = maskSandboxValue(row.citizenMock, row.classification, state.role, isOpen);
                const account = maskSandboxValue(row.accountMock, row.classification, state.role, isOpen);
                const holder = maskSandboxValue(row.holderMock, row.classification, state.role, isOpen);

                return (
                  <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                    <td className="p-3 font-mono text-xs font-bold text-[#14243A]">{row.txRef}</td>
                    <td className={`p-3 font-mono text-xs ${citizen.masked ? 'text-slate-500' : 'font-semibold text-[#2563EB]'}`}>
                      {citizen.display}
                    </td>
                    <td className={`p-3 font-mono text-xs ${account.masked ? 'text-slate-500' : 'font-semibold text-[#2563EB]'}`}>
                      {account.display}
                    </td>
                    <td className={`p-3 text-xs ${holder.masked ? 'font-mono text-slate-500' : 'font-medium text-slate-900'}`}>
                      {holder.display}
                    </td>
                    <td className="p-3 font-mono text-xs text-slate-700">{row.amountBand}</td>
                    <td className="p-3 font-mono text-xs font-semibold text-slate-800">{row.classification}</td>
                    <td className="p-3">
                      <button
                        type="button"
                        onClick={() => toggleRowEye(row)}
                        aria-label={isOpen ? `ปิดตาแถว ${row.txRef}` : `เปิดตาแถว ${row.txRef}`}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-xs font-semibold ${
                          isOpen && !citizen.masked
                            ? 'bg-emerald-700 text-white'
                            : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {isOpen ? 'ปิดตา' : 'เปิดตา'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
