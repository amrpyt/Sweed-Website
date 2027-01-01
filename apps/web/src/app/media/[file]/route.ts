import { fetchAction } from "convex/nextjs";
import { api } from "../../../../convex/_generated/api";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";

/** الصور المرفوعة من لوحة الإدارة. اسم كل صورة عشوائي وما بيتغيرش، فبتتخزن على طول. */
export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const name = /^([a-z0-9]{32})\.webp$/.exec((await params).file)?.[1];
  const bytes =
    name && isBackendConnected()
      ? await fetchAction(
          api.content.image,
          { serverKey: serverKey(), name },
          { url: backendUrl() },
        )
      : null;
  if (!bytes) return new Response(null, { status: 404 });
  return new Response(bytes, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
