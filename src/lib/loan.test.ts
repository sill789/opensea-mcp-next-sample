import { describe, expect, it } from "vitest";
import {
  APPLICATION_STAGES,
  LOAN_PRODUCT,
  calculateLoan,
  createReference,
  formatElapsed,
  formatNumber,
  formatTHB,
  getStageIndex,
  isValidPhone,
  isValidThaiId,
  maskAccount,
  maskThaiId,
} from "./loan";

describe("calculateLoan", () => {
  it("คำนวณดอกเบี้ยคงที่และค่างวดของวงเงิน 50,000 บาท 12 เดือน", () => {
    expect(calculateLoan(50_000, 12)).toEqual({
      principal: 50_000,
      interest: 7_500,
      total: 57_500,
      monthly: 4_792,
    });
  });

  it("คำนวณวงเงิน 100,000 บาท 12 เดือน", () => {
    expect(calculateLoan(100_000, 12)).toEqual({
      principal: 100_000,
      interest: 15_000,
      total: 115_000,
      monthly: 9_583,
    });
  });

  it("คำนวณวงเงินขั้นต่ำ 10,000 บาท 6 เดือน", () => {
    expect(calculateLoan(LOAN_PRODUCT.minAmount, 6)).toEqual({
      principal: 10_000,
      interest: 750,
      total: 10_750,
      monthly: 1_792,
    });
  });

  it("คำนวณวงเงินสูงสุด 300,000 บาท 24 เดือน", () => {
    expect(calculateLoan(LOAN_PRODUCT.maxAmount, 24)).toEqual({
      principal: 300_000,
      interest: 90_000,
      total: 390_000,
      monthly: 16_250,
    });
  });

  it("ปัดเงินต้นทศนิยมให้เป็นจำนวนเต็มก่อนคิดดอกเบี้ย", () => {
    expect(calculateLoan(12_499.6, 12).principal).toBe(12_500);
    expect(calculateLoan(12_499.4, 12).principal).toBe(12_499);
  });

  it("ค่างวดทุกเดือนเท่ากันและคลาดเคลื่อนจากยอดรวมไม่เกินปัดเศษ", () => {
    for (const amount of [10_000, 37_500, 120_000, 300_000]) {
      for (const term of LOAN_PRODUCT.terms) {
        const quote = calculateLoan(amount, term);
        const diff = Math.abs(quote.monthly * term - quote.total);

        expect(quote.total).toBe(quote.principal + quote.interest);
        expect(diff).toBeLessThan(term);
      }
    }
  });

  it("ระยะเวลานานขึ้นทำให้ดอกเบี้ยรวมสูงขึ้นและค่างวดต่อเดือนลดลง", () => {
    const quotes = LOAN_PRODUCT.terms.map((term) => calculateLoan(100_000, term));

    for (let i = 1; i < quotes.length; i += 1) {
      expect(quotes[i].interest).toBeGreaterThan(quotes[i - 1].interest);
      expect(quotes[i].monthly).toBeLessThan(quotes[i - 1].monthly);
    }
  });

  it("วงเงินมากขึ้นทำให้ค่างวดต่อเดือนมากขึ้นเมื่อระยะเวลาเท่ากัน", () => {
    expect(calculateLoan(20_000, 12).monthly).toBeLessThan(
      calculateLoan(40_000, 12).monthly,
    );
  });
});

describe("isValidThaiId", () => {
  it("รับเลขบัตรประชาชนที่ถูกต้องตามหลัก checksum", () => {
    expect(isValidThaiId("1234567890121")).toBe(true);
    expect(isValidThaiId("1101700202348")).toBe(true);
  });

  it("รับเลขบัตรที่จัดรูปแบบด้วยขีดคั่นได้", () => {
    expect(isValidThaiId("1-2345-67890-12-1")).toBe(true);
  });

  it("ปฏิเสธเลขบัตรที่ checksum ไม่ถูกต้อง", () => {
    expect(isValidThaiId("1234567890120")).toBe(false);
    expect(isValidThaiId("1101700202345")).toBe(false);
  });

  it("ปฏิเสธเลขบัตรที่จำนวนหลักไม่ครบ 13 หลัก", () => {
    expect(isValidThaiId("123456789012")).toBe(false);
    expect(isValidThaiId("12345678901211")).toBe(false);
    expect(isValidThaiId("")).toBe(false);
  });

  it("ปฏิเสธข้อความที่ไม่ใช่ตัวเลข", () => {
    expect(isValidThaiId("abcdefghijklm")).toBe(false);
  });

  it("ปฏิเสธเลข 0 ทั้ง 13 หลัก", () => {
    expect(isValidThaiId("0000000000000")).toBe(false);
  });
});

describe("isValidPhone", () => {
  it("รับเบอร์มือถือ 10 หลักที่ขึ้นต้นด้วย 0", () => {
    expect(isValidPhone("0812345678")).toBe(true);
  });

  it("รับเบอร์ที่คั่นด้วยขีดหรือช่องว่าง", () => {
    expect(isValidPhone("081-234-5678")).toBe(true);
    expect(isValidPhone("081 234 5678")).toBe(true);
  });

  it("ปฏิเสธเบอร์ที่ผิดรูปแบบ", () => {
    expect(isValidPhone("812345678")).toBe(false);
    expect(isValidPhone("1812345678")).toBe(false);
    expect(isValidPhone("08123456789")).toBe(false);
    expect(isValidPhone("")).toBe(false);
  });
});

