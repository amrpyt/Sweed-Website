import { describe, expect, test } from "bun:test";
import flow from "@content/whatsapp-flow.json";
import { isOpen, payloadFor, reply, summary, type Context, type Input, type Outcome, type State } from "./engine";

const OPEN = Date.parse("2027-01-05T10:00:00Z");
const NIGHT = Date.parse("2027-01-05T20:00:00Z");
const slots = [
  { title: "السبت 12 ونص", date: "2027-01-09", hour: "12:30 م" },
  { title: "الأحد 4 العصر", date: "2027-01-10", hour: "4:00 م" },
];
const base: Context = { now: OPEN, site: "https://sweed.test", address: "السادات", slots };

/** محادثة كاملة: كلام، أو رقم اختيار من آخر رسالة. */
function talk(steps: (string | number)[], context: Partial<Context> = {}) {
  let state: State | null = null;
  let last: Outcome | undefined;
  for (const step of steps) {
    const message = last?.send.at(-1);
    const input: Input =
      typeof step === "number"
        ? { type: "choice", id: (message!.buttons ?? message!.list!.rows)[step]!.id }
        : step === "صورة"
          ? { type: "media" }
          : { type: "text", text: step };
    last = reply(state, input, { ...base, ...context });
    state = last.state;
  }
  return last!;
}
const textOf = (id: string) => flow.messages.find((message) => message.id === id)!.text;

