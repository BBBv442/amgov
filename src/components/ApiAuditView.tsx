import { useState } from 'react';
import { Download, Play, Search } from 'lucide-react';
import type { ApiEndpoint, AuditLogEntry, ConsumptionChannel } from '../types/governance';
import { formatAuditCsv } from '../utils/governanceLogic';

interface ApiAuditViewProps {
  endpoints: ApiEndpoint[];
  auditLogs: AuditLogEntry[];
  onSimulateApiCall: (endpointId: string) => void;
}

export function ApiAuditView({
  endpoints,
  auditLogs,
  onSimulateApiCall,
}: ApiAuditViewProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [channelFilter, setChannelFilter] = useState<
    'all' | ConsumptionChannel | 'governance'
  >('all');

  const filteredLogs = auditLogs.filter((log) => {
    const matchesChannel =
      channelFilter === 'all' || log.channel === channelFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      log.id.toLowerCase().includes(q) ||
      log.actor.toLowerCase().includes(q) ||
      log.targetName.toLowerCase().includes(q) ||
      log.detail.toLowerCase().includes(q);
    return matchesChannel && matchesQuery;
  });

  const handleDownloadCsv = () => {
    const csvContent = '\uFEFF' + formatAuditCsv(filteredLogs);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `amgoal-audit-trail-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* High-Security API Gateway Registry */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="border-b border-slate-100 pb-4">
          <h1 className="text-xl font-bold text-slate-900">
            API ความปลอดภัยระดับสูงและบันทึกการตรวจสอบย้อนกลับ (API Security & Audit Trail)
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            การเชื่อมต่อแลกเปลี่ยนข้อมูลระหว่าง ปปง., หน่วยงานรัฐ, สถาบันการเงิน และ FIU ต่างประเทศ ผ่านมาตรฐาน mTLS 1.3 + OAuth 2.0 FAPI
          </p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Endpoint & ช่องทาง</th>
                <th className="py-2.5 pr-4">มาตรการความปลอดภัย</th>
                <th className="py-2.5 pr-4">ตัวกรอง PDPA</th>
                <th className="py-2.5 pr-4 text-right">เรียกใช้วันนี้</th>
                <th className="py-2.5 text-right">ทดสอบบันทึก Trace</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {endpoints.map((ep) => (
                <tr key={ep.id} className="align-top hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-900">
                        {ep.method}
                      </span>
                      <span className="font-mono text-xs text-slate-800">
                        {ep.path}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-slate-600">
                      {ep.titleTh}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                      Scope: {ep.authScope} · {ep.fatfRef}
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-800">
                    <div className="font-mono text-[11px] font-medium">
                      {ep.securityProtocol}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Rate Limit: {ep.rateLimitPerMin} req/min · Avg{' '}
                      {ep.avgLatencyMs}ms
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-xs leading-relaxed text-slate-700">
                    {ep.pdpaFilter}
                  </td>
                  <td className="py-3.5 pr-4 text-right font-mono text-xs font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                    {ep.callsToday.toLocaleString('en-US')}
                  </td>
                  <td className="py-3.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSimulateApiCall(ep.id)}
                      aria-label={`จำลองเรียกใช้ ${ep.path}`}
                      className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                    >
                      <Play className="h-3 w-3" />
                      <span>จำลอง Call</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Immutable Audit Trail */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              บันทึกการตรวจสอบย้อนกลับทุกขั้นตอน (Immutable Audit Trail)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              แสดงทั้งหมด {filteredLogs.length} รายการ (ไม่สามารถแก้ไขหรือลบบันทึกย้อนหลังได้)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <label htmlFor="audit-search" className="sr-only">
                ค้นหาบันทึก Audit Trail
              </label>
              <input
                id="audit-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ค้นหาผู้ใช้งาน, Endpoint, รายละเอียด..."
                className="w-64 rounded-md border border-slate-300 bg-white py-2 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <label htmlFor="audit-channel-filter" className="sr-only">
              กรองตามช่องทาง
            </label>
            <select
              id="audit-channel-filter"
              value={channelFilter}
              onChange={(e) =>
                setChannelFilter(
                  e.target.value as 'all' | ConsumptionChannel | 'governance'
                )
              }
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 focus:border-slate-900 focus:outline-none"
            >
              <option value="all">ทุกช่องทาง</option>
              <option value="api">API Call</option>
              <option value="download">File Download</option>
              <option value="dashboard">Dashboard Sync</option>
              <option value="governance">Governance / Approval</option>
            </select>

            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>ส่งออก CSV</span>
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">เวลา / Audit ID</th>
                <th className="py-2.5 pr-4">ผู้ดำเนินการ</th>
                <th className="py-2.5 pr-4">กิจกรรม & เป้าหมาย</th>
                <th className="py-2.5 pr-4">นโยบาย PDPA & ความปลอดภัย</th>
                <th className="py-2.5 text-right">ผลลัพธ์</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-8 text-center text-xs text-slate-500"
                  >
                    ไม่พบบันทึกที่ตรงกับคำค้นหา
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="align-top hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-mono text-[11px] tabular-nums text-slate-600 whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{log.id}</div>
                      <div className="mt-0.5">
                        {new Date(log.timestamp).toLocaleString('th-TH')}
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      <div className="font-medium text-slate-900">
                        {log.actor}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {log.actorRole}
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      <div className="font-mono text-[11px] font-semibold text-slate-800">
                        {log.actionType} · {log.channel.toUpperCase()}
                      </div>
                      <div className="mt-0.5 font-medium text-slate-900">
                        {log.targetName}
                      </div>
                      <div className="mt-0.5 text-slate-600">{log.detail}</div>
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-700">
                      <div>{log.pdpaPolicyApplied}</div>
                      <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                        {log.securityMethod}
                      </div>
                    </td>
                    <td className="py-3 text-right font-mono text-xs font-semibold whitespace-nowrap">
                      <span
                        className={
                          log.result === 'SUCCESS'
                            ? 'text-emerald-700'
                            : log.result === 'MASKED'
                              ? 'text-amber-700'
                              : 'text-red-700'
                        }
                      >
                        {log.result}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
