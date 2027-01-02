import { fetchQuery } from "convex/nextjs";
import { z } from "zod";
import { api } from "../../../../../convex/_generated/api";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";
import { isBookingLive } from "@/lib/booking-flag";

const day = z.iso.date();
const reply = (hours: string[], status = 200) =>
  Response.json({ hours }, { status, headers: { "Cache-Control": "no-store" } });

/** الساعات المحجوزة في يوم. مقفول لحد ما BOOKING_LIVE يتفتح. */
export async function GET(request: Request) {
  if (!isBookingLive() || !isBackendConnected()) return reply([], 404);
  const date = day.safeParse(new URL(request.url).searchParams.get("day"));
  if (!date.success) return reply([], 400);
  try {
    return reply(
      await fetchQuery(
        api.requests.busyHours,
        { serverKey: serverKey(), date: date.data },
        { url: backendUrl() },
      ),
    );
  } catch {
    return reply([], 502);
  }
}
