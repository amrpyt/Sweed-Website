import { afterEach, describe, expect, mock, spyOn, test } from "bun:test";
import { normalisePhone } from "./phone";
import { requestKeys } from "./request-key";
import { requestSchema, requestSchemaWith, shownDay, type RequestInput } from "./schema";
import { sendRequest } from "./send";

const day = (ahead: number) => {
  const date = new Date(Date.now() + ahead * 864e5);
  if (date.getUTCDay() === 5) date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
};

const origin = { key: "3f0c9f5e-6f0e-4d1b-9a51-0d6c0b7e2a11", page: "/contact" };

const booking = {
  form: "booking",
  need: { shown: "تأسيس براند كامل", pack: "الأساس" },
  pain: { shown: "حاجة تانية", text: "التوصيل" },
  sec: { shown: "مطعم أو كافيه" },
  stg: { shown: "لسه بيجهز أو فكرة" },
  goal: { shown: "لسه ما حددتش" },
  who: { shown: "أنا" },
  n: "عميل تجربة",
  m: "٠١٠ ٠٠٠٠ ٠٠٠٠",
  a: "مطعم في السادات",
  day: day(3),
  hour: "2:00 م",
  place: "زووم",
  agree: true,
  ...origin,
} satisfies RequestInput;

const fieldOf = (change: object, base: object = booking) => {
  const result = requestSchema.safeParse({ ...base, ...change });
  return result.success ? null : result.error.issues[0]!.path[0];
};

describe("الرقم", () => {
  test("كل أشكال الرقم المصري بتتحفظ بشكل واحد", () => {
    for (const input of ["01000000000", "٠١٠٠٠٠٠٠٠٠٠", "010 0000 0000", "+20 100 000 0000", "00201000000000", "201000000000", "+2001000000000"])
      expect(normalisePhone(input), input).toBe("+201000000000");
  });
  test("الدولي بكود الدولة مقبول، والغلط مرفوض", () => {
    expect(normalisePhone("+966 50 000 0000")).toBe("+966500000000");
    for (const input of ["", "0130000000", "01300000000", "0100000000", "+2013000000", "966500000000", "01000000000x"])
      expect(normalisePhone(input), input).toBeNull();
  });
});

describe("خانات الحجز", () => {
  test("القيمة بتيجي من ملف الخانات، مش من المتصفح", () => {
    const result = requestSchema.parse(booking);
    expect(result).toMatchObject({
      m: "+201000000000",
      need: { value: "باقة الأساس", shown: "تأسيس براند كامل، الأساس" },
      pain: { value: "حاجة تانية", text: "التوصيل" },
      sec: { value: "محل أو مطعم أو خدمة", shown: "مطعم أو كافيه" },
    });
  });
  test("الخدمة المضافة من اللوحة بتتسجل باسمها، والاسم المش معروف بيترفض", () => {
    const asked = { ...booking, need: { shown: "خدمة تجربة" } };
    expect(requestSchemaWith(["خدمة تجربة"]).parse(asked)).toMatchObject({ need: { value: "خدمة تجربة", shown: "خدمة تجربة" } });
    expect(requestSchema.safeParse(asked).success).toBe(false);
  });
  test("كل خانة بترفض القيمة الغلط لوحدها", () => {
    const script = "<script>alert(1)</script>";
    for (const key of ["need", "pain", "sec", "stg", "goal", "who"]) expect(fieldOf({ [key]: { shown: script } }), key).toBe(key);
    for (const key of ["hour", "place", "day", "m", "agree", "page", "key"]) expect(fieldOf({ [key]: script }), key).toBe(key);
    expect(fieldOf({ pain: { shown: "حاجة تانية", text: " " } })).toBe("pain");
    expect(fieldOf({ need: { shown: "تأسيس براند كامل" } })).toBe("need");
    expect(fieldOf({ agree: false })).toBe("agree");
    expect(fieldOf({ n: " " })).toBe("n");
    expect(fieldOf({ n: "س".repeat(81) })).toBe("n");
    expect(fieldOf({ msg: "س".repeat(401) })).toBe("msg");
    expect(fieldOf({ day: day(-2) })).toBe("day");
    expect(fieldOf({ day: day(40) })).toBe("day");
    expect(requestSchema.safeParse({ ...booking, status: "done" }).success).toBe(false);
  });
  test("الحروف المخفية بتتشال من الكلام", () => {
    expect(requestSchema.parse({ ...booking, n: "\u202eعميل\u0000 تجربة\u200b" })).toMatchObject({ n: "عميل تجربة" });
  });
  test("اليوم بيتكتب زي التصميم", () => expect(shownDay("2027-01-03")).toBe("الأحد 3 يناير"));
});

