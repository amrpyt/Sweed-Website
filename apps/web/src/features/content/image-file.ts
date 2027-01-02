import "server-only";
import { randomBytes } from "node:crypto";
import sharp from "sharp";

export const MOST_BYTES = 4_000_000;
const MOST_PIXELS = 60_000_000;

/** نوع الملف من أول حروف فيه، مش من اسمه ولا من كلام المتصفح. */
function kindOf(bytes: Buffer) {
  const at = (start: number, end: number) =>
    bytes.toString("latin1", start, end);
  if (bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])))
    return "jpeg";
  if (
    bytes
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  )
    return "png";
  if (at(0, 4) === "RIFF" && at(8, 12) === "WEBP") return "webp";
  if (at(4, 8) === "ftyp" && ["avif", "avis"].includes(at(8, 12)))
    return "avif";
  return undefined;
}

type Slot = { width: number; height: number };
type Ready = { name: string; bytes: Buffer; width: number; height: number };

/**
 * الصورة بتتكتب من جديد webp، فأي حاجة مستخبية في الملف الأصلي بتقع، ومعاها مكان التصوير.
 * وبتتقص على نسبة مكانها من غير مط ومن غير تكبير.
 */
export async function prepareImage(
  bytes: Buffer,
  slot?: Slot,
): Promise<Ready | { error: string }> {
  if (bytes.length > MOST_BYTES)
    return { error: "الصورة أكبر من 4 ميجا. صغرها وارفعها تاني." };
  if (!kindOf(bytes))
    return { error: "النوع ده مش مقبول. ارفع jpg أو png أو webp أو avif." };
  try {
    const source = sharp(bytes, {
      limitInputPixels: MOST_PIXELS,
      animated: false,
    }).rotate();
    const { autoOrient } = await source.metadata();
    const scale = slot
      ? Math.min(
          1,
          autoOrient.width / slot.width,
          autoOrient.height / slot.height,
        )
      : 1;
    if (slot && scale < 0.5)
      return {
        error: `الصورة صغيرة على المكان ده. ارفع صورة ${slot.width} في ${slot.height} أو أكبر.`,
      };
    const fitted = slot
      ? source.resize(
          Math.round(slot.width * scale),
          Math.round(slot.height * scale),
          {
            fit: "cover",
            position: "attention",
          },
        )
      : source.resize(480, 480, { fit: "inside", withoutEnlargement: true });
    const { data, info } = await fitted
      .webp({ quality: 88 })
      .toBuffer({ resolveWithObject: true });
    return {
      name: randomBytes(16).toString("hex"),
      bytes: data,
      width: info.width,
      height: info.height,
    };
  } catch {
    return { error: "الملف مش صورة سليمة." };
  }
}
