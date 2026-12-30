"use client";

import type { CSSProperties, ReactNode } from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Motion, motionClassName } from "@/components/motion";
import { ArrowLeft, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import styles from "./layouts.module.css";

/**
 * T14-5 القسم 7، جدول الأشكال: L1 لـ L20، كل واحد مكون واحد.
 *
 * الاسم الإنجليزي في الجدول هو الاسم المعروف للشكل، منفذ بالظبط ومش بيظهر
 * للزائر. الألوان كلها بتيجي من SectionTone بتاع القسم، فمفيش شكل بيلون
 * نفسه، وده اللي بيخلي قاعدة "لون الخلفية يتبدل" تشتغل من غير تعارض.
 */

export type SectionTone = "light" | "panel" | "lilac" | "peach" | "cream" | "dark" | "pink";

type ShellProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: SectionTone;
  style?: CSSProperties;
};

/** الغلاف المشترك: بيحدد نغمة الألوان والعرض. */
function Shell({ children, className, id, tone = "light", style }: ShellProps) {
  return (
    <section
      className={[styles.section, className].filter(Boolean).join(" ")}
      data-sweed-tone={tone}
      id={id}
      style={style}
    >
      <div className={styles.shell}>{children}</div>
    </section>
  );
}

type HeadProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  /** M5: الكلمة اللي الخلفية الفاتحة بتعدي وراها. */
  highlight?: string;
  /**
   * القسم اللي البرومت مادّيلوش عنوان ظاهر: العنوان بيفضل موجود للقارئ
   * الصوتي وللبنية، بس مش بيتشاف. أحسن من قسم من غير عنوان خالص.
   */
  hideTitle?: boolean;
  /** صفحة زي التواصل شكلها كله L9، فعنوان القسم هو H1 بتاعها. */
  headingLevel?: "h1" | "h2";
};

function Head({ eyebrow, title, lead, highlight, hideTitle, headingLevel = "h2" }: HeadProps) {
  const Heading = headingLevel;
  const marked = highlight && title.includes(highlight);

  return (
    <>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      {marked ? (
        <Motion as={headingLevel} className={styles.title} code="M5">
          {title.split(highlight).flatMap((part, index, parts) => [
            part,
            index < parts.length - 1 ? <mark key={`mark-${index}`}>{highlight}</mark> : null,
          ])}
        </Motion>
      ) : (
        <Heading className={hideTitle ? "sweed-visually-hidden" : styles.title}>{title}</Heading>
      )}
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </>
  );
}

/** الأشكال الهندسية بتاعة L1، نفس لغة media-block. */
function HeroShapes() {
  return (
    <svg aria-hidden="true" preserveAspectRatio="xMidYMid meet" viewBox="0 0 360 320">
      <path d="M0 0h110a110 110 0 0 1-110 110z" fill="#f15e58" />
      <path d="M110 0h110v110a110 110 0 0 1-110-110z" fill="#ff8fb0" />
      <circle cx="60" cy="230" fill="#ffffff" opacity=".95" r="60" />
      <circle cx="60" cy="230" fill="#ed2062" r="26" />
      <path d="M140 320a110 110 0 0 1 110-110v110z" fill="#5b45a0" />
      <path d="M250 0a110 110 0 0 0 110 110V0z" fill="#ffffff" opacity=".4" />
      <path d="M250 110h110a110 110 0 0 1-110 110z" fill="#ffc7bd" />
    </svg>
  );
}

/* ———————————— L1: Color Block Split Hero ———————————— */

