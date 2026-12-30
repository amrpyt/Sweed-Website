import { NextResponse } from "next/server";
import { getSlotsEndpoint, isBookingLive } from "@/lib/booking-flag";

/**
 * T14-5 N4: المواعيد الفاضية. العنوان والمفتاح في متغيرات البيئة
 * وما بيتكتبوش في الكود ولا بيوصلوا للمتصفح: الصفحة بتسأل /api/slots،
 * والسيرفر هو اللي بيكلم نظام سويد.
 */
export async function GET() {
  if (!isBookingLive(process.env.NEXT_PUBLIC_BOOKING_LIVE)) {
    return NextResponse.json({ slots: [] }, { status: 404 });
  }

  const endpoint = getSlotsEndpoint();
  if (!endpoint) return NextResponse.json({ slots: [] });

  try {
    const response = await fetch(endpoint, {
      headers: { accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!response.ok) return NextResponse.json({ slots: [] }, { status: 502 });

    const body = (await response.json()) as { slots?: { id: string; label: string }[] };
    return NextResponse.json({ slots: body.slots ?? [] });
  } catch {
    return NextResponse.json({ slots: [] }, { status: 502 });
  }
}
