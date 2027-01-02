import writeExcelFile from "write-excel-file/node";
import { api } from "../../../../../convex/_generated/api";
import { loadStats } from "@/features/admin/load-stats";
import { backend } from "@/features/admin/session";
import { fullDay, type Count } from "@/features/admin/stats";

/** أرقام صفحة الإحصائيات في ملف من اليمين للشمال. أرقام مجمعة بس، من غير أي بيانات عميل. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const one = (name: string) => params.get(name)?.slice(0, 20) ?? undefined;
  try {
    await backend().fetchAuthMutation(api.stats.recordExport, {});
    const { stats, articles } = await loadStats({ period: one("period"), from: one("from"), to: one("to") });
    const text = (value: string, bold = false) => ({ value, type: String, fontWeight: bold ? ("bold" as const) : undefined });
    const sheet = (name: string, items: Count[]) => ({
      sheet: name,
      data: [
        [text(name, true), text("عدد الطلبات", true)],
        ...items.map(({ label, count }) => [text(label), { value: count, type: Number }]),
      ],
      columns: [{ width: 44 }, { width: 16 }],
      rightToLeft: true,
      stickyRowsCount: 1,
    });
    const timed = (items: { title: string; count: number }[]) => items.map(({ title, count }) => ({ label: title, count }));
    const buffer = await writeExcelFile([
      sheet("الملخص", [
        { label: `كل الطلبات من ${fullDay(stats.range.from)} لحد ${fullDay(stats.range.to)}`, count: stats.total },
        ...(stats.before === null ? [] : [{ label: "نفس عدد الأيام قبلها", count: stats.before }]),
        { label: "من غير إعلان ولا كود", count: stats.unmarked },
        { label: "طلبات تجربة مش محسوبة", count: stats.tests },
      ]),
      sheet("كل أسبوع", timed(stats.weeks)),
      sheet("كل شهر", timed(stats.months)),
      sheet("الحالة", stats.statuses),
      sheet("نوع الطلب", stats.forms),
      sheet("الصفحة", stats.pages),
      sheet("الخدمة", stats.needs),
      sheet("العرض", stats.offers),
      sheet("مصدر الإعلان", stats.sources),
      sheet("الحملة", stats.campaigns),
      sheet("كود QR", stats.codes),
      {
        sheet: "المقالات",
        data: [
          ["المقال", "قراءات", "نسبة اللي كملوا", "ضغطوا على الحجز", "ضغطوا على واتساب", "طلبات"].map((name) => text(name, true)),
          ...articles.map(({ name, reads, finished, booking, whatsapp, requests }) => [
            text(name),
            { value: reads, type: Number },
            finished === null ? text("") : { value: finished / 100, type: Number, format: "0%" },
            ...[booking, whatsapp, requests].map((value) => ({ value, type: Number })),
          ]),
        ],
        columns: [{ width: 44 }, ...Array.from({ length: 5 }, () => ({ width: 18 }))],
        rightToLeft: true,
        stickyRowsCount: 1,
      },
    ]).toBuffer();
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": 'attachment; filename="sweed-stats.xlsx"',
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json({ ok: false }, { status: 403, headers: { "Cache-Control": "no-store" } });
  }
}