describe("محرك واتساب", () => {
  test("الرحلة من الإعلانات للمراجعة، والطلب بقيم السي ار ام", () => {
    const end = talk(["سلام", 2, 2, 4, 0, 0, 1, 1, "كريم", 0]);
    expect(end.complete).toBe(true);
    expect(end.handover).toBe("review");
    expect(end.send[0]!.text).toStartWith("تمام يا كريم، طلبك وإجاباتك وصلوا");
    expect(end.state.answers.sec).toEqual({ shown: "مطعم أو كافيه", value: "محل أو مطعم أو خدمة" });
    expect(end.state.answers.who!.value).toBe("أنا وشريك وهيحضر الجلسة");
    expect(summary(end.state, "+201000000000").split("\n")).toEqual([
      "عميل جديد من واتساب",
      "الاسم: كريم",
      "الرقم: \u200e+201000000000",
      "محتاج: بصرف على إعلانات",
      "التفصيلة: شركة أو فريلانسر",
      "المجال: مطعم أو كافيه",
      "المرحلة: بيبيع من أكتر من سنة",
      "الهدف: توسع أو رقم محدد",
      "القرار: أنا وشريكي وهيحضر",
      "النتيجة: مراجعة مدير المبيعات، رسالة هنا",
    ]);
  });

  test("الحجز بميعاد فاضي ومكان، والتأكيد من غير لينك مش موجود", () => {
    const end = talk(["سلام", 1, 0, 1, 0, 0, 0, 1, 1, "منى", 0], { band: "session" });
    expect(end.state.slot).toEqual(slots[1]);
    expect(end.send[0]!.text).toContain("ميعادك اتسجل يوم الأحد الساعة 4 العصر");
    expect(end.send[0]!.text).toContain("عنوان المقر: السادات");
    expect(end.send[0]!.text).not.toContain("لينك الجلسة");
  });

  test("المشروع الجديد مرحلته بتتسجل لوحدها، وحاجة تانية بتتكتب", () => {
    const end = talk(["سلام", 0, 0, 6, "ورشة خشب"]);
    expect(end.state.at).toBe("WM12");
    expect(end.state.answers.stg!.value).toBe("لسه بيجهز أو فكرة");
    expect(end.state.answers.sec).toEqual({ shown: "حاجة تانية", value: "حاجة تانية", text: "ورشة خشب" });
  });

  test("الجاي من صفحة خدمة بيبدأ من سؤالها", () => {
    for (const { page, start } of flow.entry_from_page.slice(0, 8))
      expect(talk([`أهلا سويد، بكلمكم من صفحة ${page}`]).state.at, page).toBe(start);
    expect(talk(["أهلا سويد، سألت على الموقع: بتشتغلوا فين؟"]).handover).toBe("question");
  });

  test("السعر والشكوى وطلب شخص في أي خطوة", () => {
    expect(talk(["سلام", 2, "بكام الباقة؟"]).send[0]!.text).toBe(textOf("WM23"));
    expect(talk(["سلام", "عندي شكوى"]).send[0]!.text).toBe(textOf("WM22"));
    expect(talk(["سلام", "عندي شكوى", "الشغل اتأخر"]).handover).toBe("complaint");
    expect(talk(["سلام", 2, "عايز أكلم حد من الفريق"]).send[0]!.text).toBe(textOf("WM21"));
    expect(talk(["سلام", "حد من الفريق"], { now: NIGHT }).send[0]!.text).toBe(textOf("WM28"));
  });

  test("الكلام العام مرة يوجهه، والتانية لشخص، وبعدها المساعد يسكت", () => {
    expect(talk(["سلام", "تفاصيل"]).send[0]!.text).toBe(textOf("WM24"));
    const end = talk(["سلام", "تفاصيل", "تفاصيل تانية"]);
    expect([end.send[0]!.text, end.handover]).toEqual([textOf("WM25"), "vague"]);
    expect(reply(end.state, { type: "text", text: "ألو" }, base).send).toEqual([]);
  });

  test("كلمة وقف بتوقف من أي خطوة، وأي كلمة بعدها تبدأ من جديد", () => {
    for (const word of ["وقف", "إلغاء", "STOP", " وقف. "]) {
      const end = talk(["سلام", 2, word]);
      expect([end.state.stopped, end.send[0]!.text]).toEqual([true, textOf("WM30")]);
      expect(reply(end.state, { type: "text", text: "سلام" }, base).state.at).toBe("WM01");
    }
  });

  test("الصورة بترجع لنفس السؤال", () => {
    expect(talk(["سلام", 2, "صورة"]).send[0]!.text).toBe(textOf("WM26"));
    expect(talk(["سلام", 2, "صورة", 0]).send[0]!.text).toBe(textOf("WM04"));
  });

  test("برة المواعيد القايمة نفسها بكلام تاني", () => {
    const night = talk(["سلام"], { now: NIGHT });
    expect(night.send[0]!.text).toBe(textOf("WM27"));
    expect(night.send[0]!.list!.rows).toHaveLength(9);
    expect([isOpen(OPEN), isOpen(NIGHT), isOpen(Date.parse("2027-01-08T10:00:00Z"))]).toEqual([true, false, false]);
  });

  test("كل رسالة جوه حدود المنصة", () => {
    const { limits } = flow;
    for (const message of flow.messages) {
      const buttons = message.type === "زراير";
      expect(message.text.length, message.id).toBeLessThanOrEqual(buttons ? limits.body_chars : limits.list_body_chars);
      expect(message.options.length, message.id).toBeLessThanOrEqual(buttons ? limits.buttons : limits.list_rows);
      for (const { title, description = "" } of message.options) {
        expect(title.length, title).toBeLessThanOrEqual(buttons ? limits.button_chars : limits.row_title_chars);
        expect(description.length, title).toBeLessThanOrEqual(limits.row_desc_chars);
      }
    }
    expect(payloadFor("201000000000", talk(["سلام"]).send[0]!)).toMatchObject({ type: "interactive", interactive: { type: "list" } });
  });

  test("التحية بيترد عليها بمثلها وبعدها الرسالة", () => {
    expect(talk(["صباح الخير"]).send[0]!.text).toBe(`صباح النور.\n${textOf("WM01")}`);
    expect(talk(["السلام عليكم"], { now: NIGHT }).send[0]!.text).toBe(`وعليكم السلام.\n${textOf("WM27")}`);
  });

  test("السؤال المكتوب بيترد عليه من بنك اسأل سويد ومعاه زرار القايمة", () => {
    const answered = talk(["سلام", 2, "بتشتغلوا مع الخليج؟"]);
    expect(answered.send[0]!.text).toStartWith("أيوه، معانا عملاء في السعودية");
    expect(answered.send[0]!.buttons!.map(({ title }) => title)).toEqual(["افتح القايمة"]);
    expect(talk(["سلام", 2, "بتشتغلوا مع الخليج؟", 0]).state.at).toBe("WM01");
    expect(talk(["سلام", "تقسيط كام شهر"]).send[0]!.text).toBe(textOf("WM23"));
    expect(talk(["سلام", "عايز فلوسي"]).send[0]!.text).toBe(textOf("WM22"));
  });

  test("الطلب السريع بيتكتب ويوصل لشخص", () => {
    const end = talk(["سلام", 2, 4, 2, "تصميم بوست لافتتاح محل"]);
    expect([end.handover, end.state.typed]).toEqual(["person", ["تصميم بوست لافتتاح محل"]]);
  });

  test("ميعاد التواصل اللي العميل بيكتبه بيوصل للفريق", () => {
    const { state } = talk(["سلام", 2]);
    const asked = reply(state, { type: "choice", id: "WM29:2" }, base);
    expect(asked.send[0]!.text).toBe("تحب نكلمك إمتى؟");
    const end = reply(asked.state, { type: "text", text: "بكره الساعة 5" }, base);
    expect([end.handover, end.state.typed]).toEqual(["callback", ["بكره الساعة 5"]]);
  });

  test("الاختيار اللي بيفتح صفحة بيبعت زرار لينك واحد", () => {
    const sent = talk(["سلام", 1, 0, 1, 0, 0, 0, 2], { band: "session" }).send[0]!;
    expect(sent.link).toEqual({ title: "أختار ميعاد تاني", url: "https://sweed.test/contact" });
    expect(payloadFor("201000000000", sent)).toMatchObject({ interactive: { type: "cta_url" } });
  });

  test("رقم اختيار ملعوب فيه ما بيوقعش المحرك", () => {
    for (const id of ["", "WM99:0", "WM01:99", "WM14:0", "__proto__:0", "WM01:x"])
      expect(reply(null, { type: "choice", id }, base).send.length).toBeGreaterThan(0);
  });
});
