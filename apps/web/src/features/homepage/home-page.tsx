import { ArrowLeft, BarChart3, Check, Code2, Palette, PenTool, Signpost, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Motion } from "@/components/motion";
import {
  featuredTierClassName,
  L10LogoStrip,
  L11ScrollSnapCarousel,
  L18FeaturedPostGrid,
  L1ColorBlockSplitHero,
  L3BentoGrid,
  L4EqualCardGrid,
  L5NumberedTimeline,
  L6PricingCards,
  L8AccordionFaq,
  L9SplitForm,
} from "@/components/sections";
import { Accordion } from "@/components/ui/accordion";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { Icon } from "@/components/ui/icon";
import { MediaBlock } from "@/components/ui/media-block";
import { getCatalog } from "@/content/catalog";
import { getSessionOfferText } from "@/content/company";
import { faqItems } from "@/content/faq";
import {
  homeFaqArticles,
  homeForm,
  homeHero,
  homePackages,
  homeProblems,
  homeProcess,
  homeServices,
  homeWork,
} from "@/content/home-page";
import { articles } from "@/content/local-data";
import { getPlaceholder, placeholderCounts } from "@/content/placeholders";
import { projects } from "@/content/projects";
import { LeadForm } from "@/features/lead-form/lead-form";
import { LegacyFooter } from "@/features/legacy-site/legacy-footer";
import { LegacyHeader } from "@/features/legacy-site/legacy-header";
import styles from "./home-page.module.css";

/**
 * T14-5 القسم 8.1، الرئيسية: 8 أقسام بدل 11، كل واحد بشكله وحركته من
 * القسم 7. الكلام كله من content/home-page.ts، والبيانات من القسم 5.
 */

/* القسم 7: الأيقونات من lucide بس، سمك 1.7 ومقاس 20. */
const serviceIcons = [PenTool, Palette, BarChart3, Video, Signpost, Code2] as const;
const serviceIconSurfaces = ["#ddd3ef", "#ffd9d3", "#f5f2fa", "#ddd3ef", "#ffd9d3", "#f5f2fa"] as const;

function CardAction({ label }: { label: string }) {
  return (
    <span className={styles.cardAction}>
      {label}
      <Icon data-motion-arrow icon={ArrowLeft} size={16} />
    </span>
  );
}

