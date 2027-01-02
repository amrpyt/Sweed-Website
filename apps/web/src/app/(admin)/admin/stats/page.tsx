import type { CSSProperties } from "react";
import { analyticsIds } from "@/features/analytics/settings";
import { loadStats, MAX_ROWS } from "@/features/admin/load-stats";
import { requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { clarityHome, fullDay, googleHome, periods, type ArticleStat, type Column, type Count } from "@/features/admin/stats";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const top = (items: Count[]) => Math.max(1, ...items.map(({ count }) => count));

/** الوقت: كل عمود أسبوع أو شهر، والأقدم على اليمين. */
function Columns({ items }: { items: Column[] }) {
  return (
    <ol className="ad-columns-chart">
      {items.map(({ label, title, count }) => (
        <li key={title} title={`${title}: ${count} طلب`}>
          <b>{count}</b>
          <i style={{ "--part": count / top(items) } as CSSProperties} />
          <span>{label}</span>
        </li>
      ))}
    </ol>
  );
}

function Bars({ title, note, items, empty }: { title: string; note?: string; items: Count[]; empty: string }) {
  return (
    <section className="ad-card">
      <h2>{title}</h2>
      {note ? <small>{note}</small> : null}
      {items.length ? (
        <ol className="ad-bars">
          {items.map(({ label, count }) => (
            <li key={label} title={`${label}: ${count} طلب`}>
              <bdi>{label}</bdi>
              <i>
                <i style={{ width: `${(count / top(items)) * 100}%` }} />
              </i>
              <b>{count}</b>
            </li>
          ))}
        </ol>
      ) : (
        <p>{empty}</p>
      )}
    </section>
  );
}

/** أرقام المقالات. من غير أسماء ولا أرقام تليفون، ومحدش بيعرف مين قرا إيه. */
function Articles({ items }: { items: ArticleStat[] }) {
  const counted = items.some(({ reads, requests }) => reads || requests);
  return (
    <section className="ad-card">
      <h2>المقالات</h2>
      <small>
        بنعد اللي وافق على القياس بس، ومرة واحدة في الزيارة. القراية يعني فضل في المقال 10 ثواني أو ضغط على الحجز أو واتساب، وكمل يعني وصل للخلاصة. والطلب
        بيتحسب لأي مقال صاحبه قراه في نفس الزيارة، حتى لو مش آخر صفحة.
      </small>
      {counted ? (
        <table className="ad-table ad-reads">
            <thead>
              <tr>
                {["المقال", "قراءات", "كملوا للآخر", "ضغطوا على الحجز", "ضغطوا على واتساب", "طلبات"].map((name) => (
                <th key={name}>{name}</th>
              ))}
              </tr>
            </thead>
            <tbody>
              {items.map(({ slug, name, reads, finished, booking, whatsapp, requests }) => (
                <tr key={slug}>
                  <td data-label="المقال">{name}</td>
                  <td data-label="قراءات">{reads}</td>
                  <td data-label="كملوا للآخر">{finished === null ? "لسه" : `${finished}%`}</td>
                  <td data-label="ضغطوا على الحجز">{booking}</td>
                  <td data-label="ضغطوا على واتساب">{whatsapp}</td>
                  <td data-label="طلبات">{requests}</td>
                </tr>
              ))}
            </tbody>
        </table>
      ) : (
        <p>مفيش قراءات متسجلة في المدة دي. العد بيبدأ بعد فتح الموقع وتوصيل القياس، وزيارات التجربة مش بتتحسب.</p>
      )}
    </section>
  );
}

function Visitors() {
  const ids = analyticsIds();
  return (
    <section className="ad-card">
      <h2>الزوار</h2>
      <p>عدد الزوار وحركتهم جوه الموقع مكانهم جوجل أناليتكس وClarity. والاتنين بيشوفوا اللي وافق على القياس بس.</p>
      {ids?.google || ids?.clarity ? (
        <div className="ad-buttons">
          {ids?.google ? (
            <a className="ad-button ad-button-line" href={googleHome} target="_blank" rel="noreferrer">
              افتح جوجل أناليتكس
            </a>
          ) : null}
          {ids?.clarity ? (
            <a className="ad-button ad-button-line" href={clarityHome(ids.clarity)} target="_blank" rel="noreferrer">
              افتح Clarity
            </a>
          ) : null}
        </div>
      ) : null}
      {ids?.google ? null : <p>جوجل أناليتكس لسه مش موصول، ومستني رقم حسابك.</p>}
      {ids?.clarity ? null : <p>Clarity لسه مش موصول، ومستني رقم مشروعك.</p>}
    </section>
  );
}

export default async function StatsPage({ searchParams }: Props) {
  const person = await requirePerson("requests");
  const params = await searchParams;
  const one = (name: string) => (typeof params[name] === "string" ? params[name].slice(0, 20) : undefined);
  const { period, complete, stats, articles } = await loadStats({ period: one("period"), from: one("from"), to: one("to") });
  const { range } = stats;
  const query = new URLSearchParams(period === "custom" ? { period, from: range.from, to: range.to } : { period });

  return (
    <AdminShell person={person} active="/admin/stats" title="الإحصائيات">
      <nav className="ad-buttons" aria-label="المدة">
        {Object.entries(periods).map(([value, label]) => (
          <a
            key={value}
            className="ad-button ad-button-line"
            href={`/admin/stats?period=${value}`}
            aria-current={value === period ? "true" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <form className="ad-filter ad-dates">
        <input type="hidden" name="period" value="custom" />
        <label>
          من يوم
          <input type="date" name="from" defaultValue={range.from} required />
        </label>
        <label>
          لحد يوم
          <input type="date" name="to" defaultValue={range.to} required />
        </label>
        <button className="ad-button">اعرض</button>
        {stats.total || articles.some(({ reads }) => reads) ? (
          <a className="ad-button ad-button-line" href={`/api/admin/stats?${query}`}>
            نزل ملف Excel
          </a>
        ) : null}
      </form>

      <section className="ad-card">
        <h2>
          من {fullDay(range.from)} لحد {fullDay(range.to)}
        </h2>
        {stats.total ? (
          <p className="ad-figure">
            <b>{stats.total}</b> طلب
            {stats.before === null ? null : <small>في نفس عدد الأيام قبلها: {stats.before}</small>}
          </p>
        ) : (
          <p>مفيش طلبات حقيقية في المدة دي، فمفيش أرقام تتعرض.</p>
        )}
        {stats.tests ? <small>طلبات التجربة في المدة دي {stats.tests}، ومش داخلة في أي رقم هنا.</small> : null}
        {complete ? null : <small>الطلبات أكتر من {MAX_ROWS}، والأرقام دي لأحدثهم. اختار مدة أقصر.</small>}
      </section>

      {stats.total ? (
        <>
          <section className="ad-card">
            <h2>كل أسبوع</h2>
            <small>الأسبوع من السبت للجمعة. بيظهر آخر 12 أسبوع بالكتير.</small>
            <Columns items={stats.weeks} />
          </section>
          <section className="ad-card">
            <h2>كل شهر</h2>
            <small>بيظهر آخر 12 شهر بالكتير.</small>
            <Columns items={stats.months} />
          </section>
          <div className="ad-half">
            <Bars title="حالات الطلبات" items={stats.statuses} empty="" />
            <Bars title="نوع الطلب" items={stats.forms} empty="" />
            <Bars
              title="الصفحات اللي جابت طلبات"
              note="الصفحة اللي الزائر كان فيها قبل الفورم. ولو دخل على الفورم على طول، بتتحسب صفحة الفورم."
              items={stats.pages}
              empty=""
            />
            <Bars title="الخدمات المطلوبة" note="من إجابة محتاج إيه." items={stats.needs} empty="محدش اختار خدمة في المدة دي." />
            <Bars title="العروض المطلوبة" items={stats.offers} empty="محدش طلب عرض في المدة دي." />
            <Bars
              title="مصدر الإعلان"
              note={`من utm_source في لينك الإعلان. ${stats.unmarked} طلب من غير إعلان ولا كود.`}
              items={stats.sources}
              empty="مفيش طلب جه من لينك إعلان معلم."
            />
            <Bars title="الحملات" note="من utm_campaign في لينك الإعلان." items={stats.campaigns} empty="مفيش طلب جه من حملة معلمة." />
            <Bars title="أكواد QR" items={stats.codes} empty="مفيش طلب جه من كود QR." />
          </div>
        </>
      ) : null}
      <Articles items={articles} />
      <Visitors />
    </AdminShell>
  );
}
