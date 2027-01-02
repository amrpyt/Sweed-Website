import { ConvexError } from "convex/values";
import { api } from "../../../../../convex/_generated/api";
import { images, type ImageName } from "@content/images";
import { backend, currentPerson } from "@/features/admin/session";
import { MOST_BYTES, prepareImage } from "@/features/content/image-file";
import { findPiece, pieceFields } from "@/features/content/pieces";
import { serverKey } from "@/lib/backend";
import { isSameOrigin } from "@/lib/server-request";

const answer = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** رفع صورة لمكان معروف في ملف محتوى. الصورة بترجع باسمها، وبتظهر بعد الحفظ والنشر. */
export async function POST(request: Request) {
  const person = isSameOrigin(request)
    ? await currentPerson().catch(() => null)
    : null;
  if (!person?.twoFactor || person.role === "requests")
    return answer({ error: "مالكش صلاحية للخطوة دي." }, 403);
  if (
    Number(request.headers.get("content-length") ?? Infinity) >
    MOST_BYTES + 10_000
  )
    return answer({ error: "الصورة أكبر من 4 ميجا. صغرها وارفعها تاني." }, 413);

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  const piece = String(form?.get("piece") ?? "");
  const path = String(form?.get("path") ?? "");
  const field =
    findPiece(piece) &&
    pieceFields(piece).find(
      (item) =>
        item.path === path && (item.type === "image" || item.type === "blocks"),
    );
  if (!field || !(file instanceof File))
    return answer({ error: "اختار صورة." }, 400);

  const place = field.ask?.slot ?? (field.original as ImageName | "");
  const slot = place ? images[place] : undefined;
  const ready = await prepareImage(Buffer.from(await file.arrayBuffer()), slot);
  if ("error" in ready) return answer(ready, 400);
  const { name, bytes, width, height } = ready;
  try {
    await backend().fetchAuthAction(api.content.storeImage, {
      serverKey: serverKey(),
      name,
      bytes: new Uint8Array(bytes).buffer,
      width,
      height,
    });
  } catch (error) {
    const slow = error instanceof ConvexError && error.data === "slow-down";
    return answer(
      {
        error: slow
          ? "رفعت صور كتير في ساعة. استنى شوية."
          : "الصورة ما اترفعتش. جرب تاني.",
      },
      502,
    );
  }
  return answer({
    value: `media/${name}-${width}x${height}`,
    src: `/media/${name}.webp`,
  });
}
