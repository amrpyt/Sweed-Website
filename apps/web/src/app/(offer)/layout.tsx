import type { Metadata } from "next";
import { shell } from "@content/shell";
import { Consent } from "@/features/analytics/consent";
import { analyticsIds } from "@/features/analytics/settings";
import { loadContent } from "@/features/content/load";
import { PreviewBar } from "@/features/content/preview-bar";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/offer-page.css";

export const metadata: Metadata = siteMetadata;

/** صفحة الهبوط من غير قايمة ولا فوتر الموقع ولا مساعد، عشان الزائر قدامه طلب واحد بس. */
export default async function OfferLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await loadContent();
  const ids = analyticsIds();
  return (
    <html dir="rtl" lang="ar" suppressHydrationWarning>
      <head>
        <link
          as="font"
          crossOrigin="anonymous"
          href="/approved/fonts/sweed-helvetica-arabic.woff2"
          rel="preload"
          type="font/woff2"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        {ids ? <Consent ids={ids} text={shell.consent} /> : null}
        <PreviewBar />
      </body>
    </html>
  );
}
