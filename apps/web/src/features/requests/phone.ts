/** أرقام عربي وفارسي لإنجليزي. */
const toAsciiDigits = (text: string) =>
  text.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15));

/**
 * الرقم بشكل واحد: المصري +201xxxxxxxxx، والدولي بكود دولته. وnull لو الرقم مش صح.
 * نفس الدالة شغالة في المتصفح وعلى السيرفر.
 */
export function normalisePhone(input: string): string | null {
  const text = toAsciiDigits(input)
    .replace(/[\s().\-\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "")
    .replace(/^00/, "+");
  if (/^01[0125]\d{8}$/.test(text)) return `+2${text}`;
  const egyptian = /^\+?20?0?(1[0125]\d{8})$/.exec(text);
  if (egyptian && /^\+?20/.test(text)) return `+20${egyptian[1]}`;
  if (/^\+20/.test(text)) return null;
  return /^\+[1-9]\d{7,14}$/.test(text) ? text : null;
}
