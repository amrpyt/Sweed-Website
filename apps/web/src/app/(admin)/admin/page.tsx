import { api } from "../../../../convex/_generated/api";
import { redirect } from "next/navigation";
import { ActionForm } from "@/features/admin/action-form";
import { retryDelivery } from "@/features/admin/actions";
import { alerts, channels, when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

const states = { on: "موصولة", test: "تجربة", off: "مش موصولة" } as const;
const names = {
  email: "إيميل الطلبات",
  crm: "السي ار ام",
  whatsapp: "رد واتساب الآلي",
  sheet: "نسخة الشيت",
} as const;
/* معنى كل حالة بالكلام الصريح. */
const notes: Record<keyof typeof names, Partial<Record<keyof typeof states, string>>> = {
  email: { test: "الإيميل ما بيطلعش. الطلب محفوظ هنا" },
  crm: { off: "الطلبات محفوظة هنا، وهتتبعت كلها أول ما يتوصل" },
  whatsapp: { test: "المحاكي بس. مفيش رسالة بتطلع لعميل" },
  sheet: { off: "الطلبات محفوظة هنا بس" },
};

export default async function AdminHome() {
  const person = await requirePerson();
  if (person.role === "requests") redirect("/admin/requests");
  if (person.role === "editor") redirect("/admin/content");

  const [services, failed, recent] = await Promise.all([

    backend().fetchAuthQuery(api.status.services, {}),
    backend().fetchAuthQuery(api.outbox.failed, {}),
    backend().fetchAuthQuery(api.alertsList.recent, {}),
  ]);
  return (
    <AdminShell person={person} active="/admin" title="حالة الموقع">
      <section className="ad-card">
        <h2>الخدمات</h2>
        <dl className="ad-rows">
          {(Object.keys(names) as (keyof typeof names)[]).map((key) => (
            <div key={key}>
              <dt>{names[key]}</dt>
              <dd>
                <span className="ad-tag" data-state={services[key]}>
                  {states[services[key]]}
                </span>
                {notes[key][services[key]] ? <small>{notes[key][services[key]]}</small> : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      {failed.length ? (
        <section className="ad-card">
          <h2>حاجات ما وصلتش</h2>
          <p>الطلبات نفسها محفوظة. دي النسخ اللي فشلت بعد كل المحاولات.</p>
          <ul className="ad-list">
            {failed.map((row) => (
              <li key={row.id}>
                <div>
                  {channels[row.channel]}
                  {row.number ? (
                    <>
                      ، <bdi dir="ltr">{row.number}</bdi>
                    </>
                  ) : null}
                  <small>
                    {when(row.at)}، <bdi dir="ltr">{row.error}</bdi>
                  </small>
                </div>
                <ActionForm action={retryDelivery}>
                  <input type="hidden" name="id" value={row.id} />
                  <button className="ad-button ad-button-line">ابعت تاني</button>
                </ActionForm>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="ad-card">
        <h2>التنبيهات</h2>
        {recent.length ? (
          <ul className="ad-list">
            {recent.map((alert) => (
              <li key={alert._id}>
                {alerts[alert.kind] ?? alert.kind}
                <small>{when(alert.at)}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p>مفيش تنبيهات.</p>
        )}
      </section>
    </AdminShell>
  );
}
