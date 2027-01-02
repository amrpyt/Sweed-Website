import { api } from "../../../../../convex/_generated/api";
import { actionLabel, when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";

export default async function LogPage() {
  const person = await requirePerson("owner");
  const rows = await backend().fetchAuthQuery(api.staff.log, {});
  return (
    <AdminShell person={person} active="/admin/log" title="سجل العمليات">
      <p>آخر 200 عملية. السجل للقراية بس، ومحدش يقدر يعدله من اللوحة.</p>
      <table className="ad-table">
        <thead>
          <tr>
            <th>الوقت</th>
            <th>مين</th>
            <th>عمل إيه</th>
            <th>على إيه</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id}>
              <td data-label="الوقت">{when(row.at)}</td>
              <td data-label="مين">{row.name}</td>
              <td data-label="عمل إيه">{actionLabel(row.action)}</td>
              <td data-label="على إيه">
                <bdi>{row.target ?? ""}</bdi>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminShell>
  );
}
