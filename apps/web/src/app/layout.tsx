import type { Metadata } from "next";
import { PageScrollEffects } from "@/components/motion/page-scroll-effects";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sweed.com"),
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
        {children}
        <PageScrollEffects />
      </body>
    </html>
  );
}
