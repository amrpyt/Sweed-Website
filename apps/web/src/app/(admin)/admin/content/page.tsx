import Link from "next/link";
import { api } from "../../../../../convex/_generated/api";
import { when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { addedPiece, groups } from "@/features/content/pieces";

const adding = {
  service: {
    title: "خدمات ضفتها",
    text: "الخدمة الجديدة بتبدأ مسودة، وبتظهر في صفحة خدماتنا وفورم الحجز بعد ما تنشرها.",
    href: "/admin/content/new-service",
    button: "خدمة جديدة",
    draft: "لسه ما اتنشرتش",
    hidden: "مخفية",
  },
  article: {
    title: "مقالات ضفتها",
    text: "المقال الجديد بيبدأ مسودة، وبيظهر في صفحة المقالات والرئيسية بعد ما تنشره.",
    href: "/admin/content/new-article",
    button: "مقال جديد",
    draft: "لسه ما اتنشرش",
    hidden: "مخفي",
  },
} as const;
const kinds = ["service", "article"] as const;

export default async function ContentPage() {
  const person = await requirePerson("editor");
  const list = await backend().fetchAuthQuery(api.content.list, {});
  const rows = new Map(list.map((row) => [row.key, row]));
  const added = list.filter((row) => row.waiting || row.version);
  return (
    <AdminShell person={person} active="/admin/content" title="المحتوى">
      <p>اختار الصفحة، عدل الكلمة أو الصورة، احفظ مسودة، عاين، وبعدها انشر.</p>
      {kinds.map((kind) => {
        const say = adding[kind];
        const mine = added.filter((row) => addedPiece(row.key)?.kind === kind);
        return (
          <section key={kind} className="ad-card">
            <h2>{say.title}</h2>
            <p>{say.text}</p>
            <div className="ad-buttons">
              <Link className="ad-button" href={say.href}>
                {say.button}
              </Link>
            </div>
            {mine.length ? (
              <ul className="ad-list">
                {mine.map((row) => (
                  <li key={row.key}>
                    <div>
                      <a href={`/admin/content/${row.key}`}>{row.name || "من غير عنوان"}</a>
                      <small>
                        {row.publishedAt ? `آخر نشر ${when(row.publishedAt)}، ${row.publishedBy}` : say.draft}
                      </small>
                    </div>
                    {row.hidden ? <span className="ad-tag">{say.hidden}</span> : null}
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
        );
      })}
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