describe("การปิดข้อมูลส่วนตัว", () => {
  it("ปิดเลขบัตรประชาชนโดยเหลือ 4 หลักท้าย", () => {
    expect(maskThaiId("1234567890121")).toBe("x-xxxx-xxxxx-012-1");
  });

  it("คืนค่าเดิมเมื่อเลขบัตรไม่ครบ 13 หลัก", () => {
    expect(maskThaiId("1234")).toBe("1234");
  });

  it("ปิดเลขบัญชีโดยเหลือ 4 หลักท้าย", () => {
    expect(maskAccount("1234567890")).toBe("xxx-x-x7890");
    expect(maskAccount("123456789012")).toBe("xxx-x-x9012");
  });

  it("คืนค่าเดิมเมื่อเลขบัญชีสั้นเกินไป", () => {
    expect(maskAccount("123")).toBe("123");
  });
});

describe("การจัดรูปแบบตัวเลข", () => {
  it("แสดงจำนวนเงินเป็นบาทพร้อมตัวคั่นหลักพัน", () => {
    expect(formatTHB(4_792)).toBe("฿4,792");
    expect(formatTHB(300_000)).toBe("฿300,000");
    expect(formatTHB(0)).toBe("฿0");
  });

  it("ปัดทศนิยมของจำนวนเงินก่อนแสดงผล", () => {
    expect(formatTHB(1_234.6)).toBe("฿1,235");
  });

  it("จัดรูปแบบตัวเลขทั่วไป", () => {
    expect(formatNumber(1_000_000)).toBe("1,000,000");
    expect(formatNumber(0)).toBe("0");
  });
});

describe("APPLICATION_STAGES", () => {
  it("มีครบ 5 ขั้นตอนตามลำดับการอนุมัติ", () => {
    expect(APPLICATION_STAGES.map((stage) => stage.key)).toEqual([
      "received",
      "verifying",
      "approved",
      "transferring",
      "credited",
    ]);
  });

  it("ทุกขั้นตอนมีข้อความอธิบายและ key ไม่ซ้ำกัน", () => {
    const keys = new Set(APPLICATION_STAGES.map((stage) => stage.key));

    expect(keys.size).toBe(APPLICATION_STAGES.length);
    for (const stage of APPLICATION_STAGES) {
      expect(stage.label.length).toBeGreaterThan(0);
      expect(stage.detail.length).toBeGreaterThan(0);
    }
  });

  it("เวลาเริ่มของแต่ละขั้นตอนเรียงจากน้อยไปมากและเริ่มที่ 0", () => {
    expect(APPLICATION_STAGES[0].atMs).toBe(0);

    for (let i = 1; i < APPLICATION_STAGES.length; i += 1) {
      expect(APPLICATION_STAGES[i].atMs).toBeGreaterThan(
        APPLICATION_STAGES[i - 1].atMs,
      );
    }
  });
});

describe("getStageIndex", () => {
  it("อยู่ที่ขั้นตอนแรกทันทีหลังส่งคำขอ", () => {
    expect(getStageIndex(0)).toBe(0);
    expect(getStageIndex(1_999)).toBe(0);
  });

  it("เปลี่ยนขั้นตอนเมื่อถึงเวลาของขั้นตอนนั้นพอดี", () => {
    expect(getStageIndex(2_000)).toBe(1);
    expect(getStageIndex(6_000)).toBe(2);
    expect(getStageIndex(12_000)).toBe(3);
    expect(getStageIndex(20_000)).toBe(4);
  });

  it("ยังอยู่ขั้นตอนเดิมก่อนถึงเวลาเปลี่ยนขั้นตอน", () => {
    expect(getStageIndex(5_999)).toBe(1);
    expect(getStageIndex(11_999)).toBe(2);
    expect(getStageIndex(19_999)).toBe(3);
  });

  it("ค้างที่ขั้นตอนสุดท้ายเมื่อผ่านเวลาไปนานแล้ว", () => {
    expect(getStageIndex(1_800_000)).toBe(APPLICATION_STAGES.length - 1);
  });

  it("ขั้นตอนไม่ย้อนกลับเมื่อเวลามากขึ้น", () => {
    let previous = 0;

    for (let ms = 0; ms <= 25_000; ms += 250) {
      const index = getStageIndex(ms);
      expect(index).toBeGreaterThanOrEqual(previous);
      previous = index;
    }
  });
});

describe("formatElapsed", () => {
  it("แสดงเวลาเป็นนาที:วินาที", () => {
    expect(formatElapsed(0)).toBe("0:00");
    expect(formatElapsed(19_000)).toBe("0:19");
    expect(formatElapsed(61_000)).toBe("1:01");
    expect(formatElapsed(1_800_000)).toBe("30:00");
  });

  it("ปัดเศษวินาทีทิ้งและไม่แสดงค่าติดลบ", () => {
    expect(formatElapsed(999)).toBe("0:00");
    expect(formatElapsed(-5_000)).toBe("0:00");
  });
});

describe("createReference", () => {
  it("สร้างเลขที่คำขอรูปแบบ MW ตามด้วยตัวเลข 9 หลัก", () => {
    for (let i = 0; i < 20; i += 1) {
      expect(createReference()).toMatch(/^MW\d{9}$/);
    }
  });
});
