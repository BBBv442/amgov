import { useState } from 'react';
import { Download, Play } from 'lucide-react';
import { useAmgoal } from '../context/AmgoalContext';
import { exportRowsToCsv } from '../utils/amgoalEngine';

export function SimpleApiAuditView() {
  const { state, simulateApiCall } = useAmgoal();
  const [selectedApiId, setSelectedApiId] = useState(state.apis[0]?.id ?? 'DEMO-API-001');
  const [apiResponse, setApiResponse] = useState<string | null>(null);

  const featuredApis = state.apis.slice(0, 5);
  const selectedApi = state.apis.find((a) => a.id === selectedApiId) ?? state.apis[0];
  const recentLogs = state.auditEvents.slice(0, 12);

  const handleTestApi = () => {
    const res = simulateApiCall(selectedApi.id, '{"customerToken":"DEMO-CUST-0001"}');
    setApiResponse(JSON.stringify(res.responseJson, null, 2));
  };

  const handleDownloadLogs = () => {
    const csv = exportRowsToCsv(
      ['AuditID', 'Timestamp', 'User', 'Action', 'ObjectID', 'Result'],
      state.auditEvents.slice(0, 50).map((e) => [e.id, e.timestamp, e.user, e.action, e.objectId, e.result])
    );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'amgoal-audit-log.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-[#14243A]">
          ทดสอบเชื่อมต่อ API & ประวัติการใช้งานย้อนหลัง (Audit Log)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          ทดลองเรียกใช้ API จำลองและตรวจสอบว่าระบบบันทึกประวัติการใช้งานทุกขั้นตอนไว้ใน Audit Log
        </p>
      </div>

      {/* Simple API Console */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#14243A]">1. ทดลองเรียกใช้ API (คลิกเดียว)</h2>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedApi.id}
            onChange={(e) => { setSelectedApiId(e.target.value); setApiResponse(null); }}
            aria-label="เลือก API ที่ต้องการทดสอบ"
            className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm font-mono"
          >
            {featuredApis.map((api) => (
              <option key={api.id} value={api.id}>
                {api.method} {api.endpoint} ({api.classification})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleTestApi}
            className="inline-flex items-center gap-2 rounded bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Play className="h-4 w-4" />
            ทดสอบส่งคำขอ API
          </button>
        </div>

        <div className="text-xs text-slate-600">
          การยืนยันตัวตน: <span className="font-mono font-semibold">{selectedApi.authentication}</span> · ขอบเขตสิทธิ์: <span className="font-mono">{selectedApi.authorizationScope}</span>
        </div>

        {apiResponse && (
          <pre className="overflow-x-auto rounded-md bg-slate-900 p-4 font-mono text-xs text-emerald-300">
            {apiResponse}
          </pre>
        )}
      </div>

      {/* Simple Audit Log */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#14243A]">
            2. ประวัติการตรวจสอบย้อนหลังล่าสุด ({state.auditEvents.length} รายการ)
          </h2>
          <button
            type="button"
            onClick={handleDownloadLogs}
            className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            ดาวน์โหลด CSV
          </button>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                <th className="p-3">รหัสบันทึก</th>
                <th className="p-3">ผู้ดำเนินการ</th>
                <th className="p-3">กิจกรรม</th>
                <th className="p-3">ชุดข้อมูล / API</th>
                <th className="p-3">ผลลัพธ์</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.map((ev) => (
                <tr key={ev.id} className="border-b border-slate-100">
                  <td className="p-3 font-mono text-xs font-semibold">{ev.id}</td>
                  <td className="p-3 text-xs">{ev.user}</td>
                  <td className="p-3 text-xs font-semibold">{ev.action}</td>
                  <td className="p-3 font-mono text-xs">{ev.objectId}</td>
                  <td className={`p-3 font-mono text-xs font-bold ${ev.result === 'BLOCKED' ? 'text-red-700' : 'text-emerald-700'}`}>
                    {ev.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function SimpleDocsView() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-[#14243A]">
          คู่มือผู้เริ่มต้น & มาตรฐานอ้างอิง (AMGOAL Documentation)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          สรุปแนวคิดการออกแบบระบบธรรมาภิบาลข้อมูล ปปง. และคู่มือการใช้งานฉบับเข้าใจง่าย
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2 text-sm">
          <h2 className="text-base font-bold text-[#14243A]">มาตรฐานและกฎหมายที่ใช้อ้างอิงแนวคิด</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-slate-700">
            <li><b>FATF & FIU Best Practices</b>: การบริหารข้อมูลข่าวกรองทางการเงินอย่างมีคุณภาพและประสานงานข้ามหน่วยงาน</li>
            <li><b>PDPA พ.ศ. 2562</b>: หลักการ Data Minimization, Purpose Limitation และ Masking ข้อมูลส่วนบุคคล</li>
            <li><b>Zero Trust & mTLS / OAuth 2.0</b>: แนวคิดการตรวจสอบสิทธิ์และความปลอดภัยในการแลกเปลี่ยน API</li>
          </ul>
          <p className="pt-2 text-xs text-amber-800">
            * หมายเหตุ: ต้นแบบนี้จัดทำเพื่อสาธิตแนวคิดเท่านั้น ไม่ถือเป็นการรับรองความสอดคล้องทางกฎหมาย
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2 text-sm">
          <h2 className="text-base font-bold text-[#14243A]">เอกสารประกอบฉบับเต็มบน GitHub</h2>
          <p className="text-slate-600">
            สำหรับผู้พัฒนาหรือคณะทำงานที่ต้องการศึกษาเชิงลึก สามารถเปิดอ่านเอกสารครบทั้ง 20 ฉบับได้ที่โฟลเดอร์ <code className="font-mono text-xs">/docs/</code> และ <code className="font-mono text-xs">README.md</code> ใน Repository:
          </p>
          <ul className="list-disc space-y-1 pl-5 font-mono text-xs text-slate-700">
            <li>docs/01-system-overview.md — ภาพรวมระบบ</li>
            <li>docs/03-system-architecture.md — สถาปัตยกรรมและ Mermaid Diagram</li>
            <li>docs/17-user-manual-thai.md — คู่มือการใช้งานภาษาไทย</li>
            <li>docs/19-github-deployment-and-mockup-guide.md — การ Deploy ขึ้น GitHub Pages</li>
            <li>docs/20-glossary.md — พจนานุกรมคำศัพท์ 116 คำ</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
