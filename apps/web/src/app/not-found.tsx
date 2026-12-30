import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { notFoundPage } from "@/content/legal-pages";
import styles from "./state-pages.module.css";

/** T14-5 القسم 8.13: صفحة 404. */
export default function NotFound() {
  return (
    <>
      <SiteHeader page="home" />
      <main className={styles.statePage} id="main">
        <h1 className={styles.title}>{notFoundPage.title}</h1>
        <p className={styles.description}>{notFoundPage.lead}</p>
        <div className={styles.actions}>
          {notFoundPage.actions.map((action, index) => (
            <Link
              className={getBrandActionButtonClassName({ variant: index === 0 ? "primary" : "secondary" })}
              href={action.href}
              key={action.href}
            >
              <BrandActionButtonContent>{action.label}</BrandActionButtonContent>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
