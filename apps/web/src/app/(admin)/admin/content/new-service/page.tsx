import Link from "next/link";
import { NewPieceForm } from "@/features/admin/content/new-piece-form";
import { requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

export default async function NewServicePage() {
  const person = await requirePerson("editor");
  return (
    <AdminShell person={person} active="/admin/content" title="خدمة جديدة">
      <p>
        <Link href="/admin/content">كل الصفحات</Link>
      </p>
      <section className="ad-card">
        <p>اكتب الاسم واللينك، وبعدها هتكمل الوصف والخدمات اللي جواها والصور. الزوار مش هيشوفوا حاجة غير لما تنشر.</p>
        <NewPieceForm kind="service" />
      </section>
    </AdminShell>
  );
}
