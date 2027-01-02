import { api } from "../../../../../convex/_generated/api";
import { forms, isStatus, statuses, when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { publishedServices } from "@/features/content/published";
import { needNames as originalNeeds } from "@/features/requests/schema";

const PAGE = 30;

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function RequestsPage({ searchParams }: Props) {
  const person = await requirePerson("requests");
  const params = await searchParams;
  const one = (name: string) => (typeof params[name] === "string" ? params[name].slice(0, 2_000) : "");
  const search = one("q").slice(0, 100);
  const status = isStatus(one("status")) ? one("status") : "";
  const need = one("need").slice(0, 100);
  const services = [...originalNeeds, ...(await publishedServices().catch(() => [])).map(({ name }) => name)];

  const result = await backend().fetchAuthQuery(api.requests.list, {
    paginationOpts: { numItems: PAGE, cursor: one("from") || null },
    search: search || undefined,
    status: isStatus(status) ? status : undefined,
    need: need || undefined,
  });
  const link = (extra: Record<string, string>) =>
    new URLSearchParams(Object.entries({ q: search, status, need, ...extra }).filter(([, value]) => value)).toString();

  return (
    <AdminShell person={person} active="/admin/requests" title="الطلبات">
      <form className="ad-filter">
        <label>
          بحث
          <input name="q" defaultValue={search} placeholder="اسم أو رقم أو رقم طلب" maxLength={100} />
        </label>
        <label>
          الحالة
          <select name="status" defaultValue={status}>
            <option value="">الكل</option>
            {Object.entries(statuses).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          الخدمة
          <select name="need" defaultValue={need}>
            <option value="">الكل</option>
            {services.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <button className="ad-button">اعرض</button>
        <a className="ad-button ad-button-line" href={`/api/admin/requests?${link({})}`}>
          نزل ملف Excel
        </a>
      </form>
      {result.page.length ? (
        <table className="ad-table">
          <thead>
            <tr>
              <th>رقم الطلب</th>
              <th>الاسم</th>
              <th>الواتساب</th>
              <th>النوع</th>
              <th>الحالة</th>
              <th>الوقت</th>
            </tr>
          </thead>
          <tbody>
            {result.page.map((request) => (
              <tr key={request._id}>
                <td data-label="رقم الطلب">
                  <a href={`/admin/requests/${request.number}`} dir="ltr">
                    {request.number}
                  </a>
                  {request.isTest ? <span className="ad-tag" data-state="test">تجربة</span> : null}
                </td>
                <td data-label="الاسم">
                  <bdi>{request.name}</bdi>
                </td>
                <td data-label="الواتساب">
                  <bdi dir="ltr">{request.phone}</bdi>
                </td>
                <td data-label="النوع">{forms[request.form]}</td>
                <td data-label="الحالة">{statuses[request.status]}</td>
                <td data-label="الوقت">{when(request.createdAt ?? request._creationTime)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{search || status || need ? "مفيش طلبات بالبحث ده." : "لسه مفيش طلبات."}</p>
      )}
      {result.isDone ? null : (
        <a className="ad-button ad-button-line" href={`/admin/requests?${link({ from: result.continueCursor })}`}>
          الطلبات الأقدم
        </a>
      )}
    </AdminShell>
  );
}
