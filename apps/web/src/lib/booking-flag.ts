/**
 * T14-5 N4: ميعاد الجلسة.
 *
 * الواجهة مبنية ورا المتغير ده، والافتراضي مقفول. وهو مقفول بيفضل في
 * الفورم خانة "أنسب يوم ووقت ليك" بس، ومكتوب جنبها إن ده طلب ميعاد
 * وهنأكده بنفسنا. ولما يتفتح، المواعيد الفاضية بتيجي من
 * SWEED_SLOTS_ENDPOINT، والعميل يختار ويتأكد فورا.
 *
 * رسالة التأكيد والتذكير قبلها بيوم وبساعتين من نظام سويد، مش من
 * الموقع، زي ما القسم 14 بيقول.
 */
export function isBookingLive(value = process.env.NEXT_PUBLIC_BOOKING_LIVE) {
  return value?.trim().toLowerCase() === "true";
}

/** عنوان خدمة المواعيد. على السيرفر بس، وما بيتكتبش في الكود. */
export function getSlotsEndpoint() {
  return process.env.SWEED_SLOTS_ENDPOINT?.trim() ?? "";
}
