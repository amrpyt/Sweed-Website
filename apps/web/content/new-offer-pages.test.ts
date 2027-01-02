import { describe, expect, test } from "bun:test";
import { images } from "./images";
import { wrongValue } from "./fields";
import {
  copyOfOffer,
  endOf,
  fieldsOfOffer,
  isOver,
  isWrittenOffer,
  nextCode,
  offerPageFields,
  offerPageSlug,
  offerPagesIn,
  offerWhatsapp,
  unfinishedOffer,
  writtenOffers,
  wrongOfferSlug,
} from "./new-offer-pages";

const photo = `media/${"a".repeat(32)}-900x600`;
const ready = {
  name: "عرض تجربة",
  code: "LP-09",
  title: "عنوان",
  text: "كلام",
  image: photo,
  cta: "ابعت",
  "pains.title": "حصل",
  "pains.0.text": "أول",
  "pains.1.text": "تاني",
  "price.title": "السعر",
  "price.ask": "عرض سعر",
  "list.0.title": "بند",
  "faq.title": "أسئلة",
  "faq.0.question": "سؤال",
  "faq.0.answer": "رد",
  "form.title": "اطلب",
  "form.send": "ابعت",
};
const one = (values: Record<string, unknown>, slug = "test-offer") =>
  offerPagesIn({ [`offer/${slug}`]: values }).find(
    (offer) => offer.slug === slug,
  )!;

describe("صفحات الهبوط المكتوبة", () => {
  for (const [slug, values] of Object.entries(writtenOffers)) {
    test(`${slug}: كل كلامه ليه خانة في اللوحة ومقبول فيها`, () => {
      const fields = new Map(
        offerPageFields.map((field) => [field.path, field]),
      );
      for (const [path, value] of Object.entries(values)) {
        const field = fields.get(path);
        expect(field, path).toBeDefined();
        if (field!.type === "image") expect(images, path).toHaveProperty(value);
        else expect(wrongValue(field!, value), path).toBeUndefined();
      }
      expect(unfinishedOffer(values)).toEqual({});
      expect(one({}, slug)).toMatchObject({ shown: true, name: values.name });
    });

    test(`${slug}: من غير كلمة ممنوعة ولا رأي أو ميعاد مش حقيقي`, () => {
      const text = Object.values(values).join("\n");
      expect(text).not.toMatch(/(^|\s)فين(\s|$)|وميض|البوصلة|[()[\]—!]/m);
      expect(text).not.toMatch(/[\u064b-\u0652]/);
      const { trust, price } = one({}, slug);
      expect([trust!.works, trust!.reviews, price.end]).toEqual([[], [], null]);
    });
  }

  test("الكود مختلف في كل عرض", () => {
    const codes = Object.values(writtenOffers).map(({ code }) => code!);
    expect(new Set(codes).size).toBe(codes.length);
    expect(nextCode([...codes, "عرض"])).toBe("LP-03");
    expect(nextCode([])).toBe("LP-01");
  });

  test("التعديل من اللوحة بيغير الخانة دي بس، والمسح بيشيل الجزء", () => {
    const edited = one({ "price.now": 49990, "session.0.time": "" }, "asas");
    expect(edited.price.now).toBe(49990);
    expect(edited.session).toBeNull();
    expect(edited.title).toEqual(one({}, "asas").title);
    const field = fieldsOfOffer("asas").find(({ path }) => path === "cta")!;
    expect(field.original).toBe(writtenOffers.asas!.cta!);
  });
});

