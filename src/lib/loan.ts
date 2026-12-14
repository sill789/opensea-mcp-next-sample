export const LOAN_PRODUCT = {
  minAmount: 10_000,
  maxAmount: 300_000,
  amountStep: 5_000,
  /** อัตราดอกเบี้ยแบบคงที่ (flat rate) ต่อเดือน */
  ratePerMonth: 0.0125,
  terms: [6, 12, 18, 24],
  minIncome: 12_000,
  /** เป้าหมายเวลาที่เงินเข้าบัญชีหลังอนุมัติ (นาที) */
  payoutMinutes: 30,
} as const;

export const THAI_BANKS = [
  'ธนาคารกสิกรไทย',
  'ธนาคารไทยพาณิชย์',
  'ธนาคารกรุงเทพ',
  'ธนาคารกรุงไทย',
  'ธนาคารกรุงศรีอยุธยา',
  'ธนาคารทหารไทยธนชาต',
  'ธนาคารออมสิน',
  'ธนาคารอาคารสงเคราะห์',
] as const;

export type LoanQuote = {
  principal: number;
  interest: number;
  total: number;
  monthly: number;
};

export function calculateLoan(amount: number, months: number): LoanQuote {
  const principal = Math.round(amount);
  const interest = Math.round(principal * LOAN_PRODUCT.ratePerMonth * months);
  const total = principal + interest;

  return {
    principal,
    interest,
    total,
    monthly: Math.round(total / months),
  };
}

const numberFormatter = new Intl.NumberFormat('th-TH', {
  maximumFractionDigits: 0,
});

export function formatTHB(value: number) {
  return `฿${numberFormatter.format(Math.round(value))}`;
}

export function formatNumber(value: number) {
  return numberFormatter.format(Math.round(value));
}

export function isValidThaiId(value: string) {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 13) return false;

  let sum = 0;
  for (let i = 0; i < 12; i += 1) {
    sum += Number(digits[i]) * (13 - i);
  }

  return (11 - (sum % 11)) % 10 === Number(digits[12]);
}

export function isValidPhone(value: string) {
  return /^0\d{9}$/.test(value.replace(/[\s-]/g, ''));
}

export function maskThaiId(value: string) {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 13) return value;
  return `x-xxxx-xxxxx-${digits.slice(9, 12)}-${digits[12]}`;
}

export function maskAccount(value: string) {
  const digits = value.replace(/\D/g, '');
  if (digits.length < 4) return value;
  return `xxx-x-x${digits.slice(-4)}`;
}

export type Application = {
  reference: string;
  fullName: string;
  nationalId: string;
  phone: string;
  income: number;
  amount: number;
  term: number;
  bank: string;
  accountNumber: string;
  submittedAt: number;
};

const STORAGE_KEY = 'moneywai.application.v1';

export function saveApplication(application: Application) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(application));
}

export function loadApplication(): Application | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Application;
    if (!parsed?.reference || !parsed?.submittedAt) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearApplication() {
  window.localStorage.removeItem(STORAGE_KEY);
}

export type ApplicationStage = {
  key: string;
  label: string;
  detail: string;
  /** เวลาที่ขั้นตอนนี้เริ่มนับจากตอนส่งคำขอ (มิลลิวินาที) */
  atMs: number;
};

/**
 * ขั้นตอนการพิจารณา — ในโหมดสาธิตจะย่นเวลาให้เห็นผลภายในไม่กี่วินาที
 * แต่ยังคงแสดงกรอบเวลาจริง "เงินเข้าบัญชีภายใน 30 นาทีหลังอนุมัติ"
 */
export const APPLICATION_STAGES: ApplicationStage[] = [
  {
    key: 'received',
    label: 'ได้รับคำขอแล้ว',
    detail: 'ระบบบันทึกข้อมูลของท่านเรียบร้อย',
    atMs: 0,
  },
  {
    key: 'verifying',
    label: 'กำลังยืนยันตัวตน',
    detail: 'ตรวจสอบเลขบัตรประชาชนและรายได้',
    atMs: 2_000,
  },
  {
    key: 'approved',
    label: 'อนุมัติวงเงินแล้ว',
    detail: 'วงเงินพร้อมโอนเข้าบัญชีของท่าน',
    atMs: 6_000,
  },
  {
    key: 'transferring',
    label: 'กำลังโอนเงินเข้าบัญชี',
    detail: 'โอนผ่านบัญชีธนาคารที่ท่านแจ้งไว้',
    atMs: 12_000,
  },
  {
    key: 'credited',
    label: 'เงินเข้าบัญชีแล้ว',
    detail: 'กรุณาตรวจสอบยอดเงินในบัญชีของท่าน',
    atMs: 20_000,
  },
];

export function getStageIndex(elapsedMs: number) {
  let index = 0;
  APPLICATION_STAGES.forEach((stage, i) => {
    if (elapsedMs >= stage.atMs) index = i;
  });
  return index;
}

export function formatElapsed(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function createReference() {
  const stamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 900 + 100);
  return `MW${stamp}${random}`;
}
