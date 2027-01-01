import type { Metadata } from "next";
import { connection } from "next/server";
import "@/features/admin/admin.css";

export const metadata: Metadata = { title: "لوحة سويد", robots: { index: false, follow: false }, icons: { icon: "/sweed-logo-official.svg" } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  /* كل صفحة هنا بتتبني وقت الطلب، عشان رقم السكريبت بتاع الطلب نفسه يتكتب فيها. */
  await connection();
  return (
    <html dir="rtl" lang="ar">
      <body>{children}</body>
    </html>
  );
}
