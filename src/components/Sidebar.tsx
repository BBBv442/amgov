import {
  Activity,
  BookOpen,
  GitFork,
  LayoutDashboard,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import type { NavTab, UserRole } from '../types/governance';
import { ROLE_LABELS } from '../utils/governanceLogic';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  role: UserRole;
  onChangeRole: (role: UserRole) => void;
  pendingCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavTab;
  labelTh: string;
  subtitle: string;
  icon: typeof LayoutDashboard;
}> = [
  {
    id: 'overview',
    labelTh: 'ภาพรวมธรรมาภิบาล',
    subtitle: 'FATF & PDPA Overview',
    icon: LayoutDashboard,
  },
  {
    id: 'lineage',
    labelTh: 'Node Graph การใช้ข้อมูล',
    subtitle: 'API · Download · Dashboard',
    icon: GitFork,
  },
  {
    id: 'quality',
    labelTh: 'คุณภาพข้อมูลและ PDPA',
    subtitle: '6-Dimension & Masking',
    icon: ShieldCheck,
  },
  {
    id: 'lifecycle',
    labelTh: 'วงจรชีวิตและการอนุมัติ',
    subtitle: 'Lifecycle & Approvals',
    icon: Workflow,
  },
  {
    id: 'api-audit',
    labelTh: 'API Security & Audit',
    subtitle: 'mTLS Gateway & Traceability',
    icon: Activity,
  },
  {
    id: 'docs',
    labelTh: 'เอกสารประกอบการใช้งาน',
    subtitle: 'User Manual & GitHub Guide',
    icon: BookOpen,
  },
];

export function Sidebar({
  activeTab,
  onSelectTab,
  role,
  onChangeRole,
  pendingCount,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const sidebarBody = (
    <div className="flex h-full flex-col justify-between bg-slate-900 text-slate-100">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-5">
          <div>
            <div className="font-display text-lg font-bold tracking-tight text-white">
              AMGOAL
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              ระบบธรรมาภิบาลข้อมูล สำนักงาน ปปง.
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="ปิดเมนูนำทาง"
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="เมนูหลักระบบ AMGOAL" className="px-3 py-4">
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    onCloseMobile();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'bg-amber-600/20 text-white'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-amber-400' : 'text-slate-400'
                      }`}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {item.labelTh}
                      </span>
                      <span className="block truncate text-[11px] text-slate-400">
                        {item.subtitle}
                      </span>
                    </span>
                  </span>
                  {item.id === 'lifecycle' && pendingCount > 0 && (
                    <span className="ml-2 shrink-0 rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-amber-300">
                      {pendingCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      <div className="border-t border-slate-800 p-4">
        <label
          htmlFor="role-switcher"
          className="block text-xs font-medium text-slate-300"
        >
          บทบาทผู้ใช้งาน (RBAC / PDPA)
        </label>
        <select
          id="role-switcher"
          value={role}
          onChange={(e) => onChangeRole(e.target.value as UserRole)}
          className="mt-2 w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-2 text-xs text-slate-100 focus:border-amber-500 focus:outline-none"
        >
          <option value="steward">Data Steward (ผู้ดูแลข้อมูล ปปง.)</option>
          <option value="dpo">DPO (คุ้มครองข้อมูลส่วนบุคคล)</option>
          <option value="analyst">FIU Analyst (นักวิเคราะห์)</option>
        </select>
        <div className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
          {ROLE_LABELS[role].orgUnit}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-[264px] shrink-0 border-r border-slate-800 lg:block">
        <div className="sticky top-0 h-screen">{sidebarBody}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[85vw] shadow-xl">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
