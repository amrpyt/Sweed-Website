import type { ReactNode } from "react";
import styles from "./section.module.css";

type SectionElement = "main" | "section" | "div";
type SectionWidth = "default" | "narrow" | "wide" | "full";
type SectionSpacing = "compact" | "default" | "feature" | "none";
type HeadingLevel = 1 | 2 | 3;

/** T14-5 §7 B1: the tone a section is painted in. Text colour comes from here,
 *  never from a colour written inside a component. */
export type SectionTone = "light" | "panel" | "lilac" | "peach" | "cream" | "dark" | "pink";

export function Section({
  children,
  className = "",
  as: Component = "section",
  width = "default",
  spacing = "default",
  tone,
}: {
  children: ReactNode;
  className?: string;
  as?: SectionElement;
  width?: SectionWidth;
  spacing?: SectionSpacing;
  tone?: SectionTone;
}) {
  return (
    <Component
      className={`${styles.section} ${className}`}
      data-spacing={spacing}
      data-sweed-tone={tone}
      data-width={width}
    >
      {children}
    </Component>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  headingLevel = 2,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  headingLevel?: HeadingLevel;
}) {
  const Heading = `h${headingLevel}` as "h1" | "h2" | "h3";

  return (
    <header className={styles.header} data-align={align}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <Heading className={styles.title}>{title}</Heading>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
