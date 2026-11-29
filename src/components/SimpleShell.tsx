import { useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  CheckCircle2,
  GitFork,
  LayoutDashboard,
  Menu,
  RotateCcw,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import { useAmgoal } from '../context/AmgoalContext';
import type { RoleId } from '../types/amgoal';

const NAV_ITEMS = [
  {
    to: '/',
    label: '1. ภาพรวมระบบ',
    desc: 'สถิติ API/Export · คุณภาพ 6 มิติ · Platform กลาง',
    icon: LayoutDashboard,
  },
  {
    to: '/node-graph',
    label: '2. สายธารข้อมูล 3D',
    desc: 'เชื่อมโยง 3D · Metadata · Heartbeat ต้นทาง',
    icon: GitFork,
  },
  {
    to: '/quality-pdpa',
    label: '3. คุณภาพข้อมูล & Sandbox',
    desc: 'Motion Dashboard · เกณฑ์ตรวจ · เปิด/ปิดตา PDPA',
    icon: ShieldCheck,
  },
  {
    to: '/lifecycle-approval',
    label: '4. วงจรชีวิต & การอนุมัติ',
    desc: 'Milestone 1 ปี · ความคุ้มค่า · คิวอนุมัติ',
    icon: Workflow,
  },
  {
    to: '/api-audit',
    label: '5. ทดสอบ API 3D & Audit',
    desc: 'จำลอง Node Server · ใบรับรองประทับเวลา',
    icon: Activity,
  },
  {
    to: '/docs',
    label: '6. คู่มือ & มาตรฐานอ้างอิง',
    desc: 'คำแนะนำสำหรับผู้เริ่มต้น & DGA / FATF / PDPA',
    icon: BookOpen,
  },
];

const SIMPLE_ROLES: Array<{ id: RoleId; label: string }> = [
  { id: 'steward', label: 'ผู้ดูแลข้อมูล (Data Steward)' },
  { id: 'owner', label: 'เจ้าของข้อมูล / ผู้อนุมัติ (Data Owner)' },
  { id: 'dpo', label: 'เจ้าหน้าที่ PDPA (DPO)' },
  { id: 'security_officer', label: 'เจ้าหน้าที่ความมั่นคงปลอดภัย (Security)' },
  { id: 'analyst', label: 'นักวิเคราะห์ข้อมูล (Data Analyst)' },
];

export function SimpleShell({ children }: { children: ReactNode }) {
  const { state, banner, clearBanner, setRole, resetDemoData } = useAmgoal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pendingCount = state.approvals.filter((a) => a.status === 'Pending').length;

  const sidebar = (
    <div className="flex h-full flex-col bg-[#0B1728] text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
        <div className="flex items-center gap-3">
          <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
            <rect x="2" y="2" width="28" height="28" rx="6" fill="#14243A" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M16 7L24 12V20L16 25L8 20V12L16 7Z" stroke="#14B8A6" strokeWidth="1.6" />
            <circle cx="16" cy="16" r="3" fill="#22D3EE" />
          </svg>
          <div>
            <div className="font-display text-lg font-bold tracking-tight text-white">AMGOAL</div>
            <div className="text-xs text-slate-400">ระบบธรรมาภิบาลข้อมูล ปปง.</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="ปิดเมนู"
          className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="เมนูหลัก" className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const showBadge = item.to === '/lifecycle-approval' && pendingCount > 0;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-start gap-3 rounded-md px-3.5 py-3 text-left transition-none ${
                  isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`
              }
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-sm font-semibold">
                  <span className="truncate">{item.label}</span>
                  {showBadge && (
                    <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-xs font-bold tabular-nums text-amber-300">
                      {pendingCount}
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-xs opacity-75">{item.desc}</div>
              </div>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 px-5 py-4 text-xs text-slate-400">
        <div className="font-semibold text-slate-200">DEMO DATA — NOT REAL AMLO DATA</div>
        <div className="mt-1 text-slate-400">รุ่นใช้งานง่ายสำหรับสาธิตแนวคิดและเริ่มต้นใช้งาน</div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F4F7FA] text-[#1E293B]">
      <aside className="hidden w-[272px] shrink-0 border-r border-slate-800 lg:block">
        <div className="sticky top-0 h-screen">{sidebar}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <aside className="relative z-10 w-[280px] max-w-[85vw]">{sidebar}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="เปิดเมนูนำทาง"
              className="rounded border border-slate-300 p-1.5 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="text-sm font-bold text-[#14243A]">
                AMGOAL · ต้นแบบระบบธรรมาภิบาลข้อมูลสำนักงาน ปปง.
              </div>
              <div className="text-xs text-amber-800">
                Mockup / ข้อมูลจำลองทั้งหมด (ไม่มีข้อมูลจริงของทางราชการ)
              </div>
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <div className="flex items-center gap-2">
              <label htmlFor="simple-role-select" className="text-xs font-medium text-slate-600">
                บทบาทจำลอง:
              </label>
              <select
                id="simple-role-select"
                value={state.role}
                onChange={(e) => setRole(e.target.value as RoleId)}
                className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-900"
              >
                {SIMPLE_ROLES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              เริ่มใหม่ (Reset)
            </button>
          </div>
        </header>

        {banner && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-center justify-between gap-4 border-b px-4 py-2.5 text-sm font-medium sm:px-6 ${
              banner.kind === 'error'
                ? 'border-red-200 bg-red-50 text-red-900'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900'
            }`}
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {banner.text}
            </span>
            <button type="button" onClick={clearBanner} className="text-xs font-semibold underline">
              ปิด
            </button>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
