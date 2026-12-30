"use client";

import { useState } from "react";
import { Motion, motionNames, type MotionCode } from "@/components/motion";
import {
  L1ColorBlockSplitHero,
  L2CompactPageHeader,
  L3BentoGrid,
  L4EqualCardGrid,
  L5NumberedTimeline,
  L6PricingCards,
  L7ComparisonTable,
  L8AccordionFaq,
  L9SplitForm,
  L10LogoStrip,
  L11ScrollSnapCarousel,
  L12FilterableGallery,
  L13SideDrawer,
  L14TeamCards,
  L15StatementBlock,
  L16ChecklistSplit,
  L17StickyBottomBar,
  L18FeaturedPostGrid,
  L19OneQuestionStepper,
  L20SplitSection,
  featuredTierClassName,
} from "@/components/sections";
import { Accordion } from "@/components/ui/accordion";
import {
  BrandActionButtonContent,
  BrandActionWhatsappIcon,
  getBrandActionButtonClassName,
} from "@/components/ui/brand-action-button";
import { MediaBlock } from "@/components/ui/media-block";
import { team } from "@/content/team";
import { LeadForm } from "@/features/lead-form/lead-form";
import styles from "./design-system-gallery.module.css";

/**
 * T14-5 القسم 3، المرحلة 2: "صفحة تجربة داخلية فيها كل المكونات بكل حالاتها".
 *
 * كل شكل من L1 لـ L20 وكل حركة من M1 لـ M15 معروضين هنا مرة واحدة بكودهم،
 * ومعاهم الزراير بكل حالاتها والكروت وخانات الفورم والألوان. الصفحة دي
 * noindex وما بتظهرش في القايمة ولا في sitemap.
 */

const motionCodes: readonly MotionCode[] = [
  "M1",
  "M2",
  "M3",
  "M4",
  "M5",
  "M6",
  "M7",
  "M8",
  "M9",
  "M10",
  "M11",
  "M12",
  "M13",
  "M14",
  "M15",
];

const palette: readonly { name: string; value: string; text: string }[] = [
  { name: "بينك الهوية #ed2062", value: "#ed2062", text: "#ffffff" },
  { name: "بينك الزرار #e2185b", value: "#e2185b", text: "#ffffff" },
  { name: "النص الوردي #c9164f", value: "#c9164f", text: "#ffffff" },
  { name: "بنفسجي #261b3e", value: "#261b3e", text: "#ffffff" },
  { name: "اللوحة #f5f2fa", value: "#f5f2fa", text: "#261b3e" },
  { name: "ليلك #ddd3ef", value: "#ddd3ef", text: "#261b3e" },
  { name: "خوخي #ffd9d3", value: "#ffd9d3", text: "#b0124a" },
  { name: "الحد #e6dff0", value: "#e6dff0", text: "#261b3e" },
  { name: "فضي غامق #6d6e70", value: "#6d6e70", text: "#ffffff" },
];

/** الكلام المسموح على الزراير، من القسم 7. */
const approvedLabels = [
  "احجز جلسة التشخيص",
  "ابعت الطلب",
  "اطلب الخدمة",
  "اطلب الباقة",
  "التفاصيل",
  "قارن الباقات",
  "شوف الشغل",
  "شوف المشروع",
  "اقرا المقال",
  "كلمنا واتساب",
];

const galleryItems = [
  { id: "g1", kind: "web", title: "موقع شركة" },
  { id: "g2", kind: "system", title: "نظام تشغيل" },
  { id: "g3", kind: "brand", title: "هوية بصرية" },
  { id: "g4", kind: "web", title: "متجر" },
  { id: "g5", kind: "system", title: "لوحة تحكم" },
  { id: "g6", kind: "brand", title: "لافتة واجهة" },
];

function Code({ code, name }: { code: string; name: string }) {
  return (
    <span className={styles.code}>
      {code} · {name}
    </span>
  );
}