export function L1ColorBlockSplitHero({
  eyebrow,
  title,
  lead,
  actions,
  tone = "light",
  blockSurface,
  blockTone,
  id,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  actions?: ReactNode;
  tone?: SectionTone;
  /** لون البلوك نفسه، من البلوكات المسموحة في القسم 7. */
  blockSurface?: string;
  /**
   * نغمة ألوان البلوك. البلوك جواه نص وزراير، فلازم ياخد نغمته هو مش نغمة
   * القسم: على بينك أو غامق النص أبيض، زي ما القسم 7 بيقول.
   */
  blockTone?: SectionTone;
  id?: string;
}) {
  return (
    <Shell className={styles.l1} id={id} tone={tone}>
      <div
        className={styles.l1Block}
        data-sweed-tone={blockTone}
        /* لون البلوك بيتحط على --tone-surface كمان: قاعدة
           [data-sweed-tone] وزنها زي وزن .l1Block وبتيجي بعدها، فلو
           اتحط على --l1-surface بس النغمة بتغلبه. البينك مثلا بيرجع
           ed2062 وده تباينه مع الأبيض 4.21، والمفروض e2185b بـ 4.65. */
        style={
          blockSurface
            ? ({ "--l1-surface": blockSurface, "--tone-surface": blockSurface } as CSSProperties)
            : undefined
        }
      >
        {/* القاعدة 2: عنوان أول الصفحة والسطر والزرار ظاهرين من أول لحظة. */}
        <div className={styles.l1Copy}>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h1 className={styles.title}>{title}</h1>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        {/* M2: الأشكال بتتجمع في مكانها مع فتح الصفحة، بعد ما الكلام يظهر. */}
        <Motion className={styles.l1Shapes} code="M2" immediate>
          <HeroShapes />
        </Motion>
      </div>
    </Shell>
  );
}

/* ———————————— L2: Compact Page Header ———————————— */

export function L2CompactPageHeader({
  eyebrow,
  title,
  lead,
  actions,
  id,
  tone = "light",
}: HeadProps & { actions?: ReactNode; id?: string; tone?: SectionTone }) {
  return (
    <Shell className={styles.l2} id={id} tone={tone}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h1 className={styles.title}>{title}</h1>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </Shell>
  );
}

/* ———————————— L3: Bento Grid ———————————— */

export type BentoCell = {
  id: string;
  title: string;
  body: string;
  /** لو فيه رابط، الكارت كله بيبقى لينك ومساحة اللمس هي الكارت. */
  href?: string;
  /** لون الكارت، من بلوكات القسم 7. */
  surface?: string;
  text?: string;
  muted?: string;
};

export function L3BentoGrid({
  cells,
  id,
  tone = "light",
  ...head
}: HeadProps & { cells: readonly BentoCell[]; id?: string; tone?: SectionTone }) {
  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      {/* M1: الكروت بتطلع لفوق حاجة بسيطة وتظهر واحد ورا التاني. */}
      <div className={styles.l3Grid}>
        {cells.map((cell, index) => (
          <Motion
            as={cell.href ? Link : "div"}
            className={[styles.l3Cell, cell.href ? motionClassName.M10 : ""].filter(Boolean).join(" ")}
            code="M1"
            href={cell.href}
            index={index}
            key={cell.id}
            prefetch={cell.href ? false : undefined}
            style={
              {
                "--cell-surface": cell.surface,
                "--cell-text": cell.text,
                "--cell-muted": cell.muted,
              } as CSSProperties
            }
          >
            <h3>{cell.title}</h3>
            <p>
              {cell.body}
              {cell.href ? <Icon data-motion-arrow icon={ArrowLeft} size={16} /> : null}
            </p>
          </Motion>
        ))}
      </div>
    </Shell>
  );
}

/* ———————————— L4: Equal Card Grid ———————————— */

export function L4EqualCardGrid({
  children,
  id,
  tone = "light",
  actions,
  ...head
}: HeadProps & { children: ReactNode; id?: string; tone?: SectionTone; actions?: ReactNode }) {
  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      <div className={styles.l4Grid}>{children}</div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </Shell>
  );
}

/* ———————————— L5: Numbered Timeline ———————————— */

export type TimelineStep = { id: string; title: string; body?: string };

export function L5NumberedTimeline({
  steps,
  id,
  tone = "light",
  ...head
}: HeadProps & { steps: readonly TimelineStep[]; id?: string; tone?: SectionTone }) {
  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      {/* M4: الخط بيترسم من اليمين للشمال، والرقم يتلون لما الخط يوصله. */}
      <Motion className={styles.l5} code="M4">
        <svg aria-hidden="true" className={styles.l5Line} preserveAspectRatio="none" viewBox="0 0 1000 2">
          <path d="M1000 1H0" data-motion-line stroke="currentColor" strokeOpacity=".28" style={{ "--line-length": 1000 } as CSSProperties} />
        </svg>
        <ol className={styles.l5Steps}>
          {steps.map((step, index) => (
            <li className={styles.l5Step} key={step.id}>
              <span aria-hidden="true" className={styles.l5Index}>
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              {step.body ? <p>{step.body}</p> : null}
            </li>
          ))}
        </ol>
      </Motion>
    </Shell>
  );
}