describe("صفحة هبوط جديدة", () => {
  test("المكتملة بتظهر، والأجزاء الفاضية مش موجودة", () => {
    expect(one(ready)).toMatchObject({
      shown: true,
      route: "/offer/test-offer",
      change: null,
      trust: null,
      fit: null,
      session: null,
      samples: { items: [] },
      stages: { items: [] },
      price: { now: null, ask: "عرض سعر", before: null, end: null },
      seo: { title: "عنوان", description: "كلام" },
    });
    expect(one({ ...ready, hidden: "1" }).shown).toBe(false);
    expect(one({ name: "اسم" }).shown).toBe(false);
  });

  test("الناقص بيتقال بمكانه", () => {
    expect(Object.keys(unfinishedOffer({}))).toContain("price.ask");
    const wrong = unfinishedOffer({
      ...ready,
      "samples.1.use": "استخدام",
      "stages.0.title": "خطوة",
      "faq.3.answer": "رد",
    });
    expect(Object.keys(wrong).toSorted()).toEqual([
      "faq.3.question",
      "samples.1.image",
      "samples.1.inside",
      "samples.1.name",
      "stages.0.text",
      "stages.title",
    ]);
  });

  test("الرأي والشغل من غير موافقة بتاريخ ما بيظهروش وما بيتنشروش", () => {
    const review = {
      ...ready,
      "trust.title": "ليه",
      "trust.image": photo,
      "trust.0.title": "سبب",
      "reviews.0.text": "كلام العميل",
      "reviews.0.name": "عميل",
    };
    expect(Object.keys(unfinishedOffer(review))).toEqual([
      "reviews.0.approval",
    ]);
    expect(one(review).trust!.reviews).toEqual([]);
    const approval = { date: "2027-01-01", scope: "الموقع" };
    const ok = { ...review, "reviews.0.approval": approval };
    expect(unfinishedOffer(ok)).toEqual({});
    expect(one(ok).trust!.reviews).toMatchObject([{ name: "عميل" }]);
  });

  test("السعر القديم لازم يكون أكبر، ومن غير رقم حالي ما يظهرش", () => {
    const sale = { ...ready, "price.now": "900", "price.before": "900" };
    expect(unfinishedOffer(sale)).toHaveProperty(["price.before"]);
    expect(
      one({ ...ready, "price.now": 900, "price.before": 800 }).price.before,
    ).toBeNull();
    expect(
      one({ ...ready, "price.now": 900, "price.before": 1200 }).price.before,
    ).toBe(1200);
  });

  test("آخر يوم بيخلص نص الليل بتوقيت القاهرة، صيف وشتا", () => {
    expect(new Date(endOf("2027-01-05")).toISOString()).toBe(
      "2027-01-05T21:59:59.000Z",
    );
    expect(new Date(endOf("2027-07-05")).toISOString()).toBe(
      "2027-07-05T20:59:59.000Z",
    );
    const offer = one({ ...ready, "price.ends": "2027-01-05" });
    expect(isOver(offer, Date.parse("2027-01-05T21:00:00Z"))).toBe(false);
    expect(isOver(offer, Date.parse("2027-01-05T22:00:00Z"))).toBe(true);
    expect(isOver(one(ready))).toBe(false);
    expect(
      unfinishedOffer(
        { ...ready, "price.ends": "2027-01-05" },
        Date.parse("2027-02-01"),
      ),
    ).toHaveProperty(["price.ends"]);
  });

  test("النسخة من عرض موجود بتاخد الكلام، ومن غير سعر ولا ميعاد ولا آراء", () => {
    const values = Object.fromEntries(
      copyOfOffer(
        {
          ...writtenOffers.asas,
          "price.ends": "2027-01-05",
          "reviews.0.text": "رأي",
        },
        "عرض تاني",
        "LP-03",
      ).map(({ path, value }) => [path, value]),
    );
    expect(values).toMatchObject({
      name: "عرض تاني",
      code: "LP-03",
      cta: writtenOffers.asas!.cta!,
    });
    for (const path of ["price.now", "price.ends", "reviews.0.text"])
      expect(values, path).not.toHaveProperty([path]);
    expect(Object.keys(unfinishedOffer(values))).toEqual(["price.ask"]);
  });

  test("اللينك إنجليزي ومش متكرر", () => {
    expect(wrongOfferSlug("ramadan-offer")).toBeUndefined();
    for (const slug of ["asas", "عرض", "A-b", "a--b", "x".repeat(41)])
      expect(wrongOfferSlug(slug), slug).toBeString();
    expect(offerPageSlug("offers.big")).toBeUndefined();
    expect([isWrittenOffer("offer/asas"), isWrittenOffer("offer/x")]).toEqual([
      true,
      false,
    ]);
  });

  test("رسالة الواتساب فيها اسم العرض وكوده", () => {
    const link = decodeURIComponent(offerWhatsapp(one({}, "asas")));
    expect(link).toContain("باقة الأساس");
    expect(link).toContain("LP-01");
  });
});
