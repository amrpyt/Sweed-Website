import Image from "next/image";
import Link from "next/link";
import { forwardRef } from "react";
import type { LegacyPageKey } from "./legacy-routes";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { isActivePage, type NavItem, primaryNavigationId } from "./legacy-header.config";

type MobileMenuButtonProps = {
  isOpen: boolean;
  onToggle: () => void;
};

/* T14-5 §7 الهيدر بند 7 و B6 و B9: شريط التليفون والمواعيد ولينكات السوشيال
   اللي كلها بلينك فاضي اتشالوا. التواصل مكانه الفوتر وصفحة التواصل. */

export const MobileMenuButton = forwardRef<HTMLButtonElement, MobileMenuButtonProps>(function MobileMenuButton(
  { isOpen, onToggle },
  ref,
) {
  return (
    <button
      ref={ref}
      aria-controls={primaryNavigationId}
      aria-expanded={isOpen}
      aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
      className={`hamburger ${isOpen ? "active" : ""}`}
      data-testid="sweed-mobile-menu-button"
      type="button"
      onClick={onToggle}
    >
      <span />
      <span />
      <span />
    </button>
  );
});

export function HeaderLogo() {
  return (
    <Link prefetch={false} className="logo-container sweed-common-logo" href="/" aria-label="سويد الرئيسية">
      <Image alt="SWEED" className="sweed-official-logo" height={80} src="/sweed-logo-official.svg" width={300} />
      <div className="logo-text">
        {/* T14-5 القسم 4: السطر اللي كان تحت اللوجو "التسويق والإعلان"
            اتشال. اللوجو بس هو اللي بيفضل إنجليزي. */}
        <div className="logo-main">SWEED</div>
      </div>
    </Link>
  );
}

export function PrimaryNavigation({
  isOpen,
  navItems,
  page,
  onNavigate,
}: {
  isOpen: boolean;
  navItems: NavItem[];
  page: LegacyPageKey;
  onNavigate: () => void;
}) {
  return (
    <ul className={`nav-menu ${isOpen ? "active" : ""}`} id={primaryNavigationId}>
      {navItems.map((item) => (
        <li key={item.href}>
          <Link prefetch={false} className={item.active && isActivePage(page, item.active) ? "active" : undefined} href={item.href} onClick={onNavigate}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function HeaderCta() {
  return (
    <div className="nav-buttons">
      <Link prefetch={false}
        className={getBrandActionButtonClassName({ size: "nav" })}
        href="/diagnosis"
        aria-label="احجز جلسة التشخيص"
      >
        <BrandActionButtonContent>احجز جلسة التشخيص</BrandActionButtonContent>
      </Link>
    </div>
  );
}

export function MobileMenuOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return <div className={`mobile-menu-overlay ${isOpen ? "active" : ""}`} role="presentation" onClick={onClose} />;
}
