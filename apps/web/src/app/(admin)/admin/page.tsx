import { api } from "../../../../convex/_generated/api";
import { redirect } from "next/navigation";
import { alerts, when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

const states = { on: "موصولة", test: "تجربة", off: "مش موصولة" } as const;
const names = { email: "إيميل الطلبات", sheet: "نسخة الشيت" } as const;

export default async function AdminHome() {
  const person = await requirePerson();
  if (person.role === "requests") redirect("/admin/requests");
  if (person.role === "editor")
    return (
      <AdminShell person={person} active="/admin" title="المحتوى">
        <p>تعديل النصوص والصور لسه بيتجهز، وهيظهر هنا.</p>
      </AdminShell>
    );

  const [services, recent] = await Promise.all([
    backend().fetchAuthQuery(api.status.services, {}),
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
              </dd>
            </div>
          ))}
        </dl>
      </section>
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
