import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Database, GitFork, ShieldCheck, Activity } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useAmgoal } from '../context/AmgoalContext';

export function SimpleOverviewView() {
  const { state } = useAmgoal();
  const navigate = useNavigate();

  const totalAssets = state.assets.length;
  const avgQuality = (
    state.assets.reduce((sum, a) => sum + a.qualityScore, 0) / Math.max(1, totalAssets)
  ).toFixed(1);
  const pendingApprovals = state.approvals.filter((a) => a.status === 'Pending').length;
  const activeApis = state.apis.filter((a) => a.lifecycleStatus === 'Active').length;

  const chartData = [
    { name: 'ข้อมูลธุรกรรม', quality: 96.4 },
    { name: 'ข้อมูลยืนยันตัวตน', quality: 94.8 },
    { name: 'ข้อมูลองค์กร/UBO', quality: 92.1 },
    { name: 'รายงานข่าวกรอง', quality: 95.3 },
    { name: 'ข้อมูลอ้างอิงสากล', quality: 98.9 },
  ];

  const featuredAssets = state.assets.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="text-xs font-semibold text-[#2563EB]">
          AMGOAL · ระบบธรรมาภิบาลข้อมูลเพื่อสนับสนุนภารกิจ ปปง.
        </div>
        <h1 className="mt-1 text-2xl font-bold text-[#14243A]">
          ภาพรวมการบริหารจัดการและธรรมาภิบาลข้อมูล
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          จัดการข้อมูลอย่างเป็นระบบ ตั้งแต่การรับข้อมูลจากหน่วยงานรัฐและสถาบันการเงิน การตรวจสอบคุณภาพ
          การคุ้มครองข้อมูลส่วนบุคคล (PDPA) ไปจนถึงการเชื่อมต่อ API และ Dashboard อย่างตรวจสอบย้อนกลับได้
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/node-graph')}
            className="inline-flex items-center gap-2 rounded-md bg-[#14243A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <GitFork className="h-4 w-4" />
            ดูแผนภาพสายธารข้อมูล (Node Graph)
          </button>
          <button
            type="button"
            onClick={() => navigate('/lifecycle-approval')}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            ตรวจคำขอรออนุมัติ ({pendingApprovals} รายการ)
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 4 Big Simple KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>ชุดข้อมูลในระบบทั้งหมด</span>
            <Database className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#14243A]">
            {totalAssets}
          </div>
          <div className="mt-1 text-xs text-slate-500">ชุดข้อมูลจำลองพร้อมคำอธิบายครบ</div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>คะแนนคุณภาพข้อมูลเฉลี่ย</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-emerald-700">
            {avgQuality}%
          </div>
          <div className="mt-1 text-xs text-slate-500">เป้าหมายมาตรฐานองค์กร &gt;= 92%</div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>คำขอรอการอนุมัติ</span>
            <ShieldCheck className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-amber-700">
            {pendingApprovals}
          </div>
          <div className="mt-1 text-xs text-slate-500">รอตรวจสอบตามลำดับขั้น</div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>API พร้อมเชื่อมต่อ</span>
            <Activity className="h-4 w-4 text-[#14B8A6]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#14243A]">
            {activeApis}
          </div>
          <div className="mt-1 text-xs text-slate-500">ผ่านการควบคุมความปลอดภัยแล้ว</div>
        </div>
      </div>

      {/* Simple Chart + Beginner Steps */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-base font-bold text-[#14243A]">
            คะแนนคุณภาพข้อมูลแยกตามกลุ่มข้อมูลหลัก (%)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            แสดงผลความพร้อมของข้อมูลก่อนนำไปวิเคราะห์หรือเชื่อมต่อผ่าน API
          </p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="quality" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-base font-bold text-[#14243A]">เริ่มต้นใช้งานใน 3 ขั้นตอน</h2>
          <ol className="mt-4 space-y-3 text-sm text-slate-700">
            <li className="rounded border border-slate-200 bg-slate-50 p-3">
              <div className="font-bold text-[#14243A]">1. ดูเส้นทางข้อมูล (Node Graph)</div>
              <div className="mt-1 text-xs text-slate-600">
                เห็นภาพว่าข้อมูลจากสถาบันการเงิน/หน่วยงานรัฐไหลไปสู่ API และ Dashboard อย่างไร
              </div>
            </li>
            <li className="rounded border border-slate-200 bg-slate-50 p-3">
              <div className="font-bold text-[#14243A]">2. ตรวจคุณภาพ & สิทธิ์ PDPA</div>
              <div className="mt-1 text-xs text-slate-600">
                กดปุ่มตรวจคุณภาพข้อมูล และดูตัวอย่างการปิดบังเลขข้อมูลส่วนบุคคล
              </div>
            </li>
            <li className="rounded border border-slate-200 bg-slate-50 p-3">
              <div className="font-bold text-[#14243A]">3. อนุมัติ & ทดสอบยิง API</div>
              <div className="mt-1 text-xs text-slate-600">
                ลองอนุมัติคำขอและกดทดสอบ API เพื่อดูการบันทึกประวัติ (Audit Log)
              </div>
            </li>
          </ol>
        </div>
      </div>

      {/* Simple Dataset Table */}
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-base font-bold text-[#14243A]">
          ตัวอย่างชุดข้อมูลหลักในระบบ (DEMO DATA — ข้อมูลจำลอง)
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                <th className="p-3">รหัสชุดข้อมูล</th>
                <th className="p-3">ชื่อชุดข้อมูล</th>
                <th className="p-3">ผู้ดูแลหลัก</th>
                <th className="p-3">ชั้นความลับ</th>
                <th className="p-3">คุณภาพ</th>
              </tr>
            </thead>
            <tbody>
              {featuredAssets.map((a) => (
                <tr key={a.id} className="border-b border-slate-100">
                  <td className="p-3 font-mono text-xs font-semibold text-[#14243A]">{a.id}</td>
                  <td className="p-3">
                    <div className="font-semibold text-slate-900">{a.thaiName}</div>
                    <div className="text-xs text-slate-500">{a.domainName}</div>
                  </td>
                  <td className="p-3 text-xs text-slate-700">{a.owner}</td>
                  <td className="p-3 font-mono text-xs font-semibold text-slate-700">{a.classification}</td>
                  <td className="p-3 font-mono text-xs font-bold tabular-nums text-emerald-700">
                    {a.qualityScore}%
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
