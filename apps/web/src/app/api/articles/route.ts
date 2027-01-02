import { fetchMutation } from "convex/nextjs";
import { z } from "zod";
import { articles } from "@content/articles";
import { api } from "../../../../convex/_generated/api";
import { publishedArticles } from "@/features/content/published";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";
import { readJsonBody } from "@/lib/request-guards";
import { isSameOrigin, visitorMark } from "@/lib/server-request";
import { isSiteLaunched } from "@/lib/site-launch";

const body = z.strictObject({
  slug: z.string().max(60),
  event: z.enum(["reads", "finished", "booking", "whatsapp"]),
});

const answer = (status: number) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store" } });

/**
 * عدة واحدة لمقال. الصفحة بتبعتها بعد موافقة الزائر بس. وقبل فتح الموقع وفي نسخ المعاينة
 * مفيش عد، عشان زيارات الفريق ما تدخلش في الأرقام.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return answer(403);
  const sent = await readJsonBody(request, 300);
  const parsed = sent.ok ? body.safeParse(sent.value) : undefined;
  if (!parsed?.success) return answer(400);
  if (
    !isBackendConnected() ||
    !isSiteLaunched() ||
    process.env.VERCEL_ENV === "preview"
  )
    return answer(204);
  const { slug, event } = parsed.data;
  try {
    const known = [
      ...articles,
      ...(await publishedArticles()).filter(({ shown }) => shown),
    ].some((article) => article.slug === slug);
    if (!known) return answer(400);
    await fetchMutation(
      api.articles.count,
      {
        serverKey: serverKey(),
        visitor: visitorMark(request.headers),
        slug,
        event,
      },
      { url: backendUrl() },
    );
    return answer(204);
  } catch {
    /* عدة ضاعت مش مشكلة عند الزائر. */
    return answer(204);
  }
}
