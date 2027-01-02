import Link from "next/link";
import { offerPageSlug, writtenOffers } from "@content/new-offer-pages";
import { api } from "../../../../../../convex/_generated/api";
import { NewPieceForm } from "@/features/admin/content/new-piece-form";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

export default async function NewOfferPage() {
  const person = await requirePerson("editor");
  const list = await backend().fetchAuthQuery(api.content.list, {});
  const names = new Map(
    Object.entries(writtenOffers).map(([slug, { name }]) => [slug, name ?? slug]),
  );
  for (const { key, name, waiting, version } of list) {
    const slug = offerPageSlug(key);
    if (slug && name && (waiting || version)) names.set(slug, name);
  }
  return (
    <AdminShell person={person} active="/admin/content" title="صفحة هبوط جديدة">
      <p>
        <Link href="/admin/content">كل الصفحات</Link>
      </p>
      <section className="ad-card">
        <p>اكتب اسم العرض ولينكه، واختار تبدأ من أنهي عرض. الزوار مش هيشوفوا حاجة غير لما تنشر.</p>
        <NewPieceForm kind="offer" from={[...names].map(([slug, name]) => ({ slug, name }))} />
      </section>
    </AdminShell>
  );
}