/* ———————————— L6: Pricing Cards with Featured Tier ———————————— */

export function L6PricingCards({
  children,
  id,
  tone = "light",
  actions,
  ...head
}: HeadProps & { children: ReactNode; id?: string; tone?: SectionTone; actions?: ReactNode }) {
  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      <div className={styles.l6Grid}>{children}</div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </Shell>
  );
}

/** الكارت الغامق في النص بياخد الكلاس ده عشان يبقى الأول على الموبايل. */
export const featuredTierClassName = styles.l6Featured;

/* ———————————— L7: Comparison Table with Sticky Header ———————————— */

export type ComparisonTable = {
  columns: readonly string[];
  rows: readonly { label: string; values: readonly string[] }[];
};

export function L7ComparisonTable({
  table,
  caption,
  id,
  tone = "light",
  ...head
}: HeadProps & { table: ComparisonTable; caption?: string; id?: string; tone?: SectionTone }) {
  const [activeColumn, setActiveColumn] = useState(0);

  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />

      <div className={[styles.l7, styles.l7Scroll].join(" ")}>
        <table className={styles.l7Table}>
          {caption ? <caption className="sweed-visually-hidden">{caption}</caption> : null}
          <thead>
            <tr>
              <th scope="col">البند</th>
              {table.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, index) => (
                  <td key={`${row.label}-${table.columns[index] ?? index}`}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* القسم 7: على الموبايل تبويب باقة باقة. M14 بيزحلق الخلفية الغامقة. */}
      <div className={[styles.l7, styles.l7Tabs].join(" ")}>
        <div className={styles.l12Filters} role="tablist">
          {table.columns.map((column, index) => (
            <button
              aria-pressed={index === activeColumn}
              className={styles.l12Filter}
              key={column}
              onClick={() => setActiveColumn(index)}
              type="button"
            >
              {column}
            </button>
          ))}
        </div>
        <table className={styles.l7Table}>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.values[activeColumn] ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}

/* ———————————— L8: Accordion FAQ ———————————— */

export function L8AccordionFaq({
  children,
  id,
  tone = "light",
  ...head
}: HeadProps & { children: ReactNode; id?: string; tone?: SectionTone }) {
  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      <div className={styles.l8}>{children}</div>
    </Shell>
  );
}

/* ———————————— L9: Split Form ———————————— */

export function L9SplitForm({
  form,
  children,
  id,
  tone = "lilac",
  ...head
}: HeadProps & { form: ReactNode; children?: ReactNode; id?: string; tone?: SectionTone }) {
  return (
    <Shell id={id} tone={tone}>
      <div className={styles.l9Grid}>
        <div>
          <Head {...head} />
          {children}
        </div>
        {/* القاعدة 2: الفورم من غير حركة ظهور. */}
        <div className={styles.l9Card}>{form}</div>
      </div>
    </Shell>
  );
}

/* ———————————— L10: Logo Strip ———————————— */

export function L10LogoStrip({
  items,
  label,
  labelLevel = "h2",
  id,
  tone = "light",
}: {
  items: readonly string[];
  label: string;
  /** القسم بتاعه عنوانه H2، إلا لما يبقى جوه قسم ليه عنوان أصلا. */
  labelLevel?: "h2" | "h3";
  id?: string;
  tone?: SectionTone;
}) {
  const Label = labelLevel;
  /* M8: الشعارات بتمشي بهدوء وتقف لما الماوس يعدي. الشريط متكرر مرتين
     عشان اللفة تبقى من غير فراغ. */
  const loop = [...items, ...items];

  return (
    <Shell id={id} tone={tone}>
      <Label className={styles.l10Label}>{label}</Label>
      <Motion className={styles.l10} code="M8">
        <div className={styles.l10Track} data-motion-track>
          {loop.map((item, index) => (
            <span aria-hidden={index >= items.length} className={styles.l10Item} data-placeholder="client-logo" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </Motion>
    </Shell>
  );
}

/* ———————————— L11: Scroll Snap Carousel ———————————— */

export function L11ScrollSnapCarousel({
  children,
  id,
  tone = "light",
  ...head
}: HeadProps & { children: ReactNode; id?: string; tone?: SectionTone }) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollBy = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  }, []);

  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      <div className={styles.l11}>
        <div className={styles.l11Track} ref={trackRef}>
          {children}
        </div>
        <div className={styles.l11Controls}>
          <button aria-label="السابق" className={styles.l11Button} onClick={() => scrollBy(1)} type="button">
            <Icon icon={ChevronRight} />
          </button>
          <button aria-label="التالي" className={styles.l11Button} onClick={() => scrollBy(-1)} type="button">
            <Icon icon={ChevronLeft} />
          </button>
        </div>
      </div>
    </Shell>
  );
}

