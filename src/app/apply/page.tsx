"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import SiteHeader from "@/components/site-header";
import {
  LOAN_PRODUCT,
  THAI_BANKS,
  calculateLoan,
  createReference,
  formatTHB,
  isValidPhone,
  isValidThaiId,
  saveApplication,
  type Application,
} from "@/lib/loan";

type FormState = {
  fullName: string;
  nationalId: string;
  phone: string;
  income: string;
  amount: number;
  term: number;
  bank: string;
  accountNumber: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

export default function ApplyPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    fullName: "",
    nationalId: "",
    phone: "",
    income: "",
    amount: 50_000,
    term: 12,
    bank: THAI_BANKS[0],
    accountNumber: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const amount = Number(params.get("amount"));
    const term = Number(params.get("term"));

    setForm((prev) => ({
      ...prev,
      amount:
        Number.isFinite(amount) && amount >= LOAN_PRODUCT.minAmount && amount <= LOAN_PRODUCT.maxAmount
          ? amount
          : prev.amount,
      term:
        Number.isFinite(term) && LOAN_PRODUCT.terms.includes(term as 6 | 12 | 18 | 24)
          ? term
          : prev.term,
    }));
  }, []);

  const quote = calculateLoan(form.amount, form.term);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): Errors {
    const next: Errors = {};

    if (form.fullName.trim().length < 3) {
      next.fullName = "กรุณากรอกชื่อ-นามสกุลให้ครบถ้วน";
    }
    if (!isValidThaiId(form.nationalId)) {
      next.nationalId = "เลขบัตรประชาชน 13 หลักไม่ถูกต้อง";
    }
    if (!isValidPhone(form.phone)) {
      next.phone = "กรุณากรอกเบอร์โทร 10 หลัก ขึ้นต้นด้วย 0";
    }
    if (!form.income || Number(form.income) < LOAN_PRODUCT.minIncome) {
      next.income = `รายได้ขั้นต่ำ ${formatTHB(LOAN_PRODUCT.minIncome)} ต่อเดือน`;
    }
    if (!/^\d{10,15}$/.test(form.accountNumber.replace(/\D/g, ""))) {
      next.accountNumber = "กรุณากรอกเลขบัญชี 10 – 15 หลัก";
    }
    if (!form.consent) {
      next.consent = "กรุณายอมรับข้อตกลงก่อนส่งคำขอ";
    }

    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    const application: Application = {
      reference: createReference(),
      fullName: form.fullName.trim(),
      nationalId: form.nationalId.replace(/\D/g, ""),
      phone: form.phone.replace(/[\s-]/g, ""),
      income: Number(form.income),
      amount: form.amount,
      term: form.term,
      bank: form.bank,
      accountNumber: form.accountNumber.replace(/\D/g, ""),
      submittedAt: Date.now(),
    };

    saveApplication(application);
    router.push("/status");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:py-14">
        <div className="mb-8">
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">
            ← กลับหน้าหลัก
          </Link>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            สมัครสินเชื่อรายเดือน
          </h1>
          <p className="mt-2 text-slate-600">
            ใช้แค่บัตรประชาชนใบเดียว กรอกข้อมูลให้ครบเพื่อรับผลอนุมัติไว
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <form onSubmit={handleSubmit} className="lg:col-span-3" noValidate>
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">ข้อมูลส่วนตัว</h2>

              <div className="mt-5 space-y-5">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-slate-700">
                    ชื่อ-นามสกุล
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(event) => update("fullName", event.target.value)}
                    placeholder="เช่น สมชาย ใจดี"
                    className={inputClass}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-sm text-rose-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="nationalId" className="mb-1.5 block text-sm font-medium text-slate-700">
                    เลขบัตรประชาชน
                  </label>
                  <input
                    id="nationalId"
                    type="text"
                    inputMode="numeric"
                    maxLength={17}
                    value={form.nationalId}
                    onChange={(event) =>
                      update("nationalId", event.target.value.replace(/[^\d]/g, "").slice(0, 13))
                    }
                    placeholder="13 หลัก"
                    className={inputClass}
                  />
                  {errors.nationalId && (
                    <p className="mt-1.5 text-sm text-rose-600">{errors.nationalId}</p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
                      เบอร์โทรศัพท์
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.phone}
                      onChange={(event) =>
                        update("phone", event.target.value.replace(/[^\d]/g, "").slice(0, 10))
                      }
                      placeholder="08xxxxxxxx"
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-sm text-rose-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="income" className="mb-1.5 block text-sm font-medium text-slate-700">
                      รายได้ต่อเดือน (บาท)
                    </label>
                    <input
                      id="income"
                      type="number"
                      min={0}
                      step={500}
                      value={form.income}
                      onChange={(event) => update("income", event.target.value)}
                      placeholder="เช่น 25000"
                      className={inputClass}
                    />
                    {errors.income && (
                      <p className="mt-1.5 text-sm text-rose-600">{errors.income}</p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">วงเงินและระยะเวลาผ่อน</h2>

              <div className="mt-5">
                <div className="flex items-end justify-between">
                  <label htmlFor="amount" className="text-sm font-medium text-slate-700">
                    วงเงินที่ต้องการ
                  </label>
                  <span className="text-xl font-bold text-emerald-700">
                    {formatTHB(form.amount)}
                  </span>
                </div>
                <input
                  id="amount"
                  type="range"
                  min={LOAN_PRODUCT.minAmount}
                  max={LOAN_PRODUCT.maxAmount}
                  step={LOAN_PRODUCT.amountStep}
                  value={form.amount}
                  onChange={(event) => update("amount", Number(event.target.value))}
                  className="mt-3 w-full accent-emerald-600"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-slate-700">ระยะเวลาผ่อน</p>
                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {LOAN_PRODUCT.terms.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => update("term", term)}
                      className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                        form.term === term
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {term} เดือน
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">บัญชีรับเงิน</h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="bank" className="mb-1.5 block text-sm font-medium text-slate-700">
                    ธนาคาร
                  </label>
                  <select
                    id="bank"
                    value={form.bank}
                    onChange={(event) => update("bank", event.target.value)}
                    className={inputClass}
                  >
                    {THAI_BANKS.map((bank) => (
                      <option key={bank} value={bank}>
                        {bank}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="accountNumber" className="mb-1.5 block text-sm font-medium text-slate-700">
                    เลขที่บัญชี
                  </label>
                  <input
                    id="accountNumber"
                    type="text"
                    inputMode="numeric"
                    value={form.accountNumber}
                    onChange={(event) =>
                      update("accountNumber", event.target.value.replace(/[^\d]/g, "").slice(0, 15))
                    }
                    placeholder="10 – 15 หลัก"
                    className={inputClass}
                  />
                  {errors.accountNumber && (
                    <p className="mt-1.5 text-sm text-rose-600">{errors.accountNumber}</p>
                  )}
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(event) => update("consent", event.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600"
                />
                <span>
                  ข้าพเจ้ายินยอมให้ตรวจสอบข้อมูลและยืนยันตัวตนผ่านเลขบัตรประชาชน
                  และยอมรับข้อตกลงการให้บริการ
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1.5 text-sm text-rose-600">{errors.consent}</p>
              )}
            </section>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-xl bg-emerald-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "กำลังส่งคำขอ..." : "ส่งคำขอและรับผลอนุมัติ"}
            </button>
          </form>

          <aside className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">สรุปคำขอ</h2>

              <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                {formatTHB(quote.monthly)}
                <span className="ml-1 text-sm font-medium text-slate-500">/เดือน</span>
              </p>

              <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">วงเงิน</dt>
                  <dd className="font-semibold">{formatTHB(quote.principal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">ระยะเวลา</dt>
                  <dd className="font-semibold">{form.term} เดือน</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">ดอกเบี้ยรวม</dt>
                  <dd className="font-semibold">{formatTHB(quote.interest)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">ยอดชำระรวม</dt>
                  <dd className="font-semibold">{formatTHB(quote.total)}</dd>
                </div>
              </dl>

              <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
                หลังอนุมัติ เงินจะเข้าบัญชีของท่านไม่เกิน {LOAN_PRODUCT.payoutMinutes} นาที
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
