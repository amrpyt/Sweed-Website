export const roles = { owner: "مالك", editor: "محرر", requests: "مسؤول طلبات" } as const;

export const statuses = {
  new: "جديد",
  contacted: "اتكلمنا معاه",
  scheduled: "ميعاد متأكد",
  done: "خلص",
  closed: "مقفول",
} as const;

export type Status = keyof typeof statuses;
export const isStatus = (value?: string): value is Status => Boolean(value && value in statuses);

export const forms = { booking: "حجز", offer: "عرض", whatsapp: "واتساب", landing: "صفحة هبوط" } as const;

export const deliveries: Record<string, string> = {
  waiting: "في الطابور",
  sending: "بيتبعت",
  sent: "وصل",
  sandbox: "تجربة، الإيميل مش موصول",
  off: "مش موصول",
  failed: "ما وصلش",
};

export const channels = { email: "الإيميل", sheet: "الشيت", crm: "السي ار ام", whatsapp: "واتساب" } as const;

export const alerts: Record<string, string> = {
  "delivery-failed": "إيميل أو نسخة طلب ما وصلتش بعد كل المحاولات",
  "login-locked": "حساب اتقفل 15 دقيقة بعد محاولات دخول غلط",
  "whatsapp-waiting": "عميل على واتساب مستني حد من الفريق",
  "backup-failed": "النسخة الاحتياطية ما اتحفظتش",
  "save-failed": "طلب ما اتحفظش من الموقع",
  "many-errors": "أعطال الموقع زادت عن الطبيعي",
  "many-requests": "عدد طلبات أعلى من الطبيعي في ساعة",
};

const actions: Record<string, string> = {
  "staff:joined": "فتح حسابه",
  "staff:invite": "دعا شخص",
  "staff:changed": "غير صلاحية",
  "staff:stopped": "وقف حساب",
  "staff:reset": "أعاد ضبط حساب",
  "staff:reset-from-console": "أعاد ضبط حساب المالك من Convex",
  "customer:export": "نزل بيانات عميل",
  "customer:erase": "مسح بيانات عميل",
  "requests:export": "نزل ملف الطلبات",
  "stats:export": "نزل ملف الإحصائيات",
  "settings:retention": "غير مدة الاحتفاظ",
  "outbox:retry": "أعاد إرسال",
  "whatsapp:reply": "رد على واتساب",
  "whatsapp:done": "رجع محادثة للمساعد",
  "content:draft": "حفظ مسودة",
  "content:discard": "لغى مسودة",
  "content:publish": "نشر تعديل",
  "content:restore": "رجع نسخة قديمة",
  "content:image": "رفع صورة",
  "content:service": "ضاف خدمة جديدة",
  "content:article": "ضاف مقال جديد",
  "content:offer": "ضاف صفحة هبوط",
  "content:hide": "أخفى صفحة ضافها",
  "content:show": "رجع صفحة للموقع",
};
export const actionLabel = (action: string) =>
  actions[action] ?? (action.startsWith("request:") ? "عدل طلب" : action);

export const when = (at: number) =>
  new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    timeZone: "Africa/Cairo",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  }).format(at);

type Choice = { shown: string; text?: string };
export const choiceText = (choice?: Choice) =>
  choice ? [choice.shown, choice.text].filter(Boolean).join("، ") : "";

type RequestRow = {
  offer?: string;
  need?: Choice;
  pain?: Choice;
  sec?: Choice;
  stg?: Choice;
  goal?: Choice;
  who?: Choice;
  activity?: string;
  message?: string;
  day?: string;
  hour?: string;
  place?: string;
  page: string;
  source?: string;
  qr?: string;
  utm?: Record<string, string | undefined>;
  consent?: { at: number; version: string };
};

export const senders = { client: "العميل", bot: "المساعد", team: "الفريق" } as const;

/** خانات الطلب بالاسم والقيمة. نفس القايمة في صفحة الطلب وفي الملف. */
export const requestRows = (request: RequestRow): [string, string][] => [
  ["العرض", request.offer ?? ""],
  ["محتاج إيه", choiceText(request.need)],
  ["أكتر حاجة تعباه", choiceText(request.pain)],
  ["المجال", choiceText(request.sec)],
  ["المرحلة", choiceText(request.stg)],
  ["الهدف", choiceText(request.goal)],
  ["صاحب القرار", choiceText(request.who)],
  ["النشاط ومكانه", request.activity ?? ""],
  ["ملاحظة العميل", request.message ?? ""],
  ["الميعاد المطلوب", [request.day, request.hour, request.place].filter(Boolean).join("، ")],
  ["الصفحة", request.page],
  ["جاي من", [request.source, ...Object.values(request.utm ?? {})].filter(Boolean).join("، ")],
  ["كود QR", request.qr ?? ""],
  ["الموافقة", request.consent ? `${when(request.consent.at)}، نسخة ${request.consent.version}` : ""],
];
