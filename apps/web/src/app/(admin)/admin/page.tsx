import { api } from "../../../../convex/_generated/api";
import { redirect } from "next/navigation";
import { analyticsIds } from "@/features/analytics/settings";
import { ActionForm, ConfirmCode } from "@/features/admin/action-form";
import { retryDelivery, setRetention } from "@/features/admin/actions";
import { alerts, channels, when } from "@/features/admin/labels";
import { clarityHome } from "@/features/admin/stats";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { isBookingLive } from "@/lib/booking-flag";
import { isHumanCheckOn } from "@/lib/human-check";

const states = { on: "موصولة", test: "تجربة", off: "مش موصولة" } as const;
const names = {
  email: "إيميل الطلبات",
  crm: "السي ار ام",
  whatsapp: "رد واتساب الآلي",
  sheet: "نسخة الشيت",
  backup: "النسخة الاحتياطية",
  human: "التحقق ضد السبام",
  google: "جوجل أناليتكس",
  meta: "بيكسل ميتا",
  clarity: "تسجيل التصفح Clarity",
  calendar: "التقويم",
} as const;
/* معنى كل حالة بالكلام الصريح. */
const notes: Record<keyof typeof names, Partial<Record<keyof typeof states, string>>> = {
  email: { test: "الإيميل ما بيطلعش. الطلب محفوظ هنا" },
  crm: { off: "الطلبات محفوظة هنا، وهتتبعت كلها أول ما يتوصل" },
  whatsapp: { test: "المحاكي بس. مفيش رسالة بتطلع لعميل" },
  sheet: { off: "الطلبات محفوظة هنا بس" },
  backup: { off: "مفيش نسخة بتتحفظ برة القاعدة" },
  human: { off: "الحدود والخانة المخفية شغالين لوحدهم" },
  google: { off: "محتاج رقم حسابك. الزوار ما بيتعدوش", on: "بيشتغل بعد موافقة الزائر بس" },
  meta: { off: "محتاج رقم البيكسل", on: "بيشتغل بعد موافقة الزائر بس" },
  clarity: { off: "محتاج رقم مشروعك. مفيش تسجيل", on: "بيشتغل بعد موافقة الزائر بس" },
  calendar: { off: "الميعاد مبدئي وبيتأكد مع العميل" },
};

export default async function AdminHome() {
  const person = await requirePerson();
  if (person.role === "requests") redirect("/admin/requests");
  if (person.role === "editor") redirect("/admin/content");

  const [status, failed, recent, months] = await Promise.all([
    backend().fetchAuthQuery(api.status.services, {}),
    backend().fetchAuthQuery(api.outbox.failed, {}),
    backend().fetchAuthQuery(api.alertsList.recent, {}),
    backend().fetchAuthQuery(api.settings.retention, {}),
  ]);
  const ids = analyticsIds();
  const on = (ready: boolean) => (ready ? "on" : "off");
  const services = {
    ...status.states,
    human: on(isHumanCheckOn()),
    google: on(Boolean(ids?.google)),
    meta: on(Boolean(ids?.meta)),
    clarity: on(Boolean(ids?.clarity)),
    calendar: on(isBookingLive()),
  } as const;
  const { backup } = status;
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
                {key === "backup" && backup ? (
                  <small>
                    {backup.ok ? "آخر نسخة" : "آخر محاولة فشلت"}، {when(backup.at)}
                  </small>
                ) : null}
                {key === "clarity" && ids?.clarity ? (
                  <a className="ad-button ad-button-line" href={clarityHome(ids.clarity)} target="_blank" rel="noreferrer">
                    افتح Clarity
                  </a>
                ) : null}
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
      <section className="ad-card">
        <h2>مدة الاحتفاظ ببيانات العملاء</h2>
        <p>
          {months
            ? `الطلب بيتمسح لوحده بعد ${months} شهر من آخر حركة عليه.`
            : "لسه ما اتحددتش، فمفيش أي مسح تلقائي."}
        </p>
        <details>
          <summary>غير المدة</summary>
          <ActionForm action={setRetention}>
            <label>
              عدد الشهور، وفاضية يعني من غير مسح
              <input name="months" inputMode="numeric" dir="ltr" maxLength={3} defaultValue={months ?? ""} />
            </label>
            <ConfirmCode />
            <button className="ad-button">احفظ</button>
          </ActionForm>
        </details>
      </section>
    </AdminShell>
  );
}
