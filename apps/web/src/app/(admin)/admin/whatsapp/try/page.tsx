import { company } from "@content/company";
import { siteConfig } from "@/content/site";
import { requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { Simulator } from "@/features/admin/whatsapp/simulator";

export default async function TryPage() {
  const person = await requirePerson("requests");
  return (
    <AdminShell person={person} active="/admin/whatsapp" title="جرب المساعد">
      <p>نفس المحرك اللي هيرد على العملاء، بس هنا مفيش رسالة بتطلع ولا حاجة بتتسجل.</p>
      <Simulator site={siteConfig.url} address={company.address} />
    </AdminShell>
  );
}