export function DesignSystemGallery() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [stepperChoice, setStepperChoice] = useState<string>();

  return (
    <main className={styles.page} id="main-content">
      <div className={styles.shell}>
        <h1>معرض المكونات الداخلي</h1>
        <p className={styles.note}>
          الصفحة دي للمراجعة بس ومش للزائر، ومقفولة عن جوجل. فيها الأشكال العشرين من القسم 7
          والحركات الخمستاشر والزراير والكروت وخانات الفورم والألوان، كل واحد بكوده.
        </p>

        {/* ——— الألوان ——— */}
        <h2 className={styles.groupTitle}>الألوان</h2>
        <div className={styles.swatchRow}>
          {palette.map((color) => (
            <span className={styles.swatch} key={color.value} style={{ background: color.value, color: color.text }}>
              {color.name}
            </span>
          ))}
        </div>

        {/* ——— الزراير بكل حالاتها ——— */}
        <h2 className={styles.groupTitle}>الزرار، تلات أنواع وكل الحالات</h2>
        <div className={styles.row}>
          <button className={getBrandActionButtonClassName({})} type="button">
            <BrandActionButtonContent>احجز جلسة التشخيص</BrandActionButtonContent>
          </button>
          <button className={getBrandActionButtonClassName({ variant: "secondary" })} type="button">
            <BrandActionButtonContent>قارن الباقات</BrandActionButtonContent>
          </button>
          <button className={getBrandActionButtonClassName({ variant: "text" })} type="button">
            <BrandActionButtonContent>التفاصيل</BrandActionButtonContent>
          </button>
          <button className={getBrandActionButtonClassName({})} disabled type="button">
            <BrandActionButtonContent>مقفول</BrandActionButtonContent>
          </button>
          <button className={getBrandActionButtonClassName({})} type="button">
            <BrandActionButtonContent icon={<BrandActionWhatsappIcon />}>كلمنا واتساب</BrandActionButtonContent>
          </button>
        </div>

        <div className={styles.row}>
          <div className={styles.onDark}>
            <div className={styles.row} style={{ marginBlockEnd: 0 }}>
              <button className={getBrandActionButtonClassName({ onDark: true })} type="button">
                <BrandActionButtonContent>على خلفية غامقة</BrandActionButtonContent>
              </button>
              <button className={getBrandActionButtonClassName({ onDark: true, variant: "secondary" })} type="button">
                <BrandActionButtonContent>ثانوي على غامق</BrandActionButtonContent>
              </button>
            </div>
          </div>
          <div className={styles.onPink}>
            <div className={styles.row} style={{ marginBlockEnd: 0 }}>
              <button className={getBrandActionButtonClassName({ onDark: true })} type="button">
                <BrandActionButtonContent>على بينك</BrandActionButtonContent>
              </button>
            </div>
          </div>
        </div>

        <p className={styles.note}>
          الكلام المسموح على الزراير: {approvedLabels.join(" · ")}. أي كلام تاني بيرجع لواحد منهم.
        </p>

        {/* ——— الكروت ——— */}
        <h2 className={styles.groupTitle}>الكروت</h2>
        <div className={styles.row}>
          <div className={styles.card}>
            <h3>كارت عادي</h3>
            <p>خلفية #f5f2fa وحواف 20.</p>
          </div>
          <div className={[styles.card, styles.darkCard].join(" ")}>
            <h3>كارت الباقة المتكاملة</h3>
            <p>خلفية #261b3e، وده الاستثناء الوحيد.</p>
          </div>
          <div style={{ inlineSize: "18rem" }}>
            <MediaBlock placeholder="design-system" ratio="project" />
          </div>
        </div>

        {/* ——— الحركات ——— */}
        <h2 className={styles.groupTitle}>الحركة، M1 لـ M15</h2>
        <div className={styles.swatchRow}>
          {motionCodes.map((code, index) => (
            <Motion className={styles.swatch} code="M1" index={index} key={code} style={{ background: "var(--color-panel)" }}>
              <Code code={code} name={motionNames[code]} />
            </Motion>
          ))}
        </div>
      </div>

      {/* ——— الأشكال، كل واحد في مكانه الطبيعي ——— */}
      <div className={styles.shell}>
        <h2 className={styles.groupTitle}>الأشكال، L1 لـ L20</h2>
      </div>

      <div className={styles.shell}>
        <Code code="L1" name="Color Block Split Hero" />
      </div>
      <L1ColorBlockSplitHero
        actions={
          <button className={getBrandActionButtonClassName({})} type="button">
            <BrandActionButtonContent>احجز جلسة التشخيص</BrandActionButtonContent>
          </button>
        }
        eyebrow="علامة القسم"
        lead="السطر اللي تحت العنوان، بيشرح الفكرة في جملة واحدة."
        title="عنوان أول الصفحة"
      />

      <div className={styles.shell}>
        <Code code="L2" name="Compact Page Header" />
      </div>
      <L2CompactPageHeader eyebrow="علامة" lead="سطر واحد تحت العنوان." title="عنوان صفحة مختصر" />

      <div className={styles.shell}>
        <Code code="L3" name="Bento Grid" />
      </div>
      <L3BentoGrid
        highlight="بينتو"
        cells={[
          { id: "a", title: "الكارت الكبير", body: "بياخد عمودين وصفين، وهو الأول على الموبايل.", surface: "#ddd3ef" },
          { id: "b", title: "كارت صغير", body: "لون بلوك مختلف.", surface: "#ffd9d3" },
          { id: "c", title: "كارت صغير", body: "لون بلوك تالت.", surface: "#f5f2fa" },
          { id: "d", title: "كارت صغير", body: "وده الرابع.", surface: "#f5f2fa" },
        ]}
        title="شبكة بينتو"
        tone="light"
      />

      <div className={styles.shell}>
        <Code code="L4" name="Equal Card Grid" />
      </div>
      <L4EqualCardGrid title="كروت متساوية" tone="panel">
        {[1, 2, 3].map((item, index) => (
          <Motion className={styles.card} code="M1" index={index} key={item} style={{ background: "#ffffff" }}>
            <h3>كارت {item}</h3>
            <p>تلاتة في الصف، وعمود واحد على الموبايل.</p>
          </Motion>
        ))}
      </L4EqualCardGrid>

      <div className={styles.shell}>
        <Code code="L5" name="Numbered Timeline" />
      </div>
      <L5NumberedTimeline
        steps={[
          { id: "s1", title: "الخطوة الأولى", body: "سطر الخطوة." },
          { id: "s2", title: "الخطوة التانية", body: "سطر الخطوة." },
          { id: "s3", title: "الخطوة التالتة", body: "سطر الخطوة." },
        ]}
        title="خطوات بأرقام"
      />

      <div className={styles.shell}>
        <Code code="L6" name="Pricing Cards with Featured Tier" />
      </div>
      <L6PricingCards title="كروت الباقات" tone="panel">
        <div className={styles.card} style={{ background: "#ffffff" }}>
          <h3>الأساس</h3>
          <p>الوعد في سطر.</p>
        </div>
        <div className={[styles.card, styles.darkCard, featuredTierClassName].join(" ")}>
          <h3>المتكاملة</h3>
          <p>دي الغامقة، والأولى على الموبايل.</p>
        </div>
        <div className={styles.card} style={{ background: "#ffffff" }}>
          <h3>الشاملة</h3>
          <p>الوعد في سطر.</p>
        </div>
      </L6PricingCards>

      <div className={styles.shell}>
        <Code code="L7" name="Comparison Table with Sticky Header" />
      </div>
      <L7ComparisonTable
        caption="مقارنة الباقات التلاتة"
        table={{
          columns: ["الأساس", "المتكاملة", "الشاملة"],
          rows: [
            { label: "البند الأول", values: ["أيوه", "أيوه", "أيوه"] },
            { label: "البند التاني", values: ["—", "أيوه", "أيوه"] },
            { label: "البند التالت", values: ["—", "—", "أيوه"] },
          ],
        }}
        title="جدول المقارنة"
      />

      <div className={styles.shell}>
        <Code code="L8" name="Accordion FAQ" />
      </div>
      <L8AccordionFaq title="الأسئلة" tone="light">
        <Accordion
          items={[
            { id: "q1", title: "السؤال الأول؟", body: <p>الإجابة بتفتح بحركة M6، والسهم بيلف 180.</p> },
            { id: "q2", title: "السؤال التاني؟", body: <p>سؤال واحد بس بيفتح في المرة.</p> },
          ]}
          label="أسئلة المعرض"
        />
      </L8AccordionFaq>

      <div className={styles.shell}>
        <Code code="L9" name="Split Form" />
      </div>
      <L9SplitForm form={<LeadForm page="design-system" source="gallery" />} lead="الفورم في كارت أبيض على خلفية بلوك فاتح." title="فورم مقسوم" />

      <div className={styles.shell}>
        <Code code="L10" name="Logo Strip" />
      </div>
      <L10LogoStrip items={Array.from({ length: 8 }, () => "شعار العميل")} label="ناس اشتغلنا معاهم" />

      <div className={styles.shell}>
        <Code code="L11" name="Scroll Snap Carousel" />
      </div>
      <L11ScrollSnapCarousel title="آراء بتتسحب" tone="panel">
        {[1, 2, 3].map((item) => (
          <div className={styles.card} data-placeholder="testimonial" key={item} style={{ background: "#ffffff", minInlineSize: "18rem" }}>
            <h3>نص رأي العميل هنا</h3>
            <p>اسم العميل. النشاط</p>
          </div>
        ))}
      </L11ScrollSnapCarousel>

      <div className={styles.shell}>
        <Code code="L12" name="Filterable Gallery" />
      </div>
      <L12FilterableGallery
        filterGroups={[
          {
            id: "kind",
            label: "النوع",
            options: [
              { id: "all", label: "الكل" },
              { id: "web", label: "مواقع" },
              { id: "system", label: "أنظمة" },
              { id: "brand", label: "براند" },
            ],
          },
        ]}
        items={galleryItems}
        matches={(item, selected) => selected.kind === "all" || item.kind === selected.kind}
        renderItem={(item) => (
          <div className={styles.card}>
            <MediaBlock placeholder="project-media" ratio="project" />
            <h3>{item.title}</h3>
          </div>
        )}
        title="معرض بفلتر"
      />

      <div className={styles.shell}>
        <Code code="L13" name="Side Drawer" />
        <button className={getBrandActionButtonClassName({ variant: "secondary" })} onClick={() => setDrawerOpen(true)} type="button">
          <BrandActionButtonContent>افتح اللوحة</BrandActionButtonContent>
        </button>
        <L13SideDrawer onClose={() => setDrawerOpen(false)} open={drawerOpen} title="تفاصيل">
          <p>اللوحة بتفتح من الشمال بعرض 480، ومن تحت بعرض كامل على الموبايل. Escape بيقفلها.</p>
        </L13SideDrawer>
      </div>

      <div className={styles.shell}>
        <Code code="L14" name="Team Cards" />
      </div>
      <L14TeamCards members={team} title="الفريق" tone="light" />

      <div className={styles.shell}>
        <Code code="L15" name="Statement Block" />
      </div>
      <L15StatementBlock statement="في مستوى تاني" />

      <div className={styles.shell}>
        <Code code="L16" name="Checklist Split" />
      </div>
      <L16ChecklistSplit
        items={["البند الأول بعلامة صح", "البند التاني", "البند التالت", "البند الرابع"]}
        title="قايمة بعلامات صح"
        tone="panel"
      />

      <div className={styles.shell}>
        <Code code="L18" name="Featured Post Grid" />
      </div>
      <L18FeaturedPostGrid
        featured={
          <div className={styles.card}>
            <MediaBlock placeholder="article" ratio="wide" />
            <h3>المقال الكبير</h3>
          </div>
        }
        rest={[1, 2].map((item) => (
          <div className={styles.card} key={item}>
            <h3>مقال {item}</h3>
          </div>
        ))}
        title="شبكة المقالات"
      />

      <div className={styles.shell}>
        <Code code="L19" name="One Question Stepper" />
      </div>
      <L19OneQuestionStepper
        onSelect={setStepperChoice}
        options={[
          { id: "o1", label: "الاختيار الأول" },
          { id: "o2", label: "الاختيار التاني" },
          { id: "o3", label: "الاختيار التالت" },
        ]}
        question="سؤال واحد في الشاشة؟"
        selected={stepperChoice}
        step={1}
        total={4}
      />

      <div className={styles.shell}>
        <Code code="L20" name="Split Section" />
      </div>
      <L20SplitSection
        aside={<MediaBlock placeholder="split" ratio="project" />}
        lead="النص يمين والشكل شمال، وتحت بعض على الموبايل."
        title="قسم مقسوم"
        tone="panel"
      />

      {/* L17 موبايل بس، فبيظهر في آخر الصفحة */}
      <div className={styles.shell}>
        <Code code="L17" name="Sticky Bottom Bar — موبايل بس" />
      </div>
      <L17StickyBottomBar>
        <button className={getBrandActionButtonClassName({})} type="button">
          <BrandActionButtonContent>احجز جلسة التشخيص</BrandActionButtonContent>
        </button>
      </L17StickyBottomBar>
    </main>
  );
}
