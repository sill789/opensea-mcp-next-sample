export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
                ฿
              </span>
              <span className="text-base font-bold text-slate-900">เงินไว</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
              สินเชื่อรายเดือนสำหรับลูกค้าที่มีรายได้ประจำ สมัครด้วยบัตรประชาชนใบเดียว
              รู้ผลไว และรับเงินเข้าบัญชีไม่เกิน 30 นาทีหลังอนุมัติ
            </p>
          </div>

          <div className="text-sm text-slate-500">
            <p className="font-semibold text-slate-900">อัตราดอกเบี้ยและเงื่อนไข</p>
            <ul className="mt-2 space-y-1.5">
              <li>ดอกเบี้ยคงที่ 1.25% ต่อเดือน (สูงสุด 15% ต่อปี)</li>
              <li>ผ่อนชำระ 6 – 24 เดือน</li>
              <li>วงเงิน 10,000 – 300,000 บาท</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
          แอปนี้เป็นต้นแบบเพื่อการสาธิต (demo) ไม่ใช่ผู้ให้บริการสินเชื่อที่ได้รับใบอนุญาต
          และไม่มีการโอนเงินจริง การประกอบธุรกิจสินเชื่อรายย่อยต้องได้รับอนุญาตจากธนาคารแห่งประเทศไทย
          ผู้กู้ควรศึกษาข้อมูลและความสามารถในการชำระหนี้ก่อนตัดสินใจกู้ทุกครั้ง
        </div>
      </div>
    </footer>
  );
}
