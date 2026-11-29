import { useState } from 'react';
import { GitFork } from 'lucide-react';

interface SimpleNode {
  id: string;
  stage: number;
  title: string;
  subtitle: string;
  category: string;
  securityNote: string;
  x: number;
  y: number;
}

const NODE_W = 180;

const SIMPLE_NODES: SimpleNode[] = [
  { id: 'N1', stage: 1, title: 'สถาบันการเงิน & VASP', subtitle: 'รายงาน STR/CTR จำลอง', category: '1. แหล่งข้อมูลต้นทาง', securityNote: 'ส่งข้อมูลเข้ารหัส mTLS Batch/Stream', x: 12, y: 40 },
  { id: 'N2', stage: 1, title: 'หน่วยงานรัฐพันธมิตร', subtitle: 'ทะเบียนราษฎร/นิติบุคคลจำลอง', category: '1. แหล่งข้อมูลต้นทาง', securityNote: 'เชื่อมโยงตามข้อตกลง MOU', x: 12, y: 175 },
  { id: 'N3', stage: 2, title: 'ตรวจคุณภาพ & PDPA', subtitle: 'ตรวจความถูกต้อง & Masking', category: '2. กลั่นกรองและคุ้มครอง', securityNote: 'แทนที่ข้อมูลบุคคลด้วย Token', x: 218, y: 108 },
  { id: 'N4', stage: 3, title: 'คลังข้อมูล AMGOAL', subtitle: 'จัดเก็บและแบ่งชั้นความลับ', category: '3. คลังข้อมูลกลาง', securityNote: 'บันทึก Audit ทุกการเข้าถึง', x: 424, y: 108 },
  { id: 'N5', stage: 4, title: 'บริการ API ปลอดภัยสูง', subtitle: 'ส่งต่อข้อมูลข้ามหน่วยงาน', category: '4. การนำไปใช้งาน', securityNote: 'ยืนยันตัวตน OAuth 2.0 + Rate Limit', x: 630, y: 20 },
  { id: 'N6', stage: 4, title: 'ดาวน์โหลดแบบควบคุม', subtitle: 'Export เฉพาะรายการที่อนุมัติ', category: '4. การนำไปใช้งาน', securityNote: 'บล็อกข้อมูล RESTRICTED อัตโนมัติ', x: 630, y: 135 },
  { id: 'N7', stage: 4, title: 'Dashboard ผู้บริหาร', subtitle: 'สถิติรวม K-Anonymity', category: '4. การนำไปใช้งาน', securityNote: 'แสดงสถิติรวม ไม่เปิดเผยตัวบุคคล', x: 630, y: 250 },
];

const SIMPLE_EDGES: Array<{ from: string; to: string }> = [
  { from: 'N1', to: 'N3' },
  { from: 'N2', to: 'N3' },
  { from: 'N3', to: 'N4' },
  { from: 'N4', to: 'N5' },
  { from: 'N4', to: 'N6' },
  { from: 'N4', to: 'N7' },
];

export function SimpleNodeGraphView() {
  const [selectedId, setSelectedId] = useState('N4');
  const selected = SIMPLE_NODES.find((n) => n.id === selectedId) ?? SIMPLE_NODES[0];

  const connectedIds = new Set<string>([selected.id]);
  SIMPLE_EDGES.forEach((e) => {
    if (e.from === selected.id) connectedIds.add(e.to);
    if (e.to === selected.id) connectedIds.add(e.from);
  });

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-[#14243A]">
          สายธารข้อมูล (Data Lineage Node Graph)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          คลิกเลือกที่แต่ละกล่อง (Node) เพื่อดูเส้นทางข้อมูลตั้งแต่ต้นทาง จนถึงการนำไปใช้ผ่าน API, การดาวน์โหลด และ Dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 xl:col-span-3">
          <div className="relative h-[350px] w-[824px]">
            <svg width="824" height="350" className="pointer-events-none absolute inset-0">
              <defs>
                <marker id="simple-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
                </marker>
              </defs>
              {SIMPLE_EDGES.map((e) => {
                const f = SIMPLE_NODES.find((n) => n.id === e.from)!;
                const t = SIMPLE_NODES.find((n) => n.id === e.to)!;
                const active = e.from === selected.id || e.to === selected.id;
                const x1 = f.x + NODE_W;
                const y1 = f.y + 40;
                const x2 = t.x;
                const y2 = t.y + 40;
                const cx = (x1 + x2) / 2;
                return (
                  <path
                    key={`${e.from}-${e.to}`}
                    d={`M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={active ? '#2563EB' : '#94A3B8'}
                    strokeWidth={active ? 2.5 : 1.5}
                    markerEnd="url(#simple-arrow)"
                  />
                );
              })}
            </svg>

            {SIMPLE_NODES.map((n) => {
              const isSelected = n.id === selected.id;
              const isConnected = connectedIds.has(n.id);
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelectedId(n.id)}
                  style={{ left: n.x, top: n.y, width: NODE_W }}
                  className={`absolute rounded-lg border p-3 text-left transition-none ${
                    isSelected
                      ? 'border-[#2563EB] bg-blue-50 ring-2 ring-[#2563EB]/30'
                      : isConnected
                        ? 'border-slate-300 bg-white'
                        : 'border-slate-200 bg-white opacity-60'
                  }`}
                >
                  <div className="truncate text-[10px] font-semibold text-[#2563EB]">{n.category}</div>
                  <div className="mt-1 truncate text-xs font-bold text-[#14243A]">{n.title}</div>
                  <div className="mt-0.5 truncate text-[11px] text-slate-600">{n.subtitle}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <GitFork className="h-5 w-5 text-[#2563EB]" />
            <div className="text-base font-bold text-[#14243A]">รายละเอียดจุดที่เลือก</div>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <div>
              <div className="text-xs text-slate-500">ขั้นตอน</div>
              <div className="font-semibold text-[#2563EB]">{selected.category}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">ชื่อโหนด</div>
              <div className="font-bold text-[#14243A]">{selected.title}</div>
              <div className="text-xs text-slate-600">{selected.subtitle}</div>
            </div>
            <div className="rounded border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <div className="font-bold">การควบคุมความปลอดภัย:</div>
              <div className="mt-1">{selected.securityNote}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
