/**
 * الميعاد مبدئي لحد ما جدول مواعيد حقيقي يتوصل: العميل بيختار، وإحنا بنأكد على الواتساب.
 * الإعداد ده ما يتفتحش غير بعد توصيل الجدول.
 */
export function isBookingLive(value = process.env.NEXT_PUBLIC_BOOKING_LIVE) {
  return value?.trim().toLowerCase() === "true";
}
