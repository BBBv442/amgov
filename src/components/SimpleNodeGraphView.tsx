import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BookText,
  CheckCircle2,
  Clock,
  Database,
  FileCode2,
  GitFork,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  WifiOff,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAmgoal } from '../context/AmgoalContext';
import type { SourceHealthStatus } from '../types/amgoal';

type EdgeKind = 'api' | 'manual_download' | 'pending_review';
type ConnectionState = 'Connected' | 'Paused' | 'Disconnected';

interface GraphNode {
  id: string;
  col: number;
  title: string;
  subtitle: string;
  category: string;
  qualityBadge?: string;
  securityNote: string;
  assetId: string;
  sourceId?: string;
  x: number;
  y: number;
}

interface GraphEdge {
  id: string;
  from: string;
  to: string;
  kind: EdgeKind;
  defaultStatus: ConnectionState;
  sourceId?: string;
  label: string;
}

const NODE_W = 148;
const NODE_H = 74;

const GRAPH_NODES: GraphNode[] = [
  {
    id: 'SRC-N1',
    col: 1,
    title: 'สถาบันการเงิน & VASP',
    subtitle: 'รายงาน STR / CTR จำลอง',
    category: 'ต้นทาง · ภาคการเงิน',
    qualityBadge: '96.4%',
    securityNote: 'เชื่อมต่อ mTLS Gateway ตลอดเวลา',
    assetId: 'DEMO-ASSET-001',
    sourceId: 'SRC-01',
    x: 10,
    y: 18,
  },
  {
    id: 'SRC-N2',
    col: 1,
    title: 'Linkage (กรมการปกครอง)',
    subtitle: 'ยืนยันตัวตน Tokenized',
    category: 'ต้นทาง · ภาครัฐ',
    qualityBadge: '98.1%',
    securityNote: 'ตรวจสอบสิทธิ์ตาม MOU & PDPA',
    assetId: 'DEMO-ASSET-006',
    sourceId: 'SRC-02',
    x: 10,
    y: 112,
  },
  {
    id: 'SRC-N3',
    col: 1,
    title: 'คลังนิติบุคคล & UBO',
    subtitle: 'กรมพัฒนาธุรกิจการค้า (Sim)',
    category: 'ต้นทาง · นิติบุคคล',
    qualityBadge: '93.0%',
    securityNote: 'ซิงค์ข้อมูลรอบวันผ่าน API Gateway',
    assetId: 'DEMO-ASSET-007',
    sourceId: 'SRC-03',
    x: 10,
    y: 206,
  },
  {
    id: 'SRC-N4',
    col: 1,
    title: 'ศุลกากร & การค้าระหว่างฯ',
    subtitle: 'ดัชนีสินค้านำเข้า-ส่งออก',
    category: 'ต้นทาง · การค้า',
    qualityBadge: '85.2%',
    securityNote: 'หยุดเชื่อมต่อชั่วคราวเพื่อปรับปรุงเกณฑ์',
    assetId: 'DEMO-ASSET-019',
    sourceId: 'SRC-04',
    x: 10,
    y: 300,
  },
  {
    id: 'GATE-Q',
    col: 2,
    title: 'ตรวจคุณภาพ 6 มิติ & PDPA',
    subtitle: 'เฉลี่ย 94.8% · Masking',
    category: 'กลั่นกรอง & คุ้มครอง',
    qualityBadge: 'ผ่าน 6 มิติ',
    securityNote: 'ตรวจ Schema, ความครบถ้วน และแปลงข้อมูลส่วนบุคคลเป็น Token',
    assetId: 'DEMO-ASSET-001',
    x: 178,
    y: 158,
  },
  {
    id: 'HUB-CORE',
    col: 3,
    title: 'คลังข้อมูลกลาง AMGOAL',
    subtitle: 'FIU_SAMPLE_TXN',
    category: 'คลังข้อมูลธรรมาภิบาล',
    qualityBadge: 'RESTRICTED',
    securityNote: 'จำแนกชั้นความลับ 4 ระดับ และบันทึก Audit Trail 100%',
    assetId: 'DEMO-ASSET-001',
    x: 346,
    y: 158,
  },
  {
    id: 'DST-API',
    col: 4,
    title: 'หน่วยงานรัฐ Alpha (API)',
    subtitle: 'เชื่อมข้อมูลอัตโนมัติ (ทึบ)',
    category: 'ปลายทาง · API',
    qualityBadge: 'API',
    securityNote: 'OAuth 2.0 + mTLS Rate Limit 60 req/min',
    assetId: 'DEMO-ASSET-001',
    x: 514,
    y: 18,
  },
  {
    id: 'DST-DL',
    col: 4,
    title: 'วิเคราะห์ (ดาวน์โหลดเอง)',
    subtitle: 'Export รายครั้ง (เส้นปะ)',
    category: 'ปลายทาง · Export',
    qualityBadge: 'CSV',
    securityNote: 'ส่งออกแบบมีลายน้ำและจำกัดระยะเวลาไฟล์',
    assetId: 'DEMO-ASSET-003',
    x: 514,
    y: 112,
  },
  {
    id: 'DST-BI',
    col: 4,
    title: 'Dashboard ผู้บริหาร & DXC',
    subtitle: 'สถิติรวม K-Anon (เส้นทึบ)',
    category: 'ปลายทาง · BI/DXC',
    qualityBadge: 'Live',
    securityNote: 'แสดงสถิติรวม ไม่เปิดเผยข้อมูลรายบุคคล',
    assetId: 'DEMO-ASSET-010',
    x: 514,
    y: 206,
  },
  {
    id: 'DST-PEND',
    col: 4,
    title: 'ผู้ร้องขอใหม่ (รอพิจารณา)',
    subtitle: 'รออนุมัติ (เทาเรืองแสง)',
    category: 'ปลายทาง · รอพิจารณา',
    qualityBadge: 'Wait',
    securityNote: 'รอการลงนามจาก Data Owner และ DPO จึงจะเปิดเส้นทางจริง',
    assetId: 'DEMO-ASSET-002',
    x: 514,
    y: 300,
  },
];

