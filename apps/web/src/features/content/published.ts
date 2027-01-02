import { fetchQuery } from "convex/nextjs";
import { unstable_cache } from "next/cache";
import { ENOUGH } from "@content/articles/most-read";
import { articlesIn } from "@content/new-articles";
import { offerPagesIn } from "@content/new-offer-pages";
import { servicesIn } from "@content/new-services";
import { api } from "../../../convex/_generated/api";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";
import { checked } from "./pieces";

export const CONTENT_TAG = "content";

type Saved = { key: string; values: { path: string; value: string }[] }[];

/* المنشور متخزن مع الصفحات، وبيتجدد لحظة النشر من اللوحة. والساعة احتياطي. */
export const published = unstable_cache(
  (): Promise<Saved> =>
    fetchQuery(
      api.content.published,
      { serverKey: serverKey() },
      { url: backendUrl() },
    ),
  ["content-published"],
  { tags: [CONTENT_TAG], revalidate: 3600 },
);

/** قراءات المقالات لترتيب الأكثر قراءة. بتتجدد كل ساعة. لو مش موجودة الترتيب بيفضل بالإيد. */
const reads = unstable_cache(
  () =>
    fetchQuery(
      api.articles.popular,
      {
        serverKey: serverKey(),
        from: new Date(Date.now() - ENOUGH.days * 86_400_000)
          .toISOString()
          .slice(0, 10),
      },
      { url: backendUrl() },
    ),
  ["article-reads"],
  { tags: [CONTENT_TAG], revalidate: 3600 },
);
export const publishedReads = async () =>
  isBackendConnected() ? await reads().catch(() => []) : [];

/** الخدمات الجديدة المنشورة ومعاها المخفية، للسيرفر وخريطة الموقع واللوحة. */
export const publishedServices = async () =>
  isBackendConnected() ? servicesIn(checked(await published())) : [];

/** المقالات الجديدة المنشورة ومعاها المخفية. */
export const publishedArticles = async () =>
  isBackendConnected() ? articlesIn(checked(await published())) : [];

/** صفحات الهبوط ومعاها المخفية. الصفحتين المكتوبين في الملفات موجودين حتى من غير قاعدة. */
export const publishedOfferPages = async () =>
  offerPagesIn(isBackendConnected() ? checked(await published()) : {});
