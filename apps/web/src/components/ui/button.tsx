import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import {
  BrandActionButtonContent,
  getBrandActionButtonClassName,
  type BrandActionButtonSize,
  type BrandActionButtonVariant,
} from "./brand-action-button";

/* T14-5 §7: تلات أنواع بس، زي المكون الأساسي بالظبط. */
type ButtonVariant = BrandActionButtonVariant;

type BaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: BrandActionButtonSize;
  /** على خلفية غامقة أو بينك. */
  onDark?: boolean;
  className?: string;
  icon?: ReactNode;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function Button({ children, icon, onDark, variant = "primary", size = "default", className = "", ...props }: ButtonProps) {
  return (
    <button className={getBrandActionButtonClassName({ className, onDark, size, variant })} {...props}>
      <BrandActionButtonContent icon={icon}>{children}</BrandActionButtonContent>
    </button>
  );
}

export function ButtonLink({
  children,
  variant = "primary",
  size = "default",
  onDark,
  className = "",
  icon,
  href,
  ...props
}: LinkButtonProps) {
  return (
    <Link className={getBrandActionButtonClassName({ className, onDark, size, variant })} href={href} {...props}>
      <BrandActionButtonContent icon={icon}>{children}</BrandActionButtonContent>
    </Link>
  );
}
