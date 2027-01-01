import "server-only";
import { JsonLd } from "@/features/site/json-ld";
import { fetchQuery } from "convex/nextjs";
import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { cache, type ComponentType } from "react";
import { applyEdits, type AllEdits } from "@content/editable";
import { api } from "../../../convex/_generated/api";
import { backend } from "@/features/admin/session";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";
import { checked } from "./pieces";

export const CONTENT_TAG = "content";

type Saved = { key: string; values: { path: string; value: string }[] }[];

/* المنشور متخزن مع الصفحات، وبيتجدد لحظة النشر من اللوحة. والساعة احتياطي. */
const published = unstable_cache(
  (): Promise<Saved> =>
    fetchQuery(
      api.content.published,
      { serverKey: serverKey() },
      { url: backendUrl() },
    ),
  ["content-published"],
  { tags: [CONTENT_TAG], revalidate: 3600 },
);

async function read(): Promise<AllEdits> {
  if (!isBackendConnected()) return {};
  if ((await draftMode()).isEnabled) {
    /* المعاينة للمحرر الداخل بس. غير كده المنشور هو اللي بيظهر. */
    const drafts = await backend()
      .fetchAuthQuery(api.content.drafts, {})
      .catch(() => null);
    if (drafts) return checked(drafts);
  }
  try {
    return checked(await published());
  } catch (error) {
    /*
     * النسخة المتخزنة من الصفحة بتفضل زي ما هي. والبناء بيقف، لأنه لو كمل كان هيرجع كلام
     * الملفات مكان اللي اتنشر من اللوحة.
     */
    throw new Error(
      "قاعدة المحتوى موصولة ومش بترد. اتأكد إن convex deploy اتعمل وإن SITE_SERVER_KEY واحد في الناحيتين.",
      {
        cause: error,
      },
    );
  }
}

/** أول سطر في أي صفحة أو قالب بيقرا محتوى. بيتنفذ مرة واحدة في الطلب. */
export const loadContent = cache(async () => applyEdits(await read()));

/** صفحة بآخر محتوى منشور، ومعاها البيانات المنظمة لجوجل لو ليها. */
export const withContent = <P extends object>(
  Page: ComponentType<P>,
  structured?: () => object[],
) =>
  async function ContentPage(props: P) {
    await loadContent();
    return (
      <>
        <Page {...props} />
        {structured ? <JsonLd items={structured()} /> : null}
      </>
    );
  };
