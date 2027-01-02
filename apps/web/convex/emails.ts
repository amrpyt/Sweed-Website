import type { Doc } from "./_generated/dataModel";

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** قالب واحد لكل الإيميلات: عربي، من اليمين، وبلوني الهوية. */
function page(title: string, rows: [string, string][], note: string, link?: { href: string; label: string }) {
  const html = `<!doctype html><html dir="rtl" lang="ar"><body style="margin:0;background:#f7f7f8;font-family:Tahoma,Arial,sans-serif;color:#261b3e">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:16px;overflow:hidden">
<tr><td style="background:#261b3e;color:#fff;padding:20px 24px;font-size:20px;text-align:right">${escape(title)}</td></tr>
<tr><td style="padding:16px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl">
${rows.map(([label, value]) => `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6b6478;width:38%;text-align:right;vertical-align:top">${escape(label)}</td><td style="padding:8px 0;border-bottom:1px solid #eee;text-align:right">${escape(value)}</td></tr>`).join("\n")}
</table><p style="margin:16px 0 0;line-height:1.8;text-align:right">${escape(note)}</p>
${link ? `<p style="margin:20px 0 4px;text-align:right"><a href="${escape(link.href)}" style="display:inline-block;background:#ed2062;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px">${escape(link.label)}</a></p>` : ""}
</td></tr></table></td></tr></table></body></html>`;
  const text = [title, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", note, link?.href]
    .filter((line) => line !== undefined)
    .join("\n");
  return { html, text };
}

const site = () => process.env.SITE_URL?.replace(/\/$/, "") ?? "";

const shown = (choice?: { shown: string; text?: string }) =>
  choice ? (choice.text ? `${choice.shown}: ${choice.text}` : choice.shown) : "";

export function requestEmail(request: Doc<"requests">) {
  const booking = request.form === "booking";
  const rows: [string, string][] = [
    ["رقم الطلب", request.number],
    ["الاسم", request.name],
    ["الواتساب", request.phone],
    ["العرض", request.offer ?? ""],
    ["محتاج إيه", shown(request.need)],
    ["أكتر حاجة تعباه", shown(request.pain)],
    ["المجال", shown(request.sec)],
    ["المرحلة", shown(request.stg)],
    ["الهدف", shown(request.goal)],
    ["صاحب القرار", shown(request.who)],
    ["النشاط ومكانه", request.activity ?? ""],
    ["ملاحظة", request.message ?? ""],
    ["الميعاد المطلوب", [request.day, request.hour, request.place].filter(Boolean).join("، ")],
    ["جاي من", [request.page, request.source, request.utm?.campaign].filter(Boolean).join("، ")],
  ];
  const kind = booking ? "طلب حجز جديد" : request.form === "landing" ? "طلب من صفحة هبوط" : "طلب عرض جديد";
  const title = `${request.isTest ? "تجربة، " : ""}${kind}`;
  const note = booking ? "الميعاد مبدئي، ومحتاج تأكيد مع العميل." : "العميل مستني تفاصيل العرض.";
  return {
    subject: `${title} ${request.number}`,
    ...page(
      title,
      rows.filter(([, value]) => value),
      note,
      { href: `${site()}/admin/requests/${request.number}`, label: "افتح الطلب" },
    ),
  };
}

const ALERTS: Record<string, string> = {
  "delivery-failed": "إيميل أو نسخة طلب ما وصلتش بعد كل المحاولات. الطلب نفسه محفوظ في اللوحة.",
  "login-locked": "حساب في اللوحة اتقفل 15 دقيقة بعد 5 محاولات دخول غلط.",
  "whatsapp-waiting": "في عميل على واتساب مستني حد من الفريق يرد عليه. افتح صفحة الواتساب في اللوحة.",
  "backup-failed": "النسخة الاحتياطية بتاعة النهارده ما اتحفظتش. النسخ القديمة زي ما هي.",
  "save-failed": "في طلب ما اتحفظش من الموقع. العميل شاف رسالة الفشل ومعاها واتساب.",
  "many-errors": "أعطال الموقع في الساعة زادت عن الطبيعي. افتح الموقع وجربه، وراجع سجل Vercel.",
  "many-requests": "عدد الطلبات في الساعة أعلى من الطبيعي. راجع اللوحة، ممكن يكون سبام.",
};

export function alertEmail(kind: string) {
  const title = "تنبيه من الموقع";
  return {
    subject: title,
    ...page(title, [], ALERTS[kind] ?? "في حاجة محتاجة مراجعة.", { href: `${site()}/admin`, label: "افتح اللوحة" }),
  };
}

export function inviteEmail(name: string, link: string) {
  const title = "دعوة للوحة سويد";
  return {
    subject: title,
    ...page(title, [["الاسم", name]], "افتح اللينك واعمل كلمة سر. اللينك صالح 3 أيام ولمرة واحدة.", {
      href: link,
      label: "افتح حسابك",
    }),
  };
}
