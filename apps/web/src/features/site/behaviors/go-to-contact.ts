/** صفحة الحجز، ومعاها الزائر جه منين واختار إيه عشان الطلب يوصل كامل. */
export function goToContact(
  source: string,
  picked: Record<string, string> = {},
) {
  location.assign(`/contact?${new URLSearchParams({ source, ...picked })}`);
}
