import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-600 text-base font-bold text-white shadow-sm">
            ฿
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            เงินไว
          </span>
          <span className="hidden rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 sm:inline">
            สินเชื่อรายเดือน
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium text-slate-600">
          <Link
            href="/"
            className="hidden rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900 sm:block"
          >
            หน้าหลัก
          </Link>
          <Link
            href="/status"
            className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900"
          >
            สถานะคำขอ
          </Link>
          <Link
            href="/apply"
            className="ml-1 rounded-xl bg-emerald-600 px-4 py-2.5 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            สมัครเลย
          </Link>
        </nav>
      </div>
    </header>
  );
}
