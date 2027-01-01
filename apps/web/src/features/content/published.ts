import { fetchQuery } from "convex/nextjs";
import { unstable_cache } from "next/cache";
import { articlesIn } from "@content/new-articles";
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

/** الخدمات الجديدة المنشورة ومعاها المخفية، للسيرفر وخريطة الموقع واللوحة. */
export const publishedServices = async () =>
  isBackendConnected() ? servicesIn(checked(await published())) : [];

/** المقالات الجديدة المنشورة ومعاها المخفية. */
export const publishedArticles = async () =>
  isBackendConnected() ? articlesIn(checked(await published())) : [];
