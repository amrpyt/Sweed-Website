import { fetchMutation } from "convex/nextjs";
import { z } from "zod";
import { api } from "../../../../../../convex/_generated/api";
import { crmReply, refuseCrm } from "@/features/crm/access";
import { backendUrl, serverKey } from "@/lib/backend";
import { readJsonBody } from "@/lib/request-guards";

type Props = { params: Promise<{ number: string }> };

const change = z.strictObject({ status: z.enum(["new", "contacted", "scheduled", "done", "closed"]) });
const validNumber = /^SW-\d{6}-[A-Z2-9]{4}$/;

/** حالة الطلب وميعاده بس. الاسم والرقم ما بيخرجوش من هنا. */
export async function GET(request: Request, { params }: Props) {
  const refused = refuseCrm(request);
  if (refused) return refused;
  const { number } = await params;
  if (!validNumber.test(number)) return crmReply({ error: "not_found" }, 404);
  try {
    const found = await fetchMutation(api.requests.crmRead, { serverKey: serverKey(), number }, { url: backendUrl() });
    if (!found) return crmReply({ error: "not_found" }, 404);
    const { status, updatedAt, date, hour, place, isTest } = found;
    return crmReply({
      number,
      status,
      test: isTest,
      updatedAt: new Date(updatedAt).toISOString(),
      appointment: date ? { date, hour, place } : null,
    });
  } catch {
    return crmReply({ error: "unavailable" }, 503);
  }
}

export async function PATCH(request: Request, { params }: Props) {
  const refused = refuseCrm(request);
  if (refused) return refused;
  const { number } = await params;
  const body = await readJsonBody(request, 1_000);
  const parsed = body.ok ? change.safeParse(body.value) : undefined;
  if (!parsed?.success) return crmReply({ error: "invalid" }, 422);
  try {
    const found =
      validNumber.test(number) &&
      (await fetchMutation(
        api.requests.crmSetStatus,
        { serverKey: serverKey(), number, status: parsed.data.status },
        { url: backendUrl() },
      ));
    return found ? crmReply({ number, status: parsed.data.status }) : crmReply({ error: "not_found" }, 404);
  } catch {
    return crmReply({ error: "unavailable" }, 503);
  }
}
