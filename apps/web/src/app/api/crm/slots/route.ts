import { fetchMutation } from "convex/nextjs";
import { api } from "../../../../../convex/_generated/api";
import bookingFields from "@content/booking-fields.json";
import { crmReply, refuseCrm } from "@/features/crm/access";
import { backendUrl, serverKey } from "@/lib/backend";
import { isBookingLive } from "@/lib/booking-flag";

const hours = bookingFields.find(({ key }) => key === "time")!.fields!.find(({ key }) => key === "hour") as { options: string[] };

/** الأيام اللي فورم الحجز بيعرضها: من بكرة ولأسبوعين، من غير الجمعة. */
function openDays() {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" });
  return Array.from({ length: 13 }, (_, i) => day.format(Date.now() + (i + 1) * 864e5)).filter(
    (date) => new Date(`${date}T12:00:00Z`).getUTCDay() !== 5,
  );
}

export async function GET(request: Request) {
  const refused = refuseCrm(request);
  if (refused) return refused;
  try {
    const dates = openDays();
    const busy = await fetchMutation(api.requests.crmBusy, { serverKey: serverKey(), dates }, { url: backendUrl() });
    return crmReply({
      /* طول ما التقويم الحقيقي مش موصول، الميعاد مبدئي ومحتاج تأكيد من شخص. */
      confirmed: isBookingLive(),
      days: dates.map((date) => ({ date, hours: hours.options.filter((hour) => !busy[date]?.includes(hour)) })),
    });
  } catch {
    return crmReply({ error: "unavailable" }, 503);
  }
}
