import Link from "next/link";
import { NewPieceForm } from "@/features/admin/content/new-piece-form";
import { requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

export default async function NewArticlePage() {
  const person = await requirePerson("editor");
  return (
    <AdminShell person={person} active="/admin/content" title="مقال جديد">
      <p>
        <Link href="/admin/content">كل الصفحات</Link>
      </p>
      <section className="ad-card">
        <p>اكتب العنوان واللينك، وبعدها هتكمل الموضوع والصورة والنص. الزوار مش هيشوفوا حاجة غير لما تنشر.</p>
        <NewPieceForm kind="article" />
      </section>
    </AdminShell>
  );
}
