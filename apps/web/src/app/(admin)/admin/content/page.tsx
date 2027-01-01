import Link from "next/link";
import { api } from "../../../../../convex/_generated/api";
import { when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { slugOf } from "@content/new-services";
import { AdminShell } from "@/features/admin/shell";
import { groups } from "@/features/content/pieces";

export default async function ContentPage() {
  const person = await requirePerson("editor");
  const list = await backend().fetchAuthQuery(api.content.list, {});
  const rows = new Map(list.map((row) => [row.key, row]));
  const added = list.filter((row) => slugOf(row.key) && (row.waiting || row.version));
  return (
    <AdminShell person={person} active="/admin/content" title="المحتوى">
      <p>اختار الصفحة، عدل الكلمة أو الصورة، احفظ مسودة، عاين، وبعدها انشر.</p>
      <section className="ad-card">
        <h2>خدمات ضفتها</h2>
        <p>الخدمة الجديدة بتبدأ مسودة، وبتظهر في صفحة خدماتنا وفورم الحجز بعد ما تنشرها.</p>
        <div className="ad-buttons">
          <Link className="ad-button" href="/admin/content/new-service">
            خدمة جديدة
          </Link>
        </div>
        {added.length ? (
          <ul className="ad-list">
            {added.map((row) => (
              <li key={row.key}>
                <div>
                  <a href={`/admin/content/${row.key}`}>{row.name}</a>
                  <small>
                    {row.publishedAt ? `آخر نشر ${when(row.publishedAt)}، ${row.publishedBy}` : "لسه ما اتنشرتش"}
                  </small>
                </div>
                {row.hidden ? <span className="ad-tag">مخفية</span> : null}
                {row.waiting ? (
                  <span className="ad-tag" data-state="test">
                    مسودة من {row.draftBy}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </section>
      {groups.map((group) => (
        <section key={group.title} className="ad-card">
          <h2>{group.title}</h2>
          <ul className="ad-list">
            {Object.entries(group.pieces).map(([key, { title }]) => {
              const row = rows.get(key);
              return (
                <li key={key}>
                  <div>
                    <a href={`/admin/content/${key}`}>{title}</a>
                    <small>
                      {row?.publishedAt ? `آخر نشر ${when(row.publishedAt)}، ${row.publishedBy}` : "الكلام الأصلي"}
                    </small>
                  </div>
                  {row?.waiting ? (
                    <span className="ad-tag" data-state="test">
                      مسودة من {row.draftBy}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </AdminShell>
  );
}
