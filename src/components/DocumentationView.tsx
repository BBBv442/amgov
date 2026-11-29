import { useState } from 'react';

type DocSectionId =
  | 'architecture'
  | 'fatf-fiu'
  | 'pdpa'
  | 'lifecycle'
  | 'node-api'
  | 'github';

const DOC_SECTIONS: Array<{ id: DocSectionId; title: string }> = [
  { id: 'architecture', title: '1. ภาพรวมและสถาปัตยกรรมระบบ AMGOAL' },
  { id: 'fatf-fiu', title: '2. มาตรฐาน FATF และ FIU Best Practices' },
  { id: 'pdpa', title: '3. แนวทางปฏิบัติตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)' },
  { id: 'lifecycle', title: '4. คู่มือวงจรชีวิตข้อมูลและการอนุมัติ' },
  { id: 'node-api', title: '5. คู่มือ Node Graph และมาตรฐานความปลอดภัย API' },
  { id: 'github', title: '6. การนำเสนอ Mockup และ Deploy ผ่าน GitHub' },
];

export function DocumentationView() {
  const [activeDoc, setActiveDoc] = useState<DocSectionId>('architecture');

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold text-slate-900">
          เอกสารประกอบการใช้งานระบบ AMGOAL ฉบับสมบูรณ์
        </h1>
        <p className="mt-1 text-xs text-slate-600">
          คู่มือผู้ใช้งาน สถาปัตยกรรมธรรมาภิบาลข้อมูล ปปง. มาตรฐานอ้างอิงสากล และขั้นตอนการนำขึ้น GitHub Pages เพื่อสาธิตและนำเสนอ
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Table of Contents */}
        <nav
          aria-label="สารบัญเอกสารประกอบการใช้งาน"
          className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-4 lg:self-start"
        >
          <div className="mb-3 text-xs font-semibold text-slate-500">
            สารบัญคู่มือระบบ
          </div>
          <div className="space-y-1">
            {DOC_SECTIONS.map((sec) => {
              const active = activeDoc === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveDoc(sec.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`w-full rounded-md px-3 py-2.5 text-left text-xs font-medium ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {sec.title}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Documentation Content */}
        <article className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 lg:col-span-8">
          {activeDoc === 'architecture' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                1. ภาพรวมและสถาปัตยกรรมระบบ AMGOAL
              </h2>
              <p>
                <strong>AMGOAL (AMLO Data Governance Platform)</strong>{' '}
                ออกแบบมาเพื่อยกระดับการบริหารจัดการข้อมูลข่าวกรองทางการเงินของสำนักงาน
                ปปง. ให้เป็นระบบ มีความโปร่งใส ตรวจสอบย้อนกลับได้ทุกขั้นตอน
                และสอดคล้องกับพันธกรณีสากลด้านการป้องกันและปราบปรามการฟอกเงิน
                (AML/CFT)
              </p>
              <h3 className="pt-2 text-base font-semibold text-slate-900">
                องค์ประกอบหลัก 4 ชั้น (4-Layer Governance Architecture)
              </h3>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Ingestion & Classification Layer:</strong>{' '}
                  รับข้อมูลรายงานธุรกรรม (STR, CTR, EFT/SWIFT, VASP Travel Rule)
                  จากธนาคารและผู้ประกอบธุรกิจ รวมถึงข้อมูลเชื่อมโยงจาก DOPA, DBD
                  และหน่วย FIU ต่างประเทศ พร้อมจัดชั้นความลับ (Secret-FIU /
                  Confidential-PII)
                </li>
                <li>
                  <strong>Quality & Schema Gate:</strong>{' '}
                  ตรวจสอบคุณภาพข้อมูลอัตโนมัติ 6 มิติ (Completeness, Accuracy,
                  Consistency, Timeliness, Validity, Uniqueness) ก่อนส่งต่อเข้าคลังวิเคราะห์
                </li>
                <li>
                  <strong>PDPA Vault & Dual-Approval Engine:</strong>{' '}
                  บังคับใช้ Role-Based Access Control (RBAC), Dynamic Masking
                  และการอนุมัติร่วมระหว่าง Data Steward และ DPO
                </li>
                <li>
                  <strong>Multi-Channel Consumption & Immutable Audit:</strong>{' '}
                  ให้บริการข้อมูล 3 รูปแบบ คือ High-Security API, Encrypted File
                  Download และ Aggregated Risk Dashboard พร้อมบันทึก Audit Log
                  ทุกธุรกรรม
                </li>
              </ul>
            </div>
          )}

          {activeDoc === 'fatf-fiu' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                2. มาตรฐาน FATF Recommendations และ FIU Best Practices
              </h2>
              <p>
                ระบบ AMGOAL ถอดแบบกลไกควบคุมจากข้อแนะนำของ{' '}
                <strong>FATF (Financial Action Task Force)</strong>{' '}
                และแนวปฏิบัติที่ดีของหน่วยข่าวกรองทางการเงินชั้นนำ (เช่น FinCEN
                สหรัฐอเมริกา, AUSTRAC ออสเตรเลีย, FINTRAC แคนาดา และ Egmont Group):
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>FATF R.20 & R.21:</strong> ปกป้องข้อมูล STR จากการรั่วไหล
                  (Tipping-off) ด้วยการแยกชั้นความลับและฝัง Digital Watermark
                  ระบุผู้ขอและรหัสอนุมัติบนชุดข้อมูลที่ดาวน์โหลด
                </li>
                <li>
                  <strong>FATF R.29 (FIU Core Functions):</strong>{' '}
                  รับรองคุณภาพข้อมูลเพื่อการวิเคราะห์เชิงกลยุทธ์และเชิงปฏิบัติการ
                  (Operational & Strategic Analysis) ด้วยคะแนนคุณภาพ 6 มิติ
                </li>
                <li>
                  <strong>FATF R.15 & R.16 (Travel Rule & Wire Transfers):</strong>{' '}
                  ตรวจสอบความครบถ้วนของข้อมูลผู้โอน-ผู้รับ (IVMS-101 / ISO 20022)
                  ทั้งสกุลเงินปกติและสินทรัพย์ดิจิทัล
                </li>
                <li>
                  <strong>FATF R.24 & R.40:</strong> สนับสนุนการแลกเปลี่ยนข้อมูล
                  Beneficial Ownership (UBO) และความร่วมมือระหว่างประเทศผ่านช่องทาง
                  Egmont Secure Web
                </li>
              </ul>
            </div>
          )}

          {activeDoc === 'pdpa' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                3. แนวทางปฏิบัติตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)
              </h2>
              <p>
                แม้สำนักงาน ปปง. มีอำนาจตามกฎหมายเฉพาะในการรวบรวมและวิเคราะห์ข้อมูลทางการเงิน
                แต่ระบบ AMGOAL ยังคงยึดหลัก{' '}
                <strong>Privacy by Design</strong> เพื่อคุ้มครองข้อมูลส่วนบุคคลของประชาชน:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Lawful Basis Binding (มาตรา 24 และ มาตรา 26):</strong>{' '}
                  ทุกคำขอใช้ข้อมูลต้องระบุฐานกฎหมายและวัตถุประสงค์ที่ชัดเจน
                  เช่น การปฏิบัติหน้าที่ตามกฎหมาย ปปง. หรือประโยชน์สาธารณะที่สำคัญ
                </li>
                <li>
                  <strong>Data Minimization & Dynamic Masking:</strong>{' '}
                  นักวิเคราะห์ (FIU Analyst) จะเห็นเลขบัตรประชาชนและเลขบัญชีในรูปแบบ
                  Pseudonymized/Masked โดยอัตโนมัติ ยกเว้นเมื่อได้รับอนุมัติจาก DPO
                  หรือ Data Steward
                </li>
                <li>
                  <strong>K-Anonymity for Dashboards:</strong> ข้อมูลที่ส่งออกไปออก
                  Dashboard ภาพรวมจะถูกตัดข้อมูลระบุตัวตนออก 100% และรวมกลุ่มข้อมูล
                  (k &gt;= 5)
                </li>
                <li>
                  <strong>Retention & Secure Purge (มาตรา 21 / 37):</strong>{' '}
                  กำหนดอายุการจัดเก็บตามกฎหมาย (เช่น 10 ปี) และแจ้งเตือนทำลายข้อมูลเมื่อสิ้นสุดอายุความ
                </li>
              </ul>
            </div>
          )}

          {activeDoc === 'lifecycle' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                4. คู่มือวงจรชีวิตข้อมูลและการอนุมัติ (SOP)
              </h2>
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  <strong>นำเข้าและจำแนกชั้นข้อมูล:</strong>{' '}
                  ตรวจสอบ Metadata, เจ้าของข้อมูล (Data Owner) และระดับชั้นความลับ
                </li>
                <li>
                  <strong>ตรวจสอบคุณภาพและ PDPA:</strong>{' '}
                  รันกฎตรวจสอบคุณภาพ 6 มิติในเมนู "คุณภาพข้อมูลและ PDPA" หากคะแนนต่ำกว่าเกณฑ์ต้องส่งกลับผู้รายงานแก้ไข
                </li>
                <li>
                  <strong>อนุมัติโดย Data Steward / DPO:</strong>{' '}
                  ตรวจสอบคำขอในเมนู "วงจรชีวิตและการอนุมัติ" ตรวจความสอดคล้องระหว่างวัตถุประสงค์กับฐานกฎหมาย PDPA แล้วกดอนุมัติหรือส่งกลับแก้ไข
                </li>
                <li>
                  <strong>แลกเปลี่ยนผ่าน API / Download / Dashboard:</strong>{' '}
                  เปิดใช้งาน Endpoint หรือชุดข้อมูลตามขอบเขตที่อนุมัติ
                </li>
                <li>
                  <strong>จัดเก็บถาวร / ทำลายตามอายุความ:</strong>{' '}
                  ย้ายข้อมูลคดีที่สิ้นสุดเกินกำหนดไปยังสถานะ Archived และลบ PII
                </li>
              </ol>
            </div>
          )}

          {activeDoc === 'node-api' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                5. คู่มือ Node Graph และมาตรฐานความปลอดภัย API
              </h2>
              <p>
                หน้า <strong>Node Graph การใช้ข้อมูล</strong>{' '}
                แสดงความเชื่อมโยงจากแหล่งข้อมูลต้นทาง ผ่านแกนกลางธรรมาภิบาลของ ปปง.
                ไปยังช่องทางการใช้งาน 3 รูปแบบ:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>1. การเรียกใช้ผ่าน API (Real-Time):</strong> ใช้{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                    mTLS 1.3 + OAuth 2.0 FAPI + HMAC-SHA256
                  </code>{' '}
                  รองรับการสืบค้นแบบเจาะจงรายกรณีพร้อมส่งคืน Tokenized PII
                </li>
                <li>
                  <strong>2. การดาวน์โหลดไฟล์เข้ารหัส (Batch):</strong> ใช้{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                    AES-256 + PGP + Signed URL (15 นาที)
                  </code>{' '}
                  พร้อมฝัง Watermark รหัสผู้อนุมัติ
                </li>
                <li>
                  <strong>3. การนำไปออก Dashboard (BI):</strong>{' '}
                  เชื่อมต่อเฉพาะมุมมองสถิติรวมกลุ่ม (Aggregated View) ภายใต้ Zero-Trust
                  Row-Level Security
                </li>
              </ul>
              <p>
                คุณสามารถทดสอบจำลองการเรียกใช้ API ได้ที่เมนู{' '}
                <strong>API Security & Audit</strong> แล้วสังเกตบันทึกใหม่ที่ปรากฏใน
                Immutable Audit Trail และส่งออกเป็นไฟล์ CSV ได้ทันที
              </p>
            </div>
          )}

          {activeDoc === 'github' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                6. การนำเสนอ Mockup และ Deploy ผ่าน GitHub / GitHub Pages
              </h2>
              <p>
                ระบบ AMGOAL Mockup นี้พัฒนาเป็น{' '}
                <strong>Static Single-Page Application (React + Vite + Tailwind CSS)</strong>{' '}
                โดยตั้งค่า <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">base: &apos;./&apos;</code>{' '}
                ใน <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">vite.config.ts</code>{' '}
                และจัดเก็บสถานะการทดลองใช้งานไว้ใน{' '}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">localStorage</code>{' '}
                จึงไม่ต้องตั้งค่า Database หรือ API Key ภายนอก สามารถนำขึ้น GitHub
                และเปิดใช้งานผ่าน GitHub Pages ได้ทันที:
              </p>
              <pre className="overflow-x-auto rounded-md border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-100">
{`# 1. ติดตั้ง Dependencies และทดสอบรันบนเครื่อง
npm install
npm run dev

# 2. สร้างไฟล์ Build สำหรับ Static Hosting (dist/)
npm run build

# 3. นำขึ้น GitHub Repository และเปิด GitHub Pages
git init
git add .
git commit -m "Deploy AMGOAL Data Governance Mockup"
git branch -M main
git remote add origin https://github.com/<your-org>/amgoal-data-governance.git
git push -u origin main`}
              </pre>
              <p className="text-xs text-slate-600">
                หมายเหตุ: ในโปรเจกต์นี้มีไฟล์ <code className="font-mono">README.md</code>,{' '}
                <code className="font-mono">docs/USER_GUIDE.md</code> และ{' '}
                <code className="font-mono">.github/workflows/deploy-pages.yml</code>{' '}
                จัดเตรียมไว้พร้อมสำหรับการเปิด GitHub Pages อัตโนมัติเมื่อ Push ขึ้น Branch <code className="font-mono">main</code>
              </p>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
