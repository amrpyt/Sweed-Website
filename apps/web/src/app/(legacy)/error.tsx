"use client";

import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { getWhatsappUrl } from "@/content/company";
import { errorPage } from "@/content/legal-pages";
import styles from "./state-pages.module.css";

/** T14-5 القسم 8.13: صفحة الخطأ. زرارين: جرب تاني، كلمنا واتساب. */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.statePage} id="main">
      <h1 className={styles.title}>{errorPage.title}</h1>
      {error.digest ? <p className={styles.digest}>Ref: {error.digest}</p> : null}
      <div className={styles.actions}>
        <button
          className={getBrandActionButtonClassName({ variant: "primary" })}
          onClick={reset}
          type="button"
        >
          <BrandActionButtonContent>{errorPage.retry}</BrandActionButtonContent>
        </button>
        <a
          className={getBrandActionButtonClassName({ variant: "secondary" })}
          href={getWhatsappUrl()}
          rel="noreferrer"
          target="_blank"
        >
          <BrandActionButtonContent>{errorPage.whatsapp}</BrandActionButtonContent>
        </a>
      </div>
    </main>
  );
}
