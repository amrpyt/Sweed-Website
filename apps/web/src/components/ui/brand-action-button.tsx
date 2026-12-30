import type { ReactNode } from "react";
import styles from "./brand-action-button.module.css";

/**
 * T14-5 §7 و B4: مكون الزرار الوحيد في الموقع.
 * النسخة القديمة كانت بنفسجي بمربع أيقونة وحركة ملء بينك وأقل عرض 220 بكسل،
 * وفوقيها تلوين في ملفات الصفحات و93 !important. اتعملها إعادة كتابة كاملة.
 */
export type BrandActionButtonVariant = "primary" | "secondary" | "text";
export type BrandActionButtonSize = "default" | "nav";

const variantClassName: Record<BrandActionButtonVariant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  text: styles.text,
};

const sizeClassName: Record<BrandActionButtonSize, string> = {
  default: "",
  nav: styles.nav,
};

export function getBrandActionButtonClassName({
  className = "",
  onDark = false,
  size = "default",
  variant = "primary",
}: {
  className?: string;
  /** على خلفية غامقة أو بينك: الأساسي أبيض بنص غامق، والثانوي شفاف بحد أبيض. */
  onDark?: boolean;
  size?: BrandActionButtonSize;
  variant?: BrandActionButtonVariant;
}) {
  return [
    styles.actionButton,
    variantClassName[variant],
    sizeClassName[size],
    onDark ? styles.onDark : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

/** أيقونة واتساب، الوحيدة المسموحة على زرار (§7، جدول الزراير). */
export function BrandActionWhatsappIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="20"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
    </svg>
  );
}

export function BrandActionButtonContent({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <>
      {icon ? <span className={styles.icon}>{icon}</span> : null}
      <span className={styles.label} data-sweed-action-label="true">
        {children}
      </span>
    </>
  );
}
