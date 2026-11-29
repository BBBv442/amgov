import { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Lock,
  Play,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAmgoal } from '../context/AmgoalContext';
import { exportRowsToCsv } from '../utils/amgoalEngine';

type SimPhase = 'idle' | 'sending' | 'processing' | 'returning' | 'done';

interface ApiCertificate {
  certId: string;
  endpoint: string;
  method: string;
  statusCode: number;
  latencyMs: number;
  auditId: string;
  timestampIso: string;
  timestampThai: string;
  digestHex: string;
  role: string;
}

export function SimpleApiAuditView() {
  const { state, simulateApiCall } = useAmgoal();
  const [selectedApiId, setSelectedApiId] = useState(state.apis[0]?.id ?? 'DEMO-API-001');
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [phase, setPhase] = useState<SimPhase>('idle');
  const [certificate, setCertificate] = useState<ApiCertificate | null>(null);
  const timersRef = useRef<number[]>([]);

  const featuredApis = state.apis.slice(0, 6);
  const selectedApi = state.apis.find((a) => a.id === selectedApiId) ?? state.apis[0];
  const recentLogs = state.auditEvents.slice(0, 12);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleTestApi = () => {
    clearTimers();
    setPhase('sending');
    setApiResponse(null);
    setCertificate(null);

    const t1 = window.setTimeout(() => setPhase('processing'), 420);
    const t2 = window.setTimeout(() => setPhase('returning'), 880);
    const t3 = window.setTimeout(() => {
      const res = simulateApiCall(selectedApi.id, '{"customerToken":"DEMO-CUST-0001"}');
      const now = new Date();
      const thaiTime = now.toLocaleString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      const digestHex = Array.from(res.auditId + selectedApi.id + res.latencyMs)
        .map((c) => c.charCodeAt(0).toString(16))
        .join('')
        .padEnd(32, 'a9f4')
        .slice(0, 32);

      setCertificate({
        certId: `CERT-API-${Date.now().toString().slice(-6)}`,
        endpoint: selectedApi.endpoint,
        method: selectedApi.method,
        statusCode: res.statusCode,
        latencyMs: res.latencyMs,
        auditId: res.auditId,
        timestampIso: now.toISOString(),
        timestampThai: thaiTime,
        digestHex,
        role: state.role,
      });
      setApiResponse(JSON.stringify(res.responseJson, null, 2));
      setPhase('done');
    }, 1300);

    timersRef.current = [t1, t2, t3];
  };

  const handleDownloadCertificate = () => {
    if (!certificate) return;
    const text = [
      '=== AMGOAL API VERIFICATION CERTIFICATE (DEMO SIMULATION) ===',
      `Certificate ID : ${certificate.certId}`,
      `Timestamp (TH) : ${certificate.timestampThai}`,
      `Timestamp (ISO): ${certificate.timestampIso}`,
      `Endpoint       : ${certificate.method} ${certificate.endpoint}`,
      `HTTP Status    : ${certificate.statusCode} OK`,
      `Latency        : ${certificate.latencyMs} ms`,
      `Actor Role     : ${certificate.role}`,
      `Audit Log ID   : ${certificate.auditId}`,
      `Verify Hash    : sha256:${certificate.digestHex}`,
      'Notice         : DEMO DATA — NOT REAL AMLO DATA',
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${certificate.certId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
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

  const packetProgress =
    phase === 'idle'
      ? 0
      : phase === 'sending'
        ? 50
        : phase === 'processing'
          ? 88
          : phase === 'returning'
            ? 35
            : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-[#14243A]">
          จำลองการทดสอบ API แบบ 3D Motion Node Server & ประวัติ Audit Log
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          แสดงการส่งคำขอจากหน่วยงานผู้ร้องขอผ่าน Zero Trust Gateway ไปยัง Node Server พร้อมออกใบรับรองประทับเวลาและบันทึก Audit Trail
        </p>
      </div>

      {/* Req #9: 3D Motion Node Server API Test Console */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#14243A]">
            1. ห้องทดสอบ API แบบ 3D Motion & ออกผลรับรองประทับเวลา
          </h2>
          <span className="font-mono text-xs text-slate-500">
            สถานะจำลอง:{' '}
            <b className="text-[#2563EB]">
              {phase === 'idle'
                ? 'พร้อมส่งคำขอ'
                : phase === 'sending'
                  ? 'กำลังส่ง Request ไปยัง Node Server...'
                  : phase === 'processing'
                    ? 'Node Server กำลังตรวจสอบสิทธิ์ & กรอง PDPA...'
                    : phase === 'returning'
                      ? 'กำลังส่ง Response กลับสู่ผู้เรียกใช้...'
                      : 'ทดสอบสำเร็จ — ออกใบรับรองแล้ว'}
            </b>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedApi.id}
            onChange={(e) => {
              setSelectedApiId(e.target.value);
              setApiResponse(null);
              setCertificate(null);
              setPhase('idle');
            }}
            aria-label="เลือก API ที่ต้องการทดสอบ"
            className="w-full min-w-0 max-w-full rounded border border-slate-300 px-3 py-2 font-mono text-sm sm:flex-1"
          >
            {featuredApis.map((api) => (
              <option key={api.id} value={api.id}>
                {api.method} {api.endpoint} ({api.classification})
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={phase === 'sending' || phase === 'processing' || phase === 'returning'}
            onClick={handleTestApi}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <Play className="h-4 w-4" />
            {phase === 'sending' || phase === 'processing' || phase === 'returning'
              ? 'กำลังทดสอบผ่าน Node Server...'
              : 'เริ่มทดสอบ API (3D Simulation)'}
          </button>
        </div>

        <div className="text-xs text-slate-600">
          การยืนยันตัวตน: <span className="font-mono font-semibold">{selectedApi.authentication}</span> · ขอบเขตสิทธิ์:{' '}
          <span className="font-mono">{selectedApi.authorizationScope}</span>
        </div>

        {/* 3D Perspective Node-Server Animation Stage */}
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-gradient-to-br from-[#0B1728] via-[#10233D] to-[#08101C] p-5 text-white">
          <div
            className="mx-auto grid min-w-[660px] max-w-[820px] grid-cols-3 items-center gap-6 py-4"
            style={{ transform: 'perspective(1000px) rotateX(8deg)' }}
          >
            {/* Node 1: Client Request */}
            <motion.div
              animate={{
                scale: phase === 'sending' || phase === 'done' ? 1.03 : 1,
                borderColor: phase === 'done' ? '#10B981' : '#38BDF8',
              }}
              style={{ boxShadow: '0 14px 24px rgba(0,0,0,0.45), 0 4px 0 #1E293B' }}
              className="rounded-lg border border-sky-500/60 bg-[#152845] p-4"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                <Terminal className="h-4 w-4" />
                1. ผู้เรียกใช้ API (Client)
              </div>
              <div className="mt-1.5 font-mono text-xs font-bold text-white">
                {selectedApi.method} Request
              </div>
              <div className="mt-1 truncate font-mono text-[11px] text-slate-300">
                Role: {state.role}
              </div>
            </motion.div>

            {/* Node 2: Zero Trust Gateway + Animated Packet Track */}
            <div className="relative flex flex-col items-center">
              <motion.div
                animate={{
                  scale: phase === 'sending' || phase === 'returning' ? 1.05 : 1,
                }}
                style={{ boxShadow: '0 14px 24px rgba(0,0,0,0.45), 0 4px 0 #1E293B' }}
                className="w-full rounded-lg border border-teal-500/60 bg-[#132E42] p-4 text-center"
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-teal-300">
                  <Lock className="h-4 w-4" />
                  2. Zero Trust Gateway
                </div>
                <div className="mt-1 text-[11px] text-slate-200">mTLS · OAuth2 Scope</div>
              </motion.div>

              {/* Moving Packet Indicator */}
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  animate={{
                    x: `${packetProgress}%`,
                    opacity: phase === 'idle' ? 0.2 : 1,
                  }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className={`h-full w-10 rounded-full ${
                    phase === 'returning' || phase === 'done' ? 'bg-emerald-400' : 'bg-cyan-400'
                  }`}
                />
              </div>
            </div>

            {/* Node 3: 3D Node Server & PDPA Vault */}
            <motion.div
              animate={{
                scale: phase === 'processing' ? 1.06 : 1,
                rotateY: phase === 'processing' ? -6 : 0,
              }}
              transition={{ duration: 0.35 }}
              style={{ boxShadow: '0 14px 24px rgba(0,0,0,0.45), 0 4px 0 #1E293B' }}
              className={`rounded-lg border p-4 ${
                phase === 'processing'
                  ? 'border-amber-400 bg-[#253B5E] ring-2 ring-amber-400/40'
                  : phase === 'done'
                    ? 'border-emerald-400 bg-[#14373D]'
                    : 'border-blue-500/60 bg-[#152845]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                <Server className="h-4 w-4" />
                3. AMGOAL Node Server
              </div>
              <div className="mt-1.5 font-mono text-xs font-bold text-white">
                {phase === 'processing'
                  ? 'Processing & Masking...'
                  : phase === 'done'
                    ? '200 OK · Verified'
                    : 'Node Ready'}
              </div>
              <div className="mt-1 text-[11px] text-slate-300">
                PDPA Token Filter + Audit
              </div>
            </motion.div>
          </div>
        </div>

        {/* Result: Timestamped Certificate + JSON Payload */}
        {certificate && apiResponse && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            <div className="rounded-lg border border-emerald-300 bg-emerald-50/60 p-4 text-xs">
              <div className="flex items-center justify-between gap-2 border-b border-emerald-200 pb-2.5">
                <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-900">
                  <Award className="h-5 w-5 text-emerald-700" />
                  ใบรับรองผลการทดสอบและประทับเวลา
                </span>
                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  className="inline-flex items-center gap-1 rounded border border-emerald-400 bg-white px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  ดาวน์โหลดใบรับรอง
                </button>
              </div>
              <dl className="mt-3 space-y-1.5">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-600">เลขที่รับรอง (Cert ID):</dt>
                  <dd className="font-mono font-bold text-[#14243A]">{certificate.certId}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-600">ประทับเวลา (Timestamp):</dt>
                  <dd className="font-mono font-semibold text-emerald-900">{certificate.timestampThai}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-600">เวลาสากล (ISO 8601):</dt>
                  <dd className="font-mono text-slate-700">{certificate.timestampIso}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-600">สถานะตอบกลับ:</dt>
                  <dd className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> HTTP {certificate.statusCode} ({certificate.latencyMs} ms)
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-600">อ้างอิง Audit Log:</dt>
                  <dd className="font-mono font-semibold text-[#2563EB]">{certificate.auditId}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-600">รหัสตรวจสอบ Hash (Sim):</dt>
                  <dd className="truncate font-mono text-[11px] text-slate-600">
                    sha256:{certificate.digestHex}
                  </dd>
                </div>
              </dl>
            </div>

            <pre className="max-h-64 overflow-auto rounded-lg bg-slate-900 p-4 font-mono text-xs text-emerald-300">
              {apiResponse}
            </pre>
          </motion.div>
        )}
      </div>

      {/* Audit Log */}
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
                  <td
                    className={`p-3 font-mono text-xs font-bold ${
                      ev.result === 'BLOCKED' ? 'text-red-700' : 'text-emerald-700'
                    }`}
                  >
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
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2.5 text-sm">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#14243A]">
            <ShieldCheck className="h-5 w-5 text-[#2563EB]" />
            มาตรฐานและกฎหมายที่ใช้อ้างอิงแนวคิด
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-slate-700">
            <li>
              <b>มาตรฐานคุณภาพ 6 มิติ (DAMA / ISO)</b>: Accuracy, Completeness, Consistency, Validity, Uniqueness และ Timeliness
            </li>
            <li>
              <b>การจำแนกประเภทข้อมูลตาม DGA</b>: ข้อมูลระเบียน, ข้อมูลสถิติ, ข้อมูลอ้างอิง, ข้อมูลเครือข่าย และรายงาน
            </li>
            <li>
              <b>เชื่อมโยง Platform กลาง</b>: data.go.th, GD Catalog, DXC, Linkage Center, ทางรัฐ และ FATF / Egmont
            </li>
            <li>
              <b>PDPA พ.ศ. 2562</b>: Sandbox Masking เปิด/ปิดตาตามสิทธิ์บทบาท และทบทวนความคุ้มค่าวงจรชีวิตทุก 1 ปี
            </li>
          </ul>
          <p className="pt-2 text-xs text-amber-800">
            * หมายเหตุ: ต้นแบบนี้จัดทำเพื่อสาธิตแนวคิดเท่านั้น ไม่ถือเป็นการรับรองความสอดคล้องทางกฎหมาย
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2 text-sm">
          <h2 className="text-base font-bold text-[#14243A]">เอกสารประกอบฉบับเต็มบน GitHub</h2>
          <p className="text-slate-600">
            สำหรับผู้พัฒนาหรือคณะทำงานที่ต้องการศึกษาเชิงลึก สามารถเปิดอ่านเอกสารครบทั้ง 20 ฉบับได้ที่โฟลเดอร์{' '}
            <code className="font-mono text-xs">/docs/</code> และ <code className="font-mono text-xs">README.md</code> ใน Repository:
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