/* ———————————— L12: Filterable Gallery ———————————— */

export type GalleryFilterGroup = {
  id: string;
  /** عنوان الصف، للقارئ الصوتي. */
  label: string;
  options: readonly { id: string; label: string }[];
};

export function L12FilterableGallery<T extends { id: string }>({
  filterGroups,
  items,
  matches,
  renderItem,
  empty,
  id,
  tone = "light",
  ...head
}: HeadProps & {
  /** صف فلاتر أو أكتر. القسم 8.5 عايز صفين: المجال والخدمة. */
  filterGroups: readonly GalleryFilterGroup[];
  items: readonly T[];
  matches: (item: T, selected: Readonly<Record<string, string>>) => boolean;
  renderItem: (item: T, index: number) => ReactNode;
  /** الكلام اللي يظهر لما مفيش نتيجة. */
  empty?: ReactNode;
  id?: string;
  tone?: SectionTone;
}) {
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(filterGroups.map((group) => [group.id, group.options[0]?.id ?? ""])),
  );

  const visible = items.filter((item) => matches(item, selected));
  const activeKey = filterGroups.map((group) => selected[group.id]).join("|");

  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      {filterGroups.map((group) => (
        <div aria-label={group.label} className={styles.l12Filters} key={group.id} role="group">
          <span aria-hidden="true" className={styles.l12FilterLabel}>
            {group.label}
          </span>
          {group.options.map((option) => (
            <button
              aria-pressed={option.id === selected[group.id]}
              className={styles.l12Filter}
              key={option.id}
              onClick={() => setSelected((current) => ({ ...current, [group.id]: option.id }))}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      ))}
      {visible.length === 0 && empty ? (
        <p className={styles.l12Empty}>{empty}</p>
      ) : (
        /* M7: الكروت بتتحرك لمكانها الجديد من غير نطة. */
        <Motion className={styles.l12Grid} code="M7" key={activeKey}>
          {visible.map((item, index) => (
            <div data-motion-item key={item.id}>
              {renderItem(item, index)}
            </div>
          ))}
        </Motion>
      )}
    </Shell>
  );
}

/* ———————————— L13: Side Drawer ———————————— */

export function L13SideDrawer({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const headingId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  /* M9: اللوحة بتدخل من جنبها، والخلفية بتغمق. */
  return (
    <>
      <button aria-label="إغلاق" className={styles.l13Scrim} onClick={onClose} type="button" />
      <div
        aria-labelledby={headingId}
        aria-modal="true"
        className={styles.l13Panel}
        data-open="true"
        ref={panelRef}
        role="dialog"
        tabIndex={-1}
      >
        <h2 id={headingId}>{title}</h2>
        {children}
      </div>
    </>
  );
}

/* ———————————— L14: Team Cards ———————————— */

export type TeamCard = { name: string; role: string; line: string; initials: string };

export function L14TeamCards({
  members,
  id,
  tone = "light",
  ...head
}: HeadProps & { members: readonly TeamCard[]; id?: string; tone?: SectionTone }) {
  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      <div className={styles.l14Grid}>
        {members.map((member, index) => (
          <Motion className={styles.l14Card} code="M1" index={index} key={member.name}>
            {/* القسم 10 بند 9: دايرة لون فيها حرفين، مش صورة شخص. */}
            <span aria-hidden="true" className={styles.l14Initials} data-placeholder="team-photo">
              {member.initials}
            </span>
            <h3>{member.name}</h3>
            <p className={styles.l14Role}>{member.role}</p>
            <p className={styles.l14Line}>{member.line}</p>
          </Motion>
        ))}
      </div>
    </Shell>
  );
}

/* ———————————— L15: Statement Block ———————————— */

export function L15StatementBlock({
  statement,
  id,
  tone = "light",
  surface,
  text,
}: {
  statement: string;
  id?: string;
  tone?: SectionTone;
  surface?: string;
  text?: string;
}) {
  return (
    <Shell id={id} tone={tone}>
      <div
        className={styles.l15Block}
        style={{ "--l15-surface": surface, "--tone-surface": surface, "--l15-text": text } as CSSProperties}
      >
        <p>{statement}</p>
      </div>
    </Shell>
  );
}

/* ———————————— L16: Checklist Split ———————————— */

export function L16ChecklistSplit({
  items,
  children,
  id,
  tone = "light",
  actions,
  ...head
}: HeadProps & {
  items: readonly string[];
  /** كلام زيادة تحت النقط، زي صف الأرقام في القسم 8.4. */
  children?: ReactNode;
  id?: string;
  tone?: SectionTone;
  actions?: ReactNode;
}) {
  return (
    <Shell id={id} tone={tone}>
      <div className={styles.l16Grid}>
        <div>
          <Head {...head} />
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        <ul className={styles.l16List}>
          {items.map((item) => (
            <li key={item}>
              <span aria-hidden="true" className={styles.l16Mark}>
                <Icon icon={Check} size={14} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      {children}
    </Shell>
  );
}

/* ———————————— L17: Sticky Bottom Bar ———————————— */

export function L17StickyBottomBar({ children }: { children: ReactNode }) {
  /* M15: الشريط بيطلع من تحت بعد أول شاشة، ويختفي لما الفورم يبان. */
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Motion className={styles.l17} code="M15" data-motion-visible={shown ? "true" : "false"} immediate={shown}>
      {children}
    </Motion>
  );
}

/* ———————————— L18: Featured Post Grid ———————————— */

export function L18FeaturedPostGrid({
  featured,
  rest,
  id,
  tone = "light",
  actions,
  ...head
}: HeadProps & { featured: ReactNode; rest: ReactNode; id?: string; tone?: SectionTone; actions?: ReactNode }) {
  return (
    <Shell id={id} tone={tone}>
      <Head {...head} />
      <div className={styles.l18Grid}>
        <div>{featured}</div>
        <div className={styles.l18Rest}>{rest}</div>
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </Shell>
  );
}

/* ———————————— L19: One Question Stepper ———————————— */

export function L19OneQuestionStepper({
  step,
  total,
  question,
  options,
  selected,
  onSelect,
  children,
  id,
  tone = "light",
}: {
  step: number;
  total: number;
  question: string;
  options: readonly { id: string; label: string }[];
  selected?: string;
  onSelect: (optionId: string) => void;
  children?: ReactNode;
  id?: string;
  tone?: SectionTone;
}) {
  return (
    <Shell id={id} tone={tone}>
      <div className={styles.l19}>
        <div
          aria-label={`السؤال ${step} من ${total}`}
          aria-valuemax={total}
          aria-valuemin={1}
          aria-valuenow={step}
          className={styles.l19Progress}
          role="progressbar"
        >
          <div className={styles.l19Bar} style={{ inlineSize: `${(step / total) * 100}%` }} />
        </div>
        <h2 className={styles.title} style={{ marginBlockStart: "var(--cds-spacing-06)" }}>
          {question}
        </h2>
        <div className={styles.l19Options}>
          {options.map((option) => (
            <button
              aria-pressed={option.id === selected}
              className={styles.l19Option}
              key={option.id}
              onClick={() => onSelect(option.id)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
        {children}
      </div>
    </Shell>
  );
}

/* ———————————— L20: Split Section ———————————— */

export function L20SplitSection({
  aside,
  children,
  id,
  tone = "light",
  actions,
  ...head
}: HeadProps & { aside: ReactNode; children?: ReactNode; id?: string; tone?: SectionTone; actions?: ReactNode }) {
  return (
    <Shell id={id} tone={tone}>
      <div className={styles.l20Grid}>
        <div>
          <Head {...head} />
          {children}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        <div>{aside}</div>
      </div>
    </Shell>
  );
}

export { Shell as SectionShell };
