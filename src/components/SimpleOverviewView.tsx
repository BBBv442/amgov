import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  Download,
  Globe2,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAmgoal } from '../context/AmgoalContext';
import type { ClassificationLevel, DataAsset, PlatformHubId } from '../types/amgoal';
import {
  checkPlatformEligibility,
  computeQuality6Summary,
  PLATFORM_HUBS,
} from '../utils/amgoalEngine';

type SortOption = 'usage_desc' | 'api_desc' | 'export_desc' | 'quality_desc' | 'updated_desc';

const DGA_TYPES: Array<'ALL' | NonNullable<DataAsset['dgaCategory']>> = [
  'ALL',
  'ข้อมูลระเบียน',
  'ข้อมูลสถิติ',
  'ข้อมูลอ้างอิง',
  'ข้อมูลเครือข่าย/เชิงพื้นที่',
  'ข้อมูลรายงาน/ข่าวกรอง',
];

const CLASSIFICATIONS: Array<'ALL' | ClassificationLevel> = [
  'ALL',
  'PUBLIC',
  'INTERNAL',
  'CONFIDENTIAL',
  'RESTRICTED',
];

const FILE_FORMATS: Array<'ALL' | 'API' | 'CSV' | 'XLS' | 'PDF' | 'JSON'> = [
  'ALL',
  'API',
  'CSV',
  'XLS',
  'PDF',
  'JSON',
];

