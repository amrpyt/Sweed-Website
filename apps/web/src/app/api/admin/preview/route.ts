import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { findPiece } from "@/features/content/pieces";
import { currentPerson } from "@/features/admin/session";

/** بيفتح صفحة الملف بالمسودات، في متصفح المحرر ده بس. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const mode = await draftMode();
  if (params.has("off")) {
    mode.disable();
    redirect("/admin/content");
  }
  const person = await currentPerson().catch(() => null);
  const piece = findPiece(params.get("piece") ?? "");
  if (!person?.twoFactor || person.role === "requests" || !piece)
    return new Response(null, {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  mode.enable();
  redirect(encodeURI(piece.page));
}
