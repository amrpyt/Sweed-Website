import { api } from "../../../../../convex/_generated/api";
import { when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { groups } from "@/features/content/pieces";

export default async function ContentPage() {
  const person = await requirePerson("editor");
  const rows = new Map((await backend().fetchAuthQuery(api.content.list, {})).map((row) => [row.key, row]));
  return (
    <AdminShell person={person} active="/admin/content" title="المحتوى">
      <p>اختار الصفحة، عدل الكلمة أو الصورة، احفظ مسودة، عاين، وبعدها انشر.</p>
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