export function SimpleOverviewView() {
  const { state, toggleAssetPlatform } = useAmgoal();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('usage_desc');
  const [dgaFilter, setDgaFilter] = useState<'ALL' | NonNullable<DataAsset['dgaCategory']>>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | ClassificationLevel>('ALL');
  const [formatFilter, setFormatFilter] = useState<'ALL' | 'API' | 'CSV' | 'XLS' | 'PDF' | 'JSON'>('ALL');
  const [agencyFilter, setAgencyFilter] = useState<string>('ALL');
  const [selectedHubAssetId, setSelectedHubAssetId] = useState<string>('DEMO-ASSET-011');

  const quality6 = useMemo(() => computeQuality6Summary(state.assets), [state.assets]);

  const totalApiCalls = useMemo(
    () =>
      state.assets.reduce((sum, a) => sum + (a.apiCallsTotal ?? 0), 0) +
      state.apis.reduce((sum, api) => sum + api.callsToday, 0),
    [state.assets, state.apis]
  );

  const totalExports = useMemo(
    () =>
      state.assets.reduce((sum, a) => sum + (a.exportCountTotal ?? 0), 0) +
      state.downloadRequests.reduce((sum, d) => sum + d.downloadCount, 0),
    [state.assets, state.downloadRequests]
  );

  const connectedSources = state.sourceHealth.filter((s) => s.status === 'Connected').length;

  const agencyStats = useMemo(() => {
    const map = new Map<string, { agency: string; datasets: number; apiCalls: number; exports: number; total: number }>();
    for (const a of state.assets) {
      const agency = a.agencyName ?? 'สำนักงาน ปปง. (AMLO Sim)';
      const prev = map.get(agency) ?? { agency, datasets: 0, apiCalls: 0, exports: 0, total: 0 };
      const api = a.apiCallsTotal ?? 0;
      const exp = a.exportCountTotal ?? 0;
      map.set(agency, {
        agency,
        datasets: prev.datasets + 1,
        apiCalls: prev.apiCalls + api,
        exports: prev.exports + exp,
        total: prev.total + api + exp + a.usageCount,
      });
    }
    return Array.from(map.values()).sort((a, b) => b.total - a.total);
  }, [state.assets]);

  const filteredAssets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = state.assets.filter((a) => {
      if (dgaFilter !== 'ALL' && a.dgaCategory !== dgaFilter) return false;
      if (classFilter !== 'ALL' && a.classification !== classFilter) return false;
      if (formatFilter !== 'ALL' && !(a.formats ?? []).includes(formatFilter)) return false;
      if (agencyFilter !== 'ALL' && (a.agencyName ?? '') !== agencyFilter) return false;
      if (!q) return true;
      return (
        a.id.toLowerCase().includes(q) ||
        a.thaiName.toLowerCase().includes(q) ||
        a.englishName.toLowerCase().includes(q) ||
        (a.agencyName ?? '').toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      const totalA = a.usageCount + (a.apiCallsTotal ?? 0) + (a.exportCountTotal ?? 0);
      const totalB = b.usageCount + (b.apiCallsTotal ?? 0) + (b.exportCountTotal ?? 0);
      if (sortBy === 'usage_desc') return totalB - totalA;
      if (sortBy === 'api_desc') return (b.apiCallsTotal ?? 0) - (a.apiCallsTotal ?? 0);
      if (sortBy === 'export_desc') return (b.exportCountTotal ?? 0) - (a.exportCountTotal ?? 0);
      if (sortBy === 'quality_desc') return b.qualityScore - a.qualityScore;
      return b.lastUpdated.localeCompare(a.lastUpdated);
    });
  }, [state.assets, searchQuery, sortBy, dgaFilter, classFilter, formatFilter, agencyFilter]);

  const hubAsset =
    state.assets.find((a) => a.id === selectedHubAssetId) ?? state.assets[0];

  return (
    <div className="space-y-6">
      {/* Header Hero */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold text-[#2563EB]">
              AMGOAL · ระบบธรรมาภิบาลข้อมูลเพื่อสนับสนุนภารกิจ ปปง.
            </div>
            <h1 className="mt-1 text-2xl font-bold text-[#14243A]">
              ภาพรวมการให้บริการข้อมูลและคุณภาพ 6 มิติมาตรฐานสากล
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              ติดตามปริมาณการให้บริการข้อมูลทั้งแบบ API และ Export, คะแนนคุณภาพ 6 มิติ, การจำแนกข้อมูลตามมาตรฐาน DGA
              และการเชื่อมโยงสู่แพลตฟอร์มกลางภาครัฐและสากล
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('/node-graph')}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#14243A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              เปิด Node Graph 3D
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards (API Served, Export Served, 6-Dim Quality, Sources Health) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-lg border border-slate-200 bg-white p-5"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>ให้บริการเชื่อมต่อแบบ API</span>
            <Activity className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#14243A]">
            {totalApiCalls.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            ครั้งสะสม · {state.apis.filter((a) => a.lifecycleStatus === 'Active').length} Endpoints เปิดใช้งาน
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="rounded-lg border border-slate-200 bg-white p-5"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>ให้บริการส่งออกแบบ Export</span>
            <Download className="h-4 w-4 text-[#14B8A6]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#14243A]">
            {totalExports.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            ชุดไฟล์ควบคุมสิทธิ์ (CSV / XLS / PDF)
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="rounded-lg border border-slate-200 bg-white p-5"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>คุณภาพข้อมูลเฉลี่ย 6 มิติ</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-emerald-700">
            {quality6.overallAvg}%
          </div>
          <div className="mt-1 text-xs text-slate-500">
            ตามเกณฑ์มาตรฐานสากล DAMA / ISO
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.15 }}
          className="rounded-lg border border-slate-200 bg-white p-5"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>ชุดข้อมูล & แหล่งต้นทาง</span>
            <Database className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#14243A]">
            {state.assets.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            ต้นทางเชื่อมต่อปกติ {connectedSources}/{state.sourceHealth.length} จุด (ตรวจทุก {state.heartbeatIntervalMin} นาที)
          </div>
        </motion.div>
      </div>

      {/* 6-Dimension Quality Chart + Agency Breakdown */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#14243A]">
                คะแนนคุณภาพข้อมูลเฉลี่ย 6 มิติ ตามมาตรฐานสากล (%)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Accuracy · Completeness · Consistency · Validity · Uniqueness · Timeliness
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/quality-pdpa')}
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              เปิดดู Motion Dashboard & Sandbox →
            </button>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quality6.dimensions}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="labelTh" tick={{ fontSize: 12 }} />
                <YAxis domain={[75, 100]} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => [`${val ?? 0}%`, 'คะแนนเฉลี่ย']} />
                <Bar dataKey="score" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-3">
            {quality6.dimensions.map((d) => (
              <div key={d.key} className="text-xs">
                <span className="font-semibold text-slate-800">{d.labelTh}</span>
                <span className="mx-1 text-slate-400">·</span>
                <span className="font-mono font-bold tabular-nums text-emerald-700">{d.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Agency Statistics */}
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 text-base font-bold text-[#14243A]">
              <Building2 className="h-4 w-4 text-[#2563EB]" />
              สถิติการใช้งานรายหน่วยงาน
            </h2>
            {agencyFilter !== 'ALL' && (
              <button
                type="button"
                onClick={() => setAgencyFilter('ALL')}
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                แสดงทั้งหมด
              </button>
            )}
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            คลิกชื่อหน่วยงานเพื่อกรองรายการข้อมูลด้านล่าง
          </p>
          <div className="mt-3 space-y-2">
            {agencyStats.map((ag) => {
              const active = agencyFilter === ag.agency;
              return (
                <button
                  key={ag.agency}
                  type="button"
                  onClick={() => setAgencyFilter(active ? 'ALL' : ag.agency)}
                  className={`w-full rounded-md border p-2.5 text-left transition-colors ${
                    active
                      ? 'border-[#2563EB] bg-blue-50'
                      : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-semibold text-[#14243A]">{ag.agency}</span>
                    <span className="shrink-0 font-mono font-bold tabular-nums text-[#2563EB]">
                      {ag.total.toLocaleString()} ครั้ง
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                    <span>{ag.datasets} ชุดข้อมูล</span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">API {ag.apiCalls.toLocaleString()}</span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">Export {ag.exports.toLocaleString()}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Used Datasets + Search + Sort + DGA/Confidentiality/Format Filters */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#14243A]">
              รายการข้อมูลที่มียอดใช้งานสูงสุด & การจำแนกประเภทตามมาตรฐาน DGA
            </h2>
            <p className="text-xs text-slate-500">
              ค้นหา เรียงลำดับ กรองตามประเภท DGA ระดับชั้นความลับ และสกุลของข้อมูล (พบ {filteredAssets.length} จาก {state.assets.length} ชุด)
            </p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อชุดข้อมูล / รหัส / หน่วยงาน..."
                aria-label="ค้นหาชุดข้อมูล"
                className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="เรียงลำดับข้อมูล"
              className="w-full rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 sm:w-auto"
            >
              <option value="usage_desc">เรียง: ยอดใช้งานรวมสูงสุด</option>
              <option value="api_desc">เรียง: เรียกผ่าน API สูงสุด</option>
              <option value="export_desc">เรียง: ดาวน์โหลด Export สูงสุด</option>
              <option value="quality_desc">เรียง: คุณภาพสูงสุด</option>
              <option value="updated_desc">เรียง: อัปเดตล่าสุด</option>
            </select>
          </div>
        </div>

        {/* 3 Filter Rows (DGA Type, Confidentiality, File Format) */}
        <div className="space-y-2 border-y border-slate-100 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-36 shrink-0 font-semibold text-slate-600">ประเภทข้อมูล (DGA):</span>
            {DGA_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setDgaFilter(t)}
                className={`whitespace-nowrap rounded px-2.5 py-1 font-medium transition-colors ${
                  dgaFilter === t
                    ? 'bg-[#14243A] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t === 'ALL' ? 'ทั้งหมด' : t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-36 shrink-0 font-semibold text-slate-600">ระดับชั้นความลับ:</span>
            {CLASSIFICATIONS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setClassFilter(c)}
                className={`whitespace-nowrap rounded px-2.5 py-1 font-mono font-medium transition-colors ${
                  classFilter === c
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {c === 'ALL' ? 'ทั้งหมด' : c}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-36 shrink-0 font-semibold text-slate-600">สกุลไฟล์ / ช่องทาง:</span>
            {FILE_FORMATS.map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormatFilter(fmt)}
                className={`whitespace-nowrap rounded px-2.5 py-1 font-mono font-medium transition-colors ${
                  formatFilter === fmt
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {fmt === 'ALL' ? 'ทั้งหมด' : fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                <th className="p-3">รหัส</th>
                <th className="p-3">ชุดข้อมูล & ประเภท DGA</th>
                <th className="p-3">หน่วยงาน</th>
                <th className="p-3">ชั้นความลับ</th>
                <th className="p-3">สกุลข้อมูล</th>
                <th className="p-3 text-right">API (ครั้ง)</th>
                <th className="p-3 text-right">Export (ครั้ง)</th>
                <th className="p-3 text-right">คุณภาพ</th>
                <th className="p-3">Platform กลาง</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-6 text-center text-sm text-slate-500">
                    ไม่พบชุดข้อมูลที่ตรงกับเงื่อนไขการค้นหา
                  </td>
                </tr>
              ) : (
                filteredAssets.slice(0, 10).map((a) => (
                  <tr
                    key={a.id}
                    className={`border-b border-slate-100 hover:bg-slate-50 ${
                      selectedHubAssetId === a.id ? 'bg-blue-50/40' : ''
                    }`}
                  >
                    <td className="p-3 font-mono text-xs font-semibold text-[#14243A]">{a.id}</td>
                    <td className="p-3">
                      <div className="font-semibold text-slate-900">{a.thaiName}</div>
                      <div className="text-xs text-slate-500">
                        {a.dgaCategory ?? 'ข้อมูลระเบียน'} · {a.domainName}
                      </div>
                    </td>
                    <td className="p-3 text-xs text-slate-700">{a.agencyName ?? a.owner}</td>
                    <td className="p-3 font-mono text-xs font-semibold text-slate-800">
                      {a.classification}
                    </td>
                    <td className="p-3 font-mono text-xs text-slate-600">
                      {(a.formats ?? ['API']).join(' / ')}
                    </td>
                    <td className="p-3 text-right font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                      {(a.apiCallsTotal ?? 0).toLocaleString()}
                    </td>
                    <td className="p-3 text-right font-mono text-xs font-semibold tabular-nums text-[#0F766E]">
                      {(a.exportCountTotal ?? 0).toLocaleString()}
                    </td>
                    <td className="p-3 text-right font-mono text-xs font-bold tabular-nums text-emerald-700">
                      {a.qualityScore}%
                    </td>
                    <td className="p-3">
                      <button
                        type="button"
                        onClick={() => setSelectedHubAssetId(a.id)}
                        className="whitespace-nowrap rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        ตั้งค่าส่งต่อ ({(a.targetPlatforms ?? []).length})
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* National & International Platform Hub Selection (Req #4) */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-[#14243A]">
              <Globe2 className="h-5 w-5 text-[#2563EB]" />
              การเชื่อมโยงและส่งต่อข้อมูลไปยัง Platform กลางของประเทศไทยและสากล
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              ติ๊กเลือกแพลตฟอร์มเป้าหมายสำหรับชุดข้อมูลที่เลือก โดยระบบตรวจสอบชั้นความลับและความพร้อมตามมาตรฐานให้อัตโนมัติ
            </p>
          </div>
          <select
            value={hubAsset.id}
            onChange={(e) => setSelectedHubAssetId(e.target.value)}
            aria-label="เลือกชุดข้อมูลเพื่อตั้งค่า Platform กลาง"
            className="w-full max-w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#14243A] md:w-auto md:max-w-md"
          >
            {state.assets.map((a) => (
              <option key={a.id} value={a.id}>
                {a.id} — {a.thaiName} ({a.classification})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 pb-3 text-xs text-slate-600">
          <span>
            ชุดข้อมูลที่กำลังตั้งค่า: <b className="text-[#14243A]">{hubAsset.thaiName}</b>
          </span>
          <span>·</span>
          <span>
            ชั้นความลับ: <b className="font-mono text-[#2563EB]">{hubAsset.classification}</b>
          </span>
          <span>·</span>
          <span>
            สถานะอนุมัติ: <b>{hubAsset.approvalStatus}</b>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_HUBS.map((hub) => {
            const checked = (hubAsset.targetPlatforms ?? []).includes(hub.id as PlatformHubId);
            const eligibility = checkPlatformEligibility(hubAsset, hub.id);
            return (
              <label
                key={hub.id}
                className={`flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-colors ${
                  checked
                    ? 'border-[#2563EB] bg-blue-50/70'
                    : eligibility.eligible
                      ? 'border-slate-200 bg-white hover:bg-slate-50'
                      : 'border-slate-200 bg-slate-50/80 opacity-85'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAssetPlatform(hubAsset.id, hub.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#2563EB]"
                />
                <div className="min-w-0 flex-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#14243A]">{hub.name}</span>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500">
                      {hub.scope}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-600">{hub.description}</p>
                  <div
                    className={`mt-1.5 flex items-center gap-1 text-[11px] font-medium ${
                      eligibility.eligible ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>{eligibility.reason}</span>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