export function HomePage() {
  const catalog = getCatalog();
  const homeProjects = projects.slice(0, 3);
  const homeArticles = articles.slice(0, 3);
  const sessionOfferText = getSessionOfferText();

  /* القسم 8.1 القسم 7: أول 5 أسئلة من 8.11. */
  const topFaq = faqItems.slice(0, 5);

  return (
    <>
      <LegacyHeader page="home" />
      <main id="main-content">
        {/* ——— 1 أول الشاشة، L1، M2 و M3 ——— */}
        <L1ColorBlockSplitHero
          actions={homeHero.actions.map((action) => (
            <Link
              className={getBrandActionButtonClassName({ onDark: true, variant: action.variant })}
              href={action.href}
              key={action.href}
              prefetch={false}
            >
              <BrandActionButtonContent>{action.label}</BrandActionButtonContent>
            </Link>
          ))}
          blockSurface={homeHero.blockSurface}
        blockTone="pink"
          eyebrow={homeHero.eyebrow}
          id="home"
          lead={homeHero.lead}
          title={homeHero.title}
        />

        {/* ——— 2 المشكلة، L3، M5 على "كل يوم" و M1 ——— */}
        <L3BentoGrid
          cells={homeProblems.cards.map((card, index) => ({
            id: card.sentence,
            title: card.sentence,
            body: card.line,
            /* القسم 8.1: "كل كارت يفتح الخدمة بتاعته". الكارت كله لينك، فمساحة
               اللمس هي الكارت نفسه مش سطر النص. */
            href: card.href,
            surface: index === 0 ? "#ddd3ef" : index % 2 === 0 ? "#f5f2fa" : "#ffd9d3",
          }))}
          highlight={homeProblems.highlight}
          id="problems"
          title={homeProblems.title}
        />


        {/* ——— 3 بنشتغل إزاي، L5، M4 ——— */}
        <L5NumberedTimeline id="process" steps={homeProcess.steps} title={homeProcess.title} tone="panel" />

        {/* ——— 4 الخدمات، L4، M1 ——— */}
        <L4EqualCardGrid
          actions={
            <Link className={getBrandActionButtonClassName({ variant: "secondary" })} href={homeServices.action.href} prefetch={false}>
              <BrandActionButtonContent>{homeServices.action.label}</BrandActionButtonContent>
            </Link>
          }
          id="services"
          lead={homeServices.lead}
          title={homeServices.title}
        >
          {homeServices.cards.map((card, index) => (
            <Motion code="M1" index={index} key={card.href}>
              <Link className={[styles.serviceCard, "sweed-motion-tint"].join(" ")} href={card.href} prefetch={false}>
                <span className={styles.serviceIcon} style={{ "--icon-surface": serviceIconSurfaces[index] } as React.CSSProperties}>
                  <Icon icon={serviceIcons[index] ?? PenTool} />
                </span>
                <h3>{card.name}</h3>
                <p>{card.line}</p>
                <CardAction label="التفاصيل" />
              </Link>
            </Motion>
          ))}
        </L4EqualCardGrid>

        {/* ——— 5 الباقات، L6، M1 ——— */}
        <L6PricingCards
          actions={
            <Link className={getBrandActionButtonClassName({ variant: "secondary" })} href={homePackages.action.href} prefetch={false}>
              <BrandActionButtonContent>{homePackages.action.label}</BrandActionButtonContent>
            </Link>
          }
          id="packages"
          lead={homePackages.lead}
          title={homePackages.title}
          tone="panel"
        >
          {catalog.brandPackages.map((pack, index) => (
            <Motion
              className={[styles.packageCard, pack.featured ? featuredTierClassName : ""].filter(Boolean).join(" ")}
              code="M1"
              data-featured={pack.featured ? "true" : "false"}
              index={index}
              key={pack.id}
            >
              <h3>{pack.name}</h3>
              <p className={styles.packagePromise}>{pack.promise}</p>
              <p className={styles.packageAudience}>{pack.audience}</p>
              {/* القسم 7: أول 6 بنود بس من الأقوى */}
              <ul className={styles.packageList}>
                {pack.highlights.slice(0, 6).map((item) => (
                  <li key={item}>
                    <span aria-hidden="true" className={styles.packageCheck}>
                      <Icon icon={Check} size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                className={getBrandActionButtonClassName({ onDark: pack.featured, variant: pack.featured ? "primary" : "secondary" })}
                href={`/offers#${pack.id}`}
                prefetch={false}
              >
                <BrandActionButtonContent>اطلب الباقة</BrandActionButtonContent>
              </Link>
            </Motion>
          ))}
        </L6PricingCards>

        {/* ——— 6 الشغل ورأي الناس، L4 ثم L10 ثم L11، M1 و M8 ——— */}
        <L4EqualCardGrid
          actions={
            <Link className={getBrandActionButtonClassName({ variant: "secondary" })} href={homeWork.action.href} prefetch={false}>
              <BrandActionButtonContent>{homeWork.action.label}</BrandActionButtonContent>
            </Link>
          }
          id="work"
          title={homeWork.title}
        >
          {homeProjects.map((project, index) => (
            /* جدول القسم 8.1 مادّي للقسم ده زرار واحد بس، شوف الشغل، على
               /portfolio. فالكارت نفسه بيعرض ومش بيفتح صفحة لوحده. */
            <Motion className={styles.projectCard} code="M1" index={index} key={project.slug}>
              <MediaBlock placeholder="project-media" ratio="project" />
              <h3>{project.title}</h3>
              <p className={styles.projectSector}>{project.sector}</p>
              {/* القسم 10 بند 5: المشكلة كلام مؤقت لحد ما محمد سويد يبعتها */}
              <p data-placeholder="project-problem">{getPlaceholder("project-problem")}</p>
            </Motion>
          ))}
        </L4EqualCardGrid>

        <L10LogoStrip
          items={Array.from({ length: placeholderCounts.clientLogos }, () => getPlaceholder("client-logo"))}
          label={homeWork.logosLabel}
          labelLevel="h3"
          tone="panel"
        />

        <L11ScrollSnapCarousel title="ناس اشتغلنا معاهم" tone="panel">
          {Array.from({ length: placeholderCounts.testimonials }, (_unused, index) => (
            <div className={styles.testimonialCard} key={`testimonial-${index}`}>
              {/* القسم 10 بند 3: الرأي كلام مؤقت لحد موافقة صاحبه */}
              <blockquote data-placeholder="testimonial-quote">{getPlaceholder("testimonial-quote")}</blockquote>
              <footer>
                <span data-placeholder="testimonial-name">{getPlaceholder("testimonial-name")}</span>
                {". "}
                <span data-placeholder="testimonial-activity">{getPlaceholder("testimonial-activity")}</span>
              </footer>
            </div>
          ))}
        </L11ScrollSnapCarousel>

        {/* ——— 7 الأسئلة والمقالات، L8 ثم L18، M6 و M1 ——— */}
        <L8AccordionFaq id="faq" title={homeFaqArticles.faqTitle}>
          <Accordion
            items={topFaq.map((item) => ({ id: item.question, title: item.question, body: <p>{item.answer}</p> }))}
            label={homeFaqArticles.faqTitle}
          />
        </L8AccordionFaq>

        <L18FeaturedPostGrid
          featured={
            homeArticles[0] ? (
              <Link className={styles.articleCard} href={`/articles/${homeArticles[0].slug}`} prefetch={false}>
                {homeArticles[0].seo?.image ? (
                  <Image alt="" height={450} sizes="(max-width: 48rem) 92vw, 46vw" src={homeArticles[0].seo.image} width={800} />
                ) : (
                  <MediaBlock placeholder="article" ratio="wide" />
                )}
                <span className={styles.articleCategory}>{homeArticles[0].category}</span>
                <h3>{homeArticles[0].title}</h3>
                <CardAction label="اقرا المقال" />
              </Link>
            ) : null
          }
          id="articles"
          rest={homeArticles.slice(1).map((article, index) => (
            <Motion code="M1" index={index} key={article.slug}>
              <Link className={styles.articleCard} href={`/articles/${article.slug}`} prefetch={false}>
                <span className={styles.articleCategory}>{article.category}</span>
                <h3>{article.title}</h3>
                <CardAction label="اقرا المقال" />
              </Link>
            </Motion>
          ))}
          title={homeFaqArticles.articlesTitle}
          tone="panel"
        />

        {/* ——— 8 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page="home" source="home-final" />}
          id="contact"
          lead={homeForm.lead}
          title={homeForm.title}
          tone="lilac"
        >
          {sessionOfferText ? <p>{sessionOfferText}</p> : null}
        </L9SplitForm>
      </main>
      <LegacyFooter />
    </>
  );
}
