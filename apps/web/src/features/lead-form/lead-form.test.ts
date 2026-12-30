import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  CONSENT_TEXT,
  leadAnswersSchema,
  leadFormMessages,
  leadFormSchema,
  normalisePhoneInput,
  phonePattern,
  toStoredPhone,
} from "./lead-schema";
import { cairoTimestamp, createRequestId, signAnswersToken, verifyAnswersToken } from "@/features/contact-leads/server/contact-lead-store";

const validLead = {
  name: "محمد سويد",
  phone: "01068274662",
  activity: "مصنع أثاث",
  city: "السادات",
};

describe("الفورم الموحد: قاعدة الموبايل", () => {
  test("بيشيل المسافات والشرط والأقواس ويحول الأرقام العربي", () => {
    expect(normalisePhoneInput("٠١٠ ٦٨٢٧-٤٦٦٢")).toBe("01068274662");
    expect(normalisePhoneInput("(010) 6827-4662")).toBe("01068274662");
  });

  test("نفس الرقم بكل الصيغ بيتحفظ بصيغة +20", () => {
    for (const value of ["01068274662", "٠١٠٦٨٢٧٤٦٦٢", "010 6827 4662", "+201068274662", "00201068274662"]) {
      expect(toStoredPhone(value)).toBe("+201068274662");
    }
  });

  test("بيقبل الشبكات المصرية الأربعة ويرفض الغلط", () => {
    for (const prefix of ["010", "011", "012", "015"]) {
      expect(phonePattern.test(`${prefix}68274662`)).toBe(true);
    }

    for (const value of ["0136827466", "013682746620", "01368274662", "123", "abcdefghijk"]) {
      expect(phonePattern.test(normalisePhoneInput(value))).toBe(false);
    }
  });
});

describe("الفورم الموحد: قواعد التحقق", () => {
  test("الاسم والموبايل والنشاط والمدينة إجباريين", () => {
    const result = leadFormSchema.safeParse({ name: "م", phone: "123", activity: "", city: "" });
    expect(result.success).toBe(false);

    const fields = new Set(result.success ? [] : result.error.issues.map((issue) => String(issue.path[0])));
    expect(fields).toEqual(new Set(["name", "phone", "activity", "city"]));
  });

  test("الطلب بيعدي من غير موافقة ومن غير خدمة ومن غير كلام", () => {
    const result = leadFormSchema.safeParse(validLead);
    expect(result.success).toBe(true);
    expect(result.success && result.data.consent).toBeUndefined();
  });

  test("الكلام أطول من 600 حرف بيرجع رسالة واضحة", () => {
    const result = leadFormSchema.safeParse({ ...validLead, note: "ا".repeat(601) });
    expect(result.success).toBe(false);
    expect(result.success ? "" : result.error.issues[0]?.message).toBe("الكلام أطول من 600 حرف");
  });
});

describe("الفورم الموحد: رقم الطلب والرمز الموقع", () => {
  test("رقم الطلب بصيغة SW-YYMMDD وبعده 4 حروف وأرقام", () => {
    expect(createRequestId(new Date("2026-12-30T12:00:00Z"))).toMatch(/^SW-261230-[A-Z0-9]{4}$/);
  });

  test("تاريخ الطلب بتوقيت القاهرة", () => {
    expect(cairoTimestamp(new Date("2026-12-30T12:00:00Z"))).toBe("2026-12-30T14:00:00+02:00");
  });

  test("الرمز بيتحقق لنفس الطلب بس، وبيقع بعد 30 دقيقة", () => {
    process.env.SWEED_LEADS_SECRET = "test-secret-value";

    const requestId = "SW-261230-AB12";
    const token = signAnswersToken(requestId);

    expect(verifyAnswersToken(requestId, token)).toBe(true);
    expect(verifyAnswersToken("SW-261230-ZZ99", token)).toBe(false);
    expect(verifyAnswersToken(requestId, token, Date.now() + 31 * 60 * 1_000)).toBe(false);
    expect(verifyAnswersToken(requestId, "")).toBe(false);

    delete process.env.SWEED_LEADS_SECRET;
  });
});

describe("الفورم الموحد: إجابات الأسئلة", () => {
  const base = { requestId: "SW-261230-AB12", token: "a".repeat(32) };

  test("إجابة واحدة بس بتعدي، مش لازم الخمسة", () => {
    expect(leadAnswersSchema.safeParse({ ...base, answers: { sec: "صناعة" } }).success).toBe(true);
    expect(leadAnswersSchema.safeParse({ ...base, answers: {} }).success).toBe(true);
    expect(
      leadAnswersSchema.safeParse({
        ...base,
        answers: { sec: "صناعة", stg: "شغال من أكتر من 3 سنين", goal: "مبيعات أكتر" },
      }).success,
    ).toBe(true);
  });

  test("مفتاح مش من الأسئلة بيترفض، ورقم طلب غلط بيترفض", () => {
    expect(leadAnswersSchema.safeParse({ ...base, answers: { nope: "حاجة" } }).success).toBe(false);
    expect(leadAnswersSchema.safeParse({ ...base, requestId: "SW-1-AB", answers: {} }).success).toBe(false);
  });
});

describe("الفورم الموحد: نص ثابت", () => {
  test("نص الموافقة ورسايل الحالات مكتوبين بالحرف", () => {
    expect(CONSENT_TEXT).toBe(
      "موافق سويد تبعتلي متابعة ومعلومات تخص مشروعي على واتساب، وأقدر أوقفها في أي وقت.",
    );
    expect(leadFormMessages.success).toContain("تم استلام طلبك");
    expect(leadFormMessages.failure).toBe("الطلب ما وصلش، جرب تاني بعد شوية أو كلمنا واتساب");
  });

  test("مربع الموافقة فاضي، وما بيتعلمش لوحده", () => {
    const source = readFileSync(new URL("./lead-form.tsx", import.meta.url), "utf8");

    expect(source).toContain('checked={values.consent}');
    expect(source).toContain("consent: false,");
    expect(source).not.toContain("defaultChecked");
  });

  test("مفيش placeholder بدل اسم الخانة", () => {
    const source = readFileSync(new URL("./lead-form.tsx", import.meta.url), "utf8");

    expect(source).not.toContain("placeholder=");
  });

  test("جملة وقت الرد القديمة مش موجودة", () => {
    const source = readFileSync(new URL("./lead-schema.ts", import.meta.url), "utf8");

    expect(source).not.toContain("\u062E\u0644\u0627\u0644 \u064A\u0648\u0645 \u0639\u0645\u0644");
  });
});
