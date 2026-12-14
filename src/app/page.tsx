import Link from "next/link";
import LoanCalculator from "@/components/loan-calculator";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { LOAN_PRODUCT, calculateLoan, formatTHB } from "@/lib/loan";

const HIGHLIGHTS = [
  {
    title: "ใช้แค่บัตรประชาชน",
    detail: "สมัครออนไลน์ด้วยเลขบัตรประชาชน 13 หลัก ไม่ต้องใช้สลิปเงินเดือน",
  },
  {
    title: "รู้ผลไว",
    detail: "ระบบตรวจสอบอัตโนมัติ แจ้งผลอนุมัติให้ทราบทันที",
  },
  {
    title: "เงินเข้าบัญชีไม่เกิน 30 นาที",
    detail: "หลังอนุมัติ โอนเข้าบัญชีธนาคารที่ท่านแจ้งไว้",
  },
];

const STEPS = [
  {
    step: "1",
    title: "กรอกเลขบัตรประชาชน",
    detail: "กรอกข้อมูลส่วนตัว วงเงิน และบัญชีรับเงิน ใช้เวลาไม่ถึง 3 นาที",
  },
  {
    step: "2",
    title: "รอผลอนุมัติ",
    detail: "ระบบยืนยันตัวตนและประเมินวงเงินอัตโนมัติ รู้ผลไว",
  },
  {
    step: "3",
    title: "รับเงินเข้าบัญชี",
    detail: "เมื่ออนุมัติแล้ว เงินเข้าบัญชีไม่เกิน 30 นาที",
  },
];

const REQUIREMENTS = [
  "อายุ 20 – 60 ปี",
  "สัญชาติไทย มีบัตรประชาชน",
  `รายได้ประจำขั้นต่ำ ${formatTHB(LOAN_PRODUCT.minIncome)} ต่อเดือน`,
  "มีบัญชีธนาคารที่ใช้รับเงิน",
];

const FAQS = [
  {
    q: "ต้องใช้เอกสารอะไรบ้าง",
    a: "ใช้แค่บัตรประชาชนใบเดียว กรอกเลขบัตรประชาชน 13 หลัก และข้อมูลบัญชีรับเงิน ไม่ต้องแนบสลิปเงินเดือนหรือเอกสารเพิ่มเติม",
  },
  {
    q: "รู้ผลเร็วแค่ไหน",
    a: "ระบบตรวจสอบข้อมูลอัตโนมัติ ท่านจะเห็นผลอนุมัติได้ทันทีหลังส่งคำขอ และติดตามสถานะได้ที่หน้าสถานะคำขอ",
  },
  {
    q: "เงินเข้าบัญชีเมื่อไร",
    a: "เมื่อคำขอได้รับอนุมัติ ระบบจะโอนเงินเข้าบัญชีธนาคารที่ท่านแจ้งไว้ไม่เกิน 30 นาที",
  },
  {
    q: "ผ่อนได้กี่เดือน ดอกเบี้ยเท่าไร",
    a: `ผ่อนได้ 6, 12, 18 หรือ 24 เดือน ดอกเบี้ยคงที่ ${(LOAN_PRODUCT.ratePerMonth * 100).toFixed(2)}% ต่อเดือน ค่างวดเท่ากันทุกเดือน`,
  },
  {
    q: "มีค่าธรรมเนียมการสมัครไหม",
    a: "ไม่มีค่าธรรมเนียมการสมัคร ไม่มีค่าใช้จ่ายก่อนได้รับเงิน",
  },
];

export default function HomePage() {
  const sample = calculateLoan(50_000, 12);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-white">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-emerald-100 blur-3xl"
          />
          <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                สินเชื่อรายเดือน วงเงินสูงสุด {formatTHB(LOAN_PRODUCT.maxAmount)}
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl">
                เงินกู้รายเดือน
                <br />
                <span className="text-emerald-700">ใช้แค่บัตรประชาชนใบเดียว</span>
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
                กรอกเลขบัตรประชาชน 13 หลัก รู้ผลไว และรับเงินเข้าบัญชี
                ไม่เกิน 30 นาทีหลังอนุมัติ ผ่อนสบายเป็นรายเดือน
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/apply"
                  className="rounded-xl bg-emerald-600 px-7 py-3.5 text-center font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
                >
                  สมัครรับเงินกู้
                </Link>
                <Link
                  href="#calculator"
                  className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-center font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  คำนวณค่างวด
                </Link>
              </div>

              <p className="mt-4 text-sm text-slate-500">
                ผ่อน 6 – 24 เดือน · ดอกเบี้ยคงที่{" "}
                {(LOAN_PRODUCT.ratePerMonth * 100).toFixed(2)}% ต่อเดือน
              </p>
            </div>

            {/* Approval card */}
            <div className="lg:justify-self-end">
              <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.45)]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">
                    วงเงินอนุมัติ
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    อนุมัติแล้ว
                  </span>
                </div>

                <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
                  {formatTHB(sample.principal)}
                </p>

                <dl className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-500">ค่างวดต่อเดือน</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatTHB(sample.monthly)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">ระยะเวลาผ่อน</dt>
                    <dd className="font-semibold text-slate-900">12 เดือน</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">โอนเข้าบัญชี</dt>
                    <dd className="font-semibold text-emerald-700">ภายใน 12 นาที</dd>
                  </div>
                </dl>

                <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                    <span>สถานะการโอนเงิน</span>
                    <span>เสร็จสิ้น</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-full rounded-full bg-emerald-500" />
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    xxx-x-x4821 · ธนาคารกสิกรไทย
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="mx-auto w-full max-w-6xl px-5 py-12">
          <div className="grid gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Calculator */}
        <section id="calculator" className="mx-auto w-full max-w-6xl px-5 pb-4">
          <LoanCalculator />
        </section>

        {/* Steps */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            สมัครง่าย 3 ขั้นตอน
          </h2>
          <p className="mt-2 text-slate-600">
            ใช้เวลาทั้งหมดไม่ถึง 30 นาที นับจากเริ่มสมัครจนเงินเข้าบัญชี
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700">
                  {item.step}
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                คุณสมบัติผู้สมัคร
              </h2>
              <ul className="mt-5 space-y-3">
                {REQUIREMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6">
              <h3 className="font-semibold text-slate-900">ตัวอย่างการผ่อนชำระ</h3>
              <p className="mt-1 text-sm text-slate-500">
                วงเงิน {formatTHB(sample.principal)} ผ่อน 12 เดือน
              </p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">ค่างวดต่อเดือน</dt>
                  <dd className="font-semibold">{formatTHB(sample.monthly)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">ดอกเบี้ยรวม</dt>
                  <dd className="font-semibold">{formatTHB(sample.interest)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">ยอดชำระรวม</dt>
                  <dd className="font-semibold">{formatTHB(sample.total)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto w-full max-w-3xl px-5 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            คำถามที่พบบ่อย
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-slate-200 bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-slate-400 transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-16">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-800 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              พร้อมรับเงินภายใน 30 นาที?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-emerald-50">
              ใช้แค่บัตรประชาชนใบเดียว กรอกข้อมูลไม่ถึง 3 นาที แล้วรอรับเงินเข้าบัญชี
            </p>
            <Link
              href="/apply"
              className="mt-7 inline-block rounded-xl bg-white px-8 py-3.5 font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
            >
              เริ่มสมัครเลย
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
