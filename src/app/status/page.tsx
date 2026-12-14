"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import SiteHeader from "@/components/site-header";
import {
  APPLICATION_STAGES,
  LOAN_PRODUCT,
  calculateLoan,
  clearApplication,
  formatElapsed,
  formatTHB,
  getStageIndex,
  loadApplication,
  maskAccount,
  maskThaiId,
  type Application,
} from "@/lib/loan";

export default function StatusPage() {
  const router = useRouter();
  const [application, setApplication] = useState<Application | null>(null);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setApplication(loadApplication());
    setReady(true);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(timer);
  }, []);

  function startOver() {
    clearApplication();
    router.push("/apply");
  }

  const header = <SiteHeader />;

  if (!ready) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {header}
        <main className="mx-auto w-full max-w-3xl px-5 py-16">
          <div className="h-40 animate-pulse rounded-2xl bg-slate-200/70" />
        </main>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {header}
        <main className="mx-auto w-full max-w-2xl px-5 py-20 text-center">
          <h1 className="text-2xl font-bold tracking-tight">ยังไม่มีคำขอสินเชื่อ</h1>
          <p className="mt-2 text-slate-600">
            สมัครด้วยบัตรประชาชนใบเดียว รู้ผลไว และรับเงินเข้าบัญชีไม่เกิน{" "}
            {LOAN_PRODUCT.payoutMinutes} นาทีหลังอนุมัติ
          </p>
          <Link
            href="/apply"
            className="mt-7 inline-block rounded-xl bg-emerald-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            เริ่มสมัครเลย
          </Link>
        </main>
      </div>
    );
  }

  const elapsed = now - application.submittedAt;
  const stageIndex = getStageIndex(elapsed);
  const stage = APPLICATION_STAGES[stageIndex];
  const isDone = stage.key === "credited";
  const quote = calculateLoan(application.amount, application.term);
  const progress = Math.round(((stageIndex + 1) / APPLICATION_STAGES.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {header}

      <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">เลขที่คำขอ</p>
            <h1 className="text-2xl font-bold tracking-tight">{application.reference}</h1>
          </div>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${
              isDone
                ? "bg-emerald-100 text-emerald-800"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isDone ? "bg-emerald-500" : "animate-pulse bg-amber-500"
              }`}
            />
            {isDone ? "โอนเงินสำเร็จ" : "กำลังดำเนินการ"}
          </span>
        </div>

        {/* Current status */}
        <section
          className={`mt-6 overflow-hidden rounded-2xl p-6 text-white ${
            isDone
              ? "bg-gradient-to-br from-emerald-600 to-teal-700"
              : "bg-gradient-to-br from-slate-800 to-slate-900"
          }`}
        >
          <p className="text-sm text-white/70">สถานะปัจจุบัน</p>
          <p className="mt-1 text-2xl font-bold tracking-tight">{stage.label}</p>
          <p className="mt-1.5 text-sm text-white/80">{stage.detail}</p>

          <div className="mt-5">
            <div className="h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-white/70">
              <span>ใช้เวลา {formatElapsed(elapsed)}</span>
              <span>เป้าหมายไม่เกิน {LOAN_PRODUCT.payoutMinutes} นาที</span>
            </div>
          </div>

          {isDone && (
            <div className="mt-5 rounded-xl bg-white/15 p-4">
              <p className="text-sm text-white/80">ยอดที่โอนเข้าบัญชี</p>
              <p className="mt-0.5 text-3xl font-bold tracking-tight">
                {formatTHB(quote.principal)}
              </p>
              <p className="mt-1 text-sm text-white/80">
                {application.bank} · {maskAccount(application.accountNumber)}
              </p>
            </div>
          )}
        </section>

        {/* Timeline */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">ความคืบหน้าคำขอ</h2>

          <ol className="mt-5 space-y-0">
            {APPLICATION_STAGES.map((item, index) => {
              const done = index < stageIndex;
              const active = index === stageIndex;

              return (
                <li key={item.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        done || (active && isDone)
                          ? "bg-emerald-600 text-white"
                          : active
                            ? "bg-emerald-100 text-emerald-700 ring-2 ring-emerald-500"
                            : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {done || (active && isDone) ? "✓" : index + 1}
                    </span>
                    {index < APPLICATION_STAGES.length - 1 && (
                      <span
                        className={`my-1 w-0.5 flex-1 ${
                          done ? "bg-emerald-500" : "bg-slate-200"
                        }`}
                      />
                    )}
                  </div>

                  <div className={`pb-6 ${index === APPLICATION_STAGES.length - 1 ? "pb-0" : ""}`}>
                    <p
                      className={`text-sm font-semibold ${
                        done || active ? "text-slate-900" : "text-slate-400"
                      }`}
                    >
                      {item.label}
                    </p>
                    <p
                      className={`mt-0.5 text-sm ${
                        done || active ? "text-slate-500" : "text-slate-300"
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-5 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
            โหมดสาธิต: ระบบจำลองการพิจารณาให้เห็นผลภายในไม่กี่วินาที
            โดยเวลาจริงของบริการคือเงินเข้าบัญชีไม่เกิน {LOAN_PRODUCT.payoutMinutes} นาทีหลังอนุมัติ
          </p>
        </section>

        {/* Application summary */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">รายละเอียดคำขอ</h2>

          <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            <div className="flex justify-between sm:block">
              <dt className="text-slate-500">ชื่อผู้กู้</dt>
              <dd className="font-medium">{application.fullName}</dd>
            </div>
            <div className="flex justify-between sm:block">
              <dt className="text-slate-500">เลขบัตรประชาชน</dt>
              <dd className="font-medium">{maskThaiId(application.nationalId)}</dd>
            </div>
            <div className="flex justify-between sm:block">
              <dt className="text-slate-500">วงเงิน</dt>
              <dd className="font-medium">{formatTHB(quote.principal)}</dd>
            </div>
            <div className="flex justify-between sm:block">
              <dt className="text-slate-500">ค่างวดต่อเดือน</dt>
              <dd className="font-medium">
                {formatTHB(quote.monthly)} × {application.term} เดือน
              </dd>
            </div>
            <div className="flex justify-between sm:block">
              <dt className="text-slate-500">บัญชีรับเงิน</dt>
              <dd className="font-medium">
                {application.bank} {maskAccount(application.accountNumber)}
              </dd>
            </div>
            <div className="flex justify-between sm:block">
              <dt className="text-slate-500">เบอร์ติดต่อ</dt>
              <dd className="font-medium">{application.phone}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              กลับหน้าหลัก
            </Link>
            <button
              type="button"
              onClick={startOver}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ยื่นคำขอใหม่
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
