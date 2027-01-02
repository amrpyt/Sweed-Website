import writeExcelFile from "write-excel-file/node";
import { api } from "../../../../../convex/_generated/api";
import type { Doc } from "../../../../../convex/_generated/dataModel";
import { forms, isStatus, requestRows, senders, statuses, when } from "@/features/admin/labels";
import { backend } from "@/features/admin/session";
import { isSameOrigin } from "@/lib/server-request";

const MAX_ROWS = 5_000;

type Message = { at: number; from: keyof typeof senders; text: string };

/** ملف Excel من اليمين للشمال. كل خلية نوعها نص، فمفيش قيمة بتتنفذ كمعادلة. */
async function file(requests: Doc<"requests">[], name: string, messages: Message[] = []) {
  const columns = (request: Doc<"requests">): [string, string][] => [
    ["رقم الطلب", request.number],
    ["تجربة", request.isTest ? "تجربة" : ""],
    ["الوقت", when(request.createdAt ?? request._creationTime)],
    ["النوع", forms[request.form]],
    ["الحالة", statuses[request.status]],
    ["الاسم", request.name],
    ["الواتساب", request.phone],
    ...requestRows(request),
    ["ملاحظة الفريق", request.staffNote],
  ];
  const first = requests[0];
  const head = first ? columns(first).map(([label]) => ({ value: label, type: String, fontWeight: "bold" as const })) : [];
  const rows = requests.map((request) => columns(request).map(([, value]) => ({ value, type: String })));
  const options = { rightToLeft: true, stickyRowsCount: 1 };
  const text = (value: string) => ({ value, type: String });
  const sheets = [{ data: [head, ...rows], sheet: "الطلبات", columns: head.map(() => ({ width: 24 })), ...options }];
  if (messages.length)
    sheets.push({
      data: [
        ["الوقت", "من", "الكلام"].map((label) => ({ ...text(label), fontWeight: "bold" as const })),
        ...messages.map((message) => [when(message.at), senders[message.from], message.text].map(text)),
      ],
      sheet: "محادثة واتساب",
      columns: [{ width: 24 }, { width: 14 }, { width: 80 }],
      ...options,
    });
  const buffer = await writeExcelFile(sheets).toBuffer();
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${name}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}

const refused = () => Response.json({ ok: false }, { status: 403, headers: { "Cache-Control": "no-store" } });

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const status = params.get("status") ?? undefined;
  try {
    await backend().fetchAuthMutation(api.requests.recordExport, {});
    const rows: Doc<"requests">[] = [];
    let cursor: string | null = null;
    while (rows.length < MAX_ROWS) {
      const result: { page: Doc<"requests">[]; isDone: boolean; continueCursor: string } =
        await backend().fetchAuthQuery(api.requests.list, {
          paginationOpts: { numItems: 200, cursor },
          search: params.get("q")?.slice(0, 100) || undefined,
          status: isStatus(status) ? status : undefined,
          need: params.get("need")?.slice(0, 100) || undefined,
        });
      rows.push(...result.page);
      if (result.isDone) break;
      cursor = result.continueCursor;
    }
    return await file(rows, "sweed-requests");
  } catch {
    return refused();
  }
}

/** كل بيانات عميل واحد. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return refused();
  try {
    const phone = String((await request.formData()).get("phone") ?? "");
    const { requests, messages } = await backend().fetchAuthMutation(api.requests.exportCustomer, { phone });
    return await file(requests, "sweed-customer", messages);
  } catch {
    return refused();
  }
}