describe("طلب العرض", () => {
  const offer = { form: "offer", o: "باقة الأساس", n: "عميل تجربة", t: "01000000000", ...origin, page: "/offers" };
  test("بيقبل العروض المكتوبة في الصفحة بس", () => {
    expect(fieldOf({}, offer)).toBeNull();
    expect(fieldOf({ o: "" }, offer)).toBeNull();
    expect(fieldOf({ o: "عرض مخترع" }, offer)).toBe("o");
  });
});

describe("الإرسال من المتصفح", () => {
  afterEach(() => mock.restore());
  const send = () => sendRequest(booking, { openedAt: Date.now() - 9_000, website: "" });
  const answer = (body: object, status: number) =>
    spyOn(globalThis, "fetch").mockResolvedValue(Response.json(body, { status }));

  test("النجاح بيظهر مع رقم محفوظ بس", async () => {
    answer({ ok: true, number: "SW-270101-ABCD" }, 201);
    expect(await send()).toEqual({ ok: true, number: "SW-270101-ABCD" });
    answer({ ok: true }, 200);
    expect((await send()).ok).toBe(false);
  });
  test("لو النت قطع أو الحفظ فشل، الواتساب فيه نفس البيانات", async () => {
    spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("network"));
    const result = await send();
    if (result.ok) throw new Error("مفروض يفشل");
    const message = decodeURIComponent(result.whatsapp);
    for (const part of ["عميل تجربة", "مطعم في السادات", "التوصيل", "الأساس", "زووم"]) expect(message).toContain(part);
    answer({ ok: false }, 502);
    expect((await send()).ok).toBe(false);
  });
});

describe("طلب صفحة الهبوط", () => {
  const landing = { form: "landing", offer: "asas", n: "عميل", t: "٠١٠٠٠٠٠٠٠٠٠", pains: ["مشكلة"], option: "لسه فكرة", ...origin, page: "/offer/asas" } satisfies RequestInput;
  test("الرقم بيتوحد، والغلط بيترفض بمكانه", () => {
    expect(requestSchema.parse(landing)).toMatchObject({ t: "+201000000000", pains: ["مشكلة"] });
    for (const [key, value] of [["offer", "../x"], ["n", "ع"], ["t", "123"], ["pains", Array(7).fill("x")]] as const)
      expect(fieldOf({ [key]: value }, landing), key).toBe(key);
    expect(requestSchema.safeParse({ ...landing, price: 1 }).success).toBe(false);
  });
  test("لو الطلب ما وصلش، الواتساب فيه كلامه", async () => {
    spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("network"));
    const result = await sendRequest(landing, { openedAt: 0, website: "" });
    mock.restore();
    if (result.ok) throw new Error("مفروض يفشل");
    for (const part of ["عميل", "مشكلة", "لسه فكرة"]) expect(decodeURIComponent(result.whatsapp)).toContain(part);
  });
});

describe("مفتاح الطلب", () => {
  test("نفس الكلام نفس المفتاح، وأي تعديل بمفتاح جديد", () => {
    const keys = requestKeys();
    const first = keys.for({ n: "تجربة", m: "01000000000" });
    expect(keys.for({ n: "تجربة", m: "01000000000" })).toBe(first);
    const edited = keys.for({ n: "تجربة", m: "01000000001" });
    expect(edited).not.toBe(first);
    expect(keys.for({ n: "تجربة", m: "01000000001" })).toBe(edited);
    keys.done();
    expect(keys.for({ n: "تجربة", m: "01000000001" })).not.toBe(edited);
  });
});
