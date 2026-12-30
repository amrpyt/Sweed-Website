import { siteConfig } from "@/content/site";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { AnalyticsListeners, ConsentBar } from "@/features/analytics";
import { FloatingWhatsapp } from "@/features/whatsapp";
import { SkipLink } from "@/components/layout/skip-link";
import { professionalServiceSchema } from "@/lib/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      {
        url: "/sweed-logo-official.svg",
        type: "image/svg+xml",
      },
      {
        url: "/sweed-logo.png",
        type: "image/png",
      },
    ],
    shortcut: "/sweed-logo-official.svg",
    apple: "/sweed-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="rtl" lang="ar" suppressHydrationWarning>
      <head>
        {/* T14-5 B2: the site's one typeface, fetched from the site itself.
            B6: the Font Awesome stylesheet that used to load from cdnjs is
            gone; icons come from lucide-react. */}
        <link
          as="font"
          crossOrigin="anonymous"
          href="/fonts/helvetica-arabic.ttf"
          rel="preload"
          type="font/ttf"
        />
      </head>
      <body suppressHydrationWarning>
        <JsonLd data={professionalServiceSchema()} />
        <SkipLink />
        <AnalyticsListeners />
        <ConsentBar />
        <FloatingWhatsapp />
        {children}
      </body>
    </html>
  );
}
