export type AnalyticsIds = { google?: string; meta?: string };

const clean = (value: string | undefined, shape: RegExp) => {
  const id = value?.trim();
  return id && shape.test(id) ? id : undefined;
};

/**
 * أرقام القياس من إعدادات البيئة. من غيرهم مفيش شريط موافقة ولا سكريبت من برة.
 * الملف ده بيتقري من next.config، فما يستوردش حاجة.
 */
export function analyticsIds(
  env: Record<string, string | undefined> = process.env,
): AnalyticsIds | null {
  const google = clean(env.GA_MEASUREMENT_ID, /^G-[A-Z0-9]{4,20}$/);
  const meta = clean(env.META_PIXEL_ID, /^\d{6,20}$/);
  return google || meta ? { google, meta } : null;
}