const GRAPH_EDGES: GraphEdge[] = [
  { id: 'E1', from: 'SRC-N1', to: 'GATE-Q', kind: 'api', defaultStatus: 'Connected', sourceId: 'SRC-01', label: 'API Stream' },
  { id: 'E2', from: 'SRC-N2', to: 'GATE-Q', kind: 'api', defaultStatus: 'Connected', sourceId: 'SRC-02', label: 'API Linkage' },
  { id: 'E3', from: 'SRC-N3', to: 'GATE-Q', kind: 'api', defaultStatus: 'Connected', sourceId: 'SRC-03', label: 'API Batch' },
  { id: 'E4', from: 'SRC-N4', to: 'GATE-Q', kind: 'manual_download', defaultStatus: 'Paused', sourceId: 'SRC-04', label: 'Batch/Paused' },
  { id: 'E5', from: 'GATE-Q', to: 'HUB-CORE', kind: 'api', defaultStatus: 'Connected', label: 'Validated Flow' },
  { id: 'E6', from: 'HUB-CORE', to: 'DST-API', kind: 'api', defaultStatus: 'Connected', label: 'API เส้นทึบ' },
  { id: 'E7', from: 'HUB-CORE', to: 'DST-DL', kind: 'manual_download', defaultStatus: 'Connected', label: 'ดาวน์โหลดเอง (เส้นปะ)' },
  { id: 'E8', from: 'HUB-CORE', to: 'DST-BI', kind: 'api', defaultStatus: 'Connected', label: 'API / DXC' },
  { id: 'E9', from: 'HUB-CORE', to: 'DST-PEND', kind: 'pending_review', defaultStatus: 'Connected', label: 'รอพิจารณา (เทาเรืองแสง)' },
];

