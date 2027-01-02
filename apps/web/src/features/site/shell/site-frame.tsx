import type { ReactNode } from "react";
import { company } from "@content/company";
import { shell } from "@content/shell";
import { Consent } from "@/features/analytics/consent";
import { analyticsIds } from "@/features/analytics/settings";
import { ChatDock } from "@/features/ask-sweed/dock";
import { isAskSweedVisible } from "@/lib/site-launch";
import { UpIcon } from "../art";
import { FitScript } from "../fit";
import { SiteFooter } from "./site-footer";
import { SiteHeader, type NavPage } from "./site-header";
import "@/styles/touch.css";
import "@/styles/cues.css";
import "@/styles/photos.css";
import "@/styles/review.css";
import "@/styles/small.css";

export type SiteFrameProps = {
  /** اسم الصفحة في CSS المعتمد. أولوية القواعد مربوطة بالصفات دي فما تتشالش. */
  page: string;
  first?: "1" | "2";
  active?: NavPage;
  /** اسم الصفحة اللي بيتكتب في رسالة الواتساب. */
  name?: string;
  children: ReactNode;
  end?: ReactNode;
};

/** القالب الواحد لكل صفحات الموقع: الهيدر والفوتر وزراير المحادثة والرجوع لفوق. */
export function SiteFrame({
  page,
  first = "2",
  active,
  name,
  children,
  end,
}: SiteFrameProps) {
  const ids = analyticsIds();
  const isHome = page === "home";

  return (
    <html
      dir="rtl"
      lang="ar"
      data-page={page}
      data-first={first}
      data-v="2"
      suppressHydrationWarning
    >
      <head>
        <link
          as="font"
          crossOrigin="anonymous"
          href="/approved/fonts/sweed-helvetica-arabic.woff2"
          rel="preload"
          type="font/woff2"
        />
      </head>
      <body
        className={isHome ? "sweed-header-home" : undefined}
        suppressHydrationWarning
      >
        <FitScript />
        {isHome ? (
          <>
            <a className="home-public-page__skipLink" href="#home">
              {shell.skip}
            </a>
            <div
              aria-label={shell.readingProgress}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={0}
              className="progress-indicator__progressIndicator"
              role="progressbar"
            >
              <div className="progress-indicator__progressBar" />
            </div>
          </>
        ) : (
          <a className="sweed-skip-link" href="#main-content">
            {shell.skip}
          </a>
        )}
        <SiteHeader active={active} />
        {children}
        <SiteFooter measured={ids !== null} />
        <ChatDock text={shell.dock} ask={isAskSweedVisible()} pageName={name} catalog={company.profileUrl} />
        {ids ? <Consent ids={ids} text={shell.consent} /> : null}
        <button
          className="back-to-top__backToTop"
          aria-label={shell.toTop}
          type="button"
          hidden
        >
          <UpIcon width="20" height="20" />
        </button>
        {end}
      </body>
    </html>
  );
}
