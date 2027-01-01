import { notFound } from "next/navigation";
import { api } from "../../../../../../convex/_generated/api";
import { ActionForm, ConfirmCode } from "@/features/admin/action-form";
import { eraseCustomer, updateRequest } from "@/features/admin/actions";
import { channels, deliveries, forms, requestRows, statuses, when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

export default async function RequestPage({ params }: { params: Promise<{ number: string }> }) {
  const person = await requirePerson("requests");
  const found = await backend().fetchAuthQuery(api.requests.get, { number: (await params).number });
  if (!found) notFound();
  const { request } = found;

  return (
    <AdminShell person={person} active="/admin/requests" title={request.name}>
      <p className="ad-meta">
        <span dir="ltr">{request.number}</span>
        <span>{forms[request.form]}</span>
        <span>{when(request.createdAt ?? request._creationTime)}</span>
        {request.isTest ? <span className="ad-tag" data-state="test">تجربة</span> : null}
      </p>
      <div className="ad-columns">
        <section className="ad-card">
          <h2>الطلب</h2>
          <dl className="ad-rows">
            <div>
              <dt>الواتساب</dt>
              <dd>
                <a href={`https://wa.me/${request.phone.slice(1)}`} target="_blank" rel="noreferrer">
                  <bdi dir="ltr">{request.phone}</bdi>
                </a>
              </dd>
            </div>
            {requestRows(request)
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            {found.deliveries.map((delivery) => (
              <div key={delivery.channel}>
                <dt>{channels[delivery.channel]}</dt>
                <dd>{deliveries[delivery.status]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="ad-card">
          <h2>المتابعة</h2>
          <ActionForm action={updateRequest}>
            <input type="hidden" name="id" value={request._id} />
            <label>
              الحالة
              <select name="status" defaultValue={request.status}>
                {Object.entries(statuses).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              ملاحظة للفريق
              <textarea name="note" rows={4} maxLength={2000} defaultValue={request.staffNote} />
            </label>
            <label className="ad-check">
              <input type="checkbox" name="test" defaultChecked={request.isTest} />
              ده طلب تجربة
            </label>
            <button className="ad-button">احفظ</button>
          </ActionForm>
          <h2>بيانات العميل</h2>
          <form className="ad-form" method="post" action="/api/admin/requests">
            <input type="hidden" name="phone" value={request.phone} />
            <button className="ad-button ad-button-line">نزل كل بيانات العميل</button>
          </form>
          {person.role === "owner" ? (
            <details>
              <summary>امسح كل بيانات العميل</summary>
              <p>كل طلبات الرقم ده هتتمسح، ومش هترجع.</p>
              <ActionForm action={eraseCustomer}>
                <input type="hidden" name="phone" value={request.phone} />
                <ConfirmCode />
                <button className="ad-button ad-button-danger">امسح نهائي</button>
              </ActionForm>
            </details>
          ) : null}
        </section>
      </div>
    </AdminShell>
  );
}
