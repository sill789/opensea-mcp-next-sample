"use client";

import Link from "next/link";
import { useState } from "react";
import { LOAN_PRODUCT, calculateLoan, formatTHB } from "@/lib/loan";

const QUICK_AMOUNTS = [20_000, 50_000, 100_000, 200_000];

export default function LoanCalculator() {
  const [amount, setAmount] = useState(50_000);
  const [months, setMonths] = useState<number>(12);
  const quote = calculateLoan(amount, months);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_-40px_rgba(15,23,42,0.4)]">
      <div className="grid gap-0 md:grid-cols-5">
        <div className="p-6 sm:p-8 md:col-span-3">
          <h2 className="text-xl font-bold text-slate-900">คำนวณค่างวด</h2>
          <p className="mt-1 text-sm text-slate-500">
            เลือกวงเงินและระยะเวลาผ่อนที่เหมาะกับรายได้ของท่าน
          </p>

          <div className="mt-7">
            <div className="flex items-end justify-between">
              <label
                htmlFor="loan-amount"
                className="text-sm font-semibold text-slate-700"
              >
                วงเงินที่ต้องการ
              </label>
              <span className="text-2xl font-bold tracking-tight text-emerald-700">
                {formatTHB(amount)}
              </span>
            </div>

            <input
              id="loan-amount"
              type="range"
              min={LOAN_PRODUCT.minAmount}
              max={LOAN_PRODUCT.maxAmount}
              step={LOAN_PRODUCT.amountStep}
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
              className="mt-3 w-full accent-emerald-600"
            />

            <div className="flex justify-between text-xs text-slate-400">
              <span>{formatTHB(LOAN_PRODUCT.minAmount)}</span>
              <span>{formatTHB(LOAN_PRODUCT.maxAmount)}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {QUICK_AMOUNTS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(value)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                    amount === value
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {formatTHB(value)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <p className="text-sm font-semibold text-slate-700">ระยะเวลาผ่อน</p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {LOAN_PRODUCT.terms.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setMonths(term)}
                  className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                    months === term
                      ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                      : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {term} เดือน
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 bg-gradient-to-br from-emerald-700 to-teal-800 p-6 text-white sm:p-8 md:col-span-2">
          <div>
            <p className="text-sm text-emerald-100">ค่างวดต่อเดือน</p>
            <p className="mt-1 text-4xl font-bold tracking-tight">
              {formatTHB(quote.monthly)}
            </p>
            <p className="mt-1 text-sm text-emerald-100">
              ทั้งหมด {months} งวด
            </p>

            <dl className="mt-6 space-y-2.5 border-t border-white/20 pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-emerald-100">เงินต้น</dt>
                <dd className="font-semibold">{formatTHB(quote.principal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-emerald-100">ดอกเบี้ยรวม</dt>
                <dd className="font-semibold">{formatTHB(quote.interest)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-emerald-100">ยอดชำระรวม</dt>
                <dd className="font-semibold">{formatTHB(quote.total)}</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-emerald-100/80">
              ดอกเบี้ยคงที่ {(LOAN_PRODUCT.ratePerMonth * 100).toFixed(2)}% ต่อเดือน
            </p>
          </div>

          <Link
            href={`/apply?amount=${amount}&term=${months}`}
            className="block rounded-xl bg-white px-5 py-3.5 text-center font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
          >
            สมัครด้วยวงเงินนี้
          </Link>
        </div>
      </div>
    </div>
  );
}