export function SimpleNodeGraphView() {
  const { state, runSourceHeartbeatNow, setHeartbeatInterval, toggleSourceStatus } = useAmgoal();
  const [selectedId, setSelectedId] = useState<string>('HUB-CORE');
  const [inspectorTab, setInspectorTab] = useState<'overview' | 'metadata' | 'dictionary'>('overview');
  const [viewMode, setViewMode] = useState<'3d' | 'deep3d' | 'flat'>('3d');
  const [edgeOverrides, setEdgeOverrides] = useState<Record<string, ConnectionState>>({});
  const [countdownSec, setCountdownSec] = useState<number>(state.heartbeatIntervalMin * 60);

  useEffect(() => {
    setCountdownSec(state.heartbeatIntervalMin * 60);
  }, [state.heartbeatIntervalMin]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdownSec((prev) => {
        if (prev <= 1) {
          return state.heartbeatIntervalMin * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.heartbeatIntervalMin]);

  const selectedNode = GRAPH_NODES.find((n) => n.id === selectedId) ?? GRAPH_NODES[5];
  const linkedAsset = state.assets.find((a) => a.id === selectedNode.assetId) ?? state.assets[0];
  const linkedDictionary = useMemo(() => {
    const direct = state.dictionary.filter((d) => d.assetId === linkedAsset.id);
    return direct.length > 0 ? direct : state.dictionary.slice(0, 6);
  }, [state.dictionary, linkedAsset.id]);

  const getEdgeStatus = (edge: GraphEdge): ConnectionState => {
    if (edgeOverrides[edge.id]) return edgeOverrides[edge.id];
    if (edge.sourceId) {
      const src = state.sourceHealth.find((s) => s.id === edge.sourceId);
      if (src) return src.status;
    }
    return edge.defaultStatus;
  };

  const setEdgeConnection = (edgeId: string, status: ConnectionState, sourceId?: string) => {
    if (sourceId) {
      toggleSourceStatus(sourceId, status);
    } else {
      setEdgeOverrides((prev) => ({ ...prev, [edgeId]: status }));
    }
  };

  const connectedNodeIds = new Set<string>([selectedNode.id]);
  GRAPH_EDGES.forEach((e) => {
    if (e.from === selectedNode.id) connectedNodeIds.add(e.to);
    if (e.to === selectedNode.id) connectedNodeIds.add(e.from);
  });

  const relatedEdges = GRAPH_EDGES.filter(
    (e) => e.from === selectedNode.id || e.to === selectedNode.id
  );

  const mm = String(Math.floor(countdownSec / 60)).padStart(2, '0');
  const ss = String(countdownSec % 60).padStart(2, '0');

  const transformStyle =
    viewMode === '3d'
      ? 'perspective(1100px) rotateX(7deg) rotateY(-3deg)'
      : viewMode === 'deep3d'
        ? 'perspective(950px) rotateX(13deg) rotateY(-6deg)'
        : 'none';

  return (
    <div className="space-y-5">
      {/* Header + 3D Mode Switch */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#14243A]">
              แผนภาพสายธารข้อมูล 3D Motion (Node Graph) & ตรวจสอบต้นทาง
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              แสดงการเชื่อมโยงตั้งแต่ต้นทาง → ผลตรวจคุณภาพ → คลังข้อมูล → หน่วยงาน/ผู้ร้องขอ พร้อมดู Metadata และ Data Dictionary ได้ทันที
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 ${
                viewMode === '3d' ? 'bg-white text-[#14243A] shadow-sm' : 'text-slate-600'
              }`}
            >
              มุมมอง 3D Motion
            </button>
            <button
              type="button"
              onClick={() => setViewMode('deep3d')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 ${
                viewMode === 'deep3d' ? 'bg-white text-[#14243A] shadow-sm' : 'text-slate-600'
              }`}
            >
              3D เอียงลึก
            </button>
            <button
              type="button"
              onClick={() => setViewMode('flat')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 ${
                viewMode === 'flat' ? 'bg-white text-[#14243A] shadow-sm' : 'text-slate-600'
              }`}
            >
              มุมมองแบน (2D)
            </button>
          </div>
        </div>

        {/* Legend matching requirement #2 */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <svg width="34" height="8" aria-hidden="true">
              <line x1="0" y1="4" x2="34" y2="4" stroke="#2563EB" strokeWidth="2.5" />
            </svg>
            <span><b>เส้นทึบ</b>: เชื่อมต่อแบบ API</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="34" height="8" aria-hidden="true">
              <line x1="0" y1="4" x2="34" y2="4" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="5 4" />
            </svg>
            <span><b>เส้นปะ</b>: ให้ครั้งคราว / ดาวน์โหลดเอง</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="34" height="8" aria-hidden="true">
              <line x1="0" y1="4" x2="34" y2="4" stroke="#94A3B8" strokeWidth="3" />
            </svg>
            <span><b>เส้นเทาเรืองแสง</b>: อยู่ระหว่างพิจารณาคำขอ</span>
          </div>
          <div className="flex items-center gap-3 font-medium">
            <span className="text-emerald-700">● ยังเชื่อมอยู่</span>
            <span className="text-amber-700">● หยุดชั่วคราว</span>
            <span className="text-red-700">● ตัดการเชื่อมต่อ</span>
          </div>
        </div>
      </div>

      {/* Requirement #3: Source Connection Heartbeat Monitor (every 5-10 min) */}
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#2563EB]" />
            <h2 className="text-sm font-bold text-[#14243A]">
              ตรวจสอบสถานะการเชื่อมต่อแหล่งข้อมูลต้นทางอัตโนมัติ (Heartbeat Health Check)
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label htmlFor="hb-interval" className="text-slate-600">
              รอบการตรวจสอบ:
            </label>
            <select
              id="hb-interval"
              value={state.heartbeatIntervalMin}
              onChange={(e) => setHeartbeatInterval(Number(e.target.value) as 5 | 10 | 15)}
              className="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-medium text-slate-900"
            >
              <option value={5}>ทุกๆ 5 นาที</option>
              <option value={10}>ทุกๆ 10 นาที</option>
              <option value={15}>ทุกๆ 15 นาที</option>
            </select>
            <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2.5 py-1 font-mono tabular-nums text-slate-700">
              <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
              ตรวจรอบถัดไปใน {mm}:{ss}
            </span>
            <button
              type="button"
              onClick={() => {
                runSourceHeartbeatNow();
                setCountdownSec(state.heartbeatIntervalMin * 60);
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded bg-[#2563EB] px-3 py-1.5 font-semibold text-white hover:bg-blue-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              ตรวจสอบเดี๋ยวนี้ (Ping)
            </button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {state.sourceHealth.map((src) => (
            <div
              key={src.id}
              className={`rounded-md border p-3 text-xs ${
                src.status === 'Connected'
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : src.status === 'Paused'
                    ? 'border-amber-200 bg-amber-50/40'
                    : 'border-red-200 bg-red-50/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-bold text-[#14243A]">{src.sourceName}</span>
                <span
                  className={`shrink-0 font-mono text-[11px] font-bold ${
                    src.status === 'Connected'
                      ? 'text-emerald-700'
                      : src.status === 'Paused'
                        ? 'text-amber-700'
                        : 'text-red-700'
                  }`}
                >
                  {src.status === 'Connected'
                    ? 'เชื่อมอยู่'
                    : src.status === 'Paused'
                      ? 'หยุดชั่วคราว'
                      : 'ตัดการเชื่อมต่อ'}
                </span>
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-500 truncate">{src.endpoint}</div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
                <span className="font-mono tabular-nums">
                  {src.status === 'Connected' ? `${src.latencyMs} ms · ${src.uptimePercent}%` : 'ไม่มีสัญญาณตอบรับ'}
                </span>
                <span className="font-mono">{src.lastCheckedAt.slice(11)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main 3D Motion Stage + Right Metadata/Data Dictionary Inspector */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* 3D Canvas Stage (8 cols) */}
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-[#0F1E33] p-4 xl:col-span-8">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
            <span>คลิกที่แต่ละ Node เพื่อดู Metadata / Data Dictionary และควบคุมสถานะเส้นเชื่อมโยง</span>
            <span className="font-mono text-cyan-300">3D Motion Lineage Stage</span>
          </div>

          <div className="py-2">
            <motion.div
              animate={{ transform: transformStyle }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative mx-auto h-[396px] w-[668px] rounded-xl border border-slate-700/80 bg-gradient-to-br from-[#132641] via-[#0F1E33] to-[#0A1424] shadow-2xl"
            >
              {/* Subtle 3D Grid Floor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              {/* SVG Connectors with Solid, Dashed, Glowing Gray & Animated Packets */}
              <svg width="668" height="396" className="pointer-events-none absolute inset-0">
                <defs>
                  <filter id="gray-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                  <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                  </marker>
                  <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#EF4444" />
                  </marker>
                  <marker id="arrow-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#CBD5E1" />
                  </marker>
                </defs>

                {GRAPH_EDGES.map((edge, idx) => {
                  const f = GRAPH_NODES.find((n) => n.id === edge.from)!;
                  const t = GRAPH_NODES.find((n) => n.id === edge.to)!;
                  const status = getEdgeStatus(edge);
                  const activeFocus = edge.from === selectedNode.id || edge.to === selectedNode.id;

                  const x1 = f.x + NODE_W;
                  const y1 = f.y + NODE_H / 2;
                  const x2 = t.x;
                  const y2 = t.y + NODE_H / 2;
                  const cx = (x1 + x2) / 2;
                  const pathD = `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;

                  let strokeColor = '#38BDF8';
                  let marker = 'url(#arrow-blue)';
                  if (edge.kind === 'pending_review') {
                    strokeColor = '#CBD5E1';
                    marker = 'url(#arrow-gray)';
                  } else if (status === 'Paused') {
                    strokeColor = '#F59E0B';
                    marker = 'url(#arrow-amber)';
                  } else if (status === 'Disconnected') {
                    strokeColor = '#EF4444';
                    marker = 'url(#arrow-red)';
                  } else if (edge.kind === 'manual_download') {
                    strokeColor = '#2DD4BF';
                  }

                  const dashArray =
                    status === 'Disconnected'
                      ? '3 6'
                      : edge.kind === 'manual_download'
                        ? '7 5'
                        : undefined;

                  return (
                    <g key={edge.id}>
                      {/* Glowing backdrop for pending review gray line */}
                      {edge.kind === 'pending_review' && (
                        <path
                          d={pathD}
                          fill="none"
                          stroke="#94A3B8"
                          strokeWidth={6}
                          strokeOpacity={0.35}
                          filter="url(#gray-glow)"
                        />
                      )}
                      <path
                        d={pathD}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={activeFocus ? 3 : 2}
                        strokeDasharray={dashArray}
                        strokeOpacity={status === 'Disconnected' ? 0.55 : 0.92}
                        filter={edge.kind === 'pending_review' ? 'url(#gray-glow)' : undefined}
                        markerEnd={marker}
                      />

                      {/* Animated Data Packet along active/pending paths */}
                      {status === 'Connected' && (
                        <circle r={edge.kind === 'pending_review' ? 3.5 : 4} fill={edge.kind === 'pending_review' ? '#E2E8F0' : '#38BDF8'}>
                          <animateMotion
                            dur={`${2.2 + (idx % 3) * 0.45}s`}
                            repeatCount="indefinite"
                            path={pathD}
                          />
                        </circle>
                      )}

                      {/* Status symbol at midpoint if Paused or Disconnected */}
                      {status !== 'Connected' && (
                        <g transform={`translate(${cx}, ${(y1 + y2) / 2})`}>
                          <circle r="9" fill={status === 'Paused' ? '#78350F' : '#7F1D1D'} stroke={strokeColor} strokeWidth="1.5" />
                          <text
                            textAnchor="middle"
                            dy="3.5"
                            fontSize="10"
                            fontWeight="bold"
                            fill="#FFFFFF"
                          >
                            {status === 'Paused' ? 'II' : '✕'}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* 3D Layered Node Cards */}
              {GRAPH_NODES.map((n, i) => {
                const isSelected = n.id === selectedNode.id;
                const isConnected = connectedNodeIds.has(n.id);
                const srcState: SourceHealthStatus | undefined = n.sourceId
                  ? state.sourceHealth.find((s) => s.id === n.sourceId)
                  : undefined;

                return (
                  <motion.button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    animate={{ y: [0, i % 2 === 0 ? -3 : 3, 0] }}
                    transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      left: n.x,
                      top: n.y,
                      width: NODE_W,
                      height: NODE_H,
                      boxShadow: isSelected
                        ? '0 14px 28px rgba(37,99,235,0.45), 0 4px 0 #1D4ED8'
                        : '0 10px 18px rgba(2,6,23,0.55), 0 3px 0 #1E293B',
                    }}
                    className={`absolute flex flex-col justify-between rounded-lg border p-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1B355B] text-white ring-2 ring-cyan-400/40'
                        : isConnected
                          ? 'border-slate-500/80 bg-[#152845] text-slate-100 hover:border-cyan-400/70'
                          : 'border-slate-700 bg-[#101F36] text-slate-300 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-[10px] font-semibold text-cyan-300">
                        {n.category}
                      </span>
                      {srcState ? (
                        <span
                          className={`shrink-0 font-mono text-[10px] font-bold ${
                            srcState.status === 'Connected'
                              ? 'text-emerald-300'
                              : srcState.status === 'Paused'
                                ? 'text-amber-300'
                                : 'text-red-300'
                          }`}
                        >
                          {srcState.status === 'Connected' ? 'ON' : srcState.status === 'Paused' ? 'PAUSE' : 'OFF'}
                        </span>
                      ) : n.qualityBadge ? (
                        <span className="shrink-0 font-mono text-[10px] text-emerald-300">
                          {n.qualityBadge}
                        </span>
                      ) : null}
                    </div>
                    <div>
                      <div className="truncate text-xs font-bold text-white">{n.title}</div>
                      <div className="truncate text-[10px] text-slate-300">{n.subtitle}</div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Inspector Panel (4 cols): Overview/Connection, Metadata, Data Dictionary */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 xl:col-span-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <GitFork className="h-5 w-5 text-[#2563EB]" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold text-[#14243A]">{selectedNode.title}</div>
              <div className="text-xs text-slate-500">{selectedNode.category}</div>
            </div>
          </div>

          {/* 3 Inspector Tabs */}
          <div className="mt-3 flex gap-1 rounded-md bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setInspectorTab('overview')}
              className={`flex-1 rounded py-1.5 ${
                inspectorTab === 'overview' ? 'bg-white text-[#14243A] shadow-sm' : 'text-slate-600'
              }`}
            >
              เส้นเชื่อมโยง
            </button>
            <button
              type="button"
              onClick={() => setInspectorTab('metadata')}
              className={`flex-1 rounded py-1.5 ${
                inspectorTab === 'metadata' ? 'bg-white text-[#14243A] shadow-sm' : 'text-slate-600'
              }`}
            >
              Metadata
            </button>
            <button
              type="button"
              onClick={() => setInspectorTab('dictionary')}
              className={`flex-1 rounded py-1.5 ${
                inspectorTab === 'dictionary' ? 'bg-white text-[#14243A] shadow-sm' : 'text-slate-600'
              }`}
            >
              Dictionary
            </button>
          </div>

          {inspectorTab === 'overview' && (
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded border border-slate-200 bg-slate-50 p-3">
                <div className="font-semibold text-slate-700">คำอธิบายการทำงานและมาตรฐาน</div>
                <div className="mt-1 text-slate-600">{selectedNode.securityNote}</div>
              </div>

              <div>
                <div className="mb-2 font-bold text-[#14243A]">
                  ควบคุมสถานะเส้นเชื่อมโยงที่เกี่ยวข้อง ({relatedEdges.length} เส้น)
                </div>
                <div className="space-y-2">
                  {relatedEdges.map((e) => {
                    const st = getEdgeStatus(e);
                    return (
                      <div key={e.id} className="rounded border border-slate-200 p-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-800">
                            {e.from} → {e.to}
                          </span>
                          <span className="font-mono text-[11px] text-[#2563EB]">{e.label}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEdgeConnection(e.id, 'Connected', e.sourceId)}
                            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold ${
                              st === 'Connected'
                                ? 'bg-emerald-700 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            <PlayCircle className="h-3 w-3" />
                            เชื่อมอยู่
                          </button>
                          <button
                            type="button"
                            onClick={() => setEdgeConnection(e.id, 'Paused', e.sourceId)}
                            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold ${
                              st === 'Paused'
                                ? 'bg-amber-600 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            <PauseCircle className="h-3 w-3" />
                            หยุดชั่วคราว
                          </button>
                          <button
                            type="button"
                            onClick={() => setEdgeConnection(e.id, 'Disconnected', e.sourceId)}
                            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold ${
                              st === 'Disconnected'
                                ? 'bg-red-700 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            <WifiOff className="h-3 w-3" />
                            ตัดเชื่อมต่อ
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {inspectorTab === 'metadata' && (
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#14243A]">
                <Database className="h-4 w-4 text-[#2563EB]" />
                รายละเอียด Metadata ({linkedAsset.id})
              </div>
              <dl className="divide-y divide-slate-100 rounded border border-slate-200 bg-slate-50/70">
                <div className="flex justify-between gap-2 p-2">
                  <dt className="text-slate-500">ชื่อชุดข้อมูล</dt>
                  <dd className="text-right font-semibold text-slate-900">{linkedAsset.thaiName}</dd>
                </div>
                <div className="flex justify-between gap-2 p-2">
                  <dt className="text-slate-500">ประเภท DGA</dt>
                  <dd className="font-semibold text-[#2563EB]">{linkedAsset.dgaCategory ?? 'ข้อมูลระเบียน'}</dd>
                </div>
                <div className="flex justify-between gap-2 p-2">
                  <dt className="text-slate-500">ชั้นความลับ</dt>
                  <dd className="font-mono font-bold text-slate-900">{linkedAsset.classification}</dd>
                </div>
                <div className="flex justify-between gap-2 p-2">
                  <dt className="text-slate-500">สกุลไฟล์ / API</dt>
                  <dd className="font-mono">{(linkedAsset.formats ?? ['API']).join(', ')}</dd>
                </div>
                <div className="flex justify-between gap-2 p-2">
                  <dt className="text-slate-500">เจ้าของข้อมูล</dt>
                  <dd className="text-right">{linkedAsset.owner}</dd>
                </div>
                <div className="flex justify-between gap-2 p-2">
                  <dt className="text-slate-500">ตาราง / DB</dt>
                  <dd className="font-mono">{linkedAsset.technicalMetadata.table}</dd>
                </div>
                <div className="flex justify-between gap-2 p-2">
                  <dt className="text-slate-500">คะแนนคุณภาพ</dt>
                  <dd className="font-mono font-bold text-emerald-700">{linkedAsset.qualityScore}%</dd>
                </div>
              </dl>
            </div>
          )}

          {inspectorTab === 'dictionary' && (
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#14243A]">
                <BookText className="h-4 w-4 text-[#14B8A6]" />
                Data Dictionary ({linkedDictionary.length} ฟิลด์ตัวอย่าง)
              </div>
              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {linkedDictionary.map((field) => (
                  <div key={field.id} className="rounded border border-slate-200 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono font-bold text-[#14243A]">
                        <FileCode2 className="h-3.5 w-3.5 text-[#2563EB]" />
                        {field.fieldName}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {field.dataType}({field.length})
                      </span>
                    </div>
                    <div className="mt-0.5 font-medium text-slate-800">{field.thaiFieldName}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                      <span>{field.classification}</span>
                      <span>·</span>
                      <span>{field.qualityRule}</span>
                      {field.sensitiveData && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-0.5 font-semibold text-amber-700">
                            <CheckCircle2 className="h-3 w-3" /> PDPA Masked
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
