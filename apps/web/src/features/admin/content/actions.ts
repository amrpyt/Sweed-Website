"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { parsed, wrongValue } from "@content/fields";
import {
  articleKey,
  newArticleFields,
  today,
  unfinishedArticle,
  wrongArticleSlug,
} from "@content/new-articles";
import {
  copyOfOffer,
  nextCode,
  offerPageFields,
  offerPageKey,
  offerPageSlug,
  unfinishedOffer,
  writtenOffers,
  wrongOfferSlug,
} from "@content/new-offer-pages";
import {
  newServiceFields,
  serviceKey,
  unfinished,
  wrongSlug,
} from "@content/new-services";
import { api } from "../../../../convex/_generated/api";
import { CONTENT_TAG } from "@/features/content/published";
import { addedPiece, findPiece, pieceFields } from "@/features/content/pieces";
import { attempt } from "../attempt";
import { backend } from "../session";

type Values = Record<string, string>;
export type Saved = {
  ok?: string;
  error?: string;
  wrong?: Record<string, string>;
  revision?: number;
};

const pathOf = (key: string) => `/admin/content/${key}`;
/** كل صفحات الموقع بتتبني من جديد مع أول زيارة، لأن نفس الكلام بيظهر في أكتر من صفحة. */
function refreshSite() {
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

/** المسودة كلها: كل خانة مختلفة عن الكلام اللي في الملف. */
export async function saveDraft(
  key: string,
  revision: number,
  values: Values,
): Promise<Saved> {
  return attempt<Saved>(async () => {
    if (!findPiece(key)) return { error: "الملف ده مش موجود." };
    const wrong: Record<string, string> = {};
    const changed: { path: string; value: string }[] = [];
    for (const field of pieceFields(key)) {
      const value = values[field.path];
      if (typeof value !== "string" || value.trim() === field.original)
        continue;
      const reason = wrongValue(field, value.trim());
      if (reason) wrong[field.path] = reason;
      else changed.push({ path: field.path, value: value.trim() });
    }
    if (Object.keys(wrong).length)
      return { error: "في خانات محتاجة تتصلح قبل الحفظ.", wrong };
    const next = await backend().fetchAuthMutation(api.content.saveDraft, {
      key,
      values: changed,
      revision,
    });
    revalidatePath(pathOf(key));
    return { ok: "المسودة اتحفظت. الزوار لسه شايفين القديم.", revision: next };
  });
}

const written = (form: FormData) => ({
  name: String(form.get("name") ?? "").trim(),
  slug: String(form.get("slug") ?? "")
    .trim()
    .toLowerCase(),
});

/** بيضيف الخدمة مسودة باسمها ولينكها، ويفتح صفحتها في اللوحة. */
export async function createService(_: Saved, form: FormData): Promise<Saved> {
  const { name, slug } = written(form);
  const answer = await attempt<Saved>(async () => {
    const error =
      (name ? undefined : "اكتب اسم الخدمة.") ??
      wrongValue(newServiceFields[0]!, name) ??
      wrongSlug(slug);
    if (error) return { error };
    await backend().fetchAuthMutation(api.content.createService, {
      slug,
      name,
    });
    return {};
  });
  return answer.error ? answer : redirect(pathOf(serviceKey(slug)));
}

/** بيضيف المقال مسودة بعنوانه ولينكه، ويفتح صفحته في اللوحة. */
export async function createArticle(_: Saved, form: FormData): Promise<Saved> {
  const { name, slug } = written(form);
  const answer = await attempt<Saved>(async () => {
    const error =
      (name ? undefined : "اكتب عنوان المقال.") ??
      wrongValue(newArticleFields[0]!, name) ??
      wrongArticleSlug(slug);
    if (error) return { error };
    await backend().fetchAuthMutation(api.content.createArticle, {
      slug,
      title: name,
    });
    return {};
  });
  return answer.error ? answer : redirect(pathOf(articleKey(slug)));
}

/**
 * صفحة هبوط جديدة بكلام عرض موجود، عشان يتغير فيها البيانات بس. السعر والميعاد والآراء
 * ما بيتنسخوش، والكود بيتكتب لوحده.
 */
export async function createOffer(_: Saved, form: FormData): Promise<Saved> {
  const { name, slug } = written(form);
  const from = String(form.get("from") ?? "");
  const answer = await attempt<Saved>(async () => {
    const error =
      (name ? undefined : "اكتب اسم العرض.") ??
      wrongValue(offerPageFields[0]!, name) ??
      wrongOfferSlug(slug);
    if (error) return { error };
    const drafts = await backend().fetchAuthQuery(api.content.drafts, {});
    const all: Record<string, Values> = { ...writtenOffers };
    for (const { key, values } of drafts) {
      const offer = offerPageSlug(key);
      if (!offer) continue;
      const edited = values.map(({ path, value }) => [path, value] as const);
      all[offer] = { ...all[offer], ...Object.fromEntries(edited) };
    }
    const code = nextCode(
      Object.values(all).map((values) => values.code ?? ""),
    );
    await backend().fetchAuthMutation(api.content.createOffer, {
      slug,
      values: copyOfOffer(all[from] ?? {}, name, code),
    });
    return {};
  });
  return answer.error ? answer : redirect(pathOf(offerPageKey(slug)));
}

/** اللي ناقص في مسودة الخدمة أو المقال أو صفحة الهبوط. */
async function missing(key: string): Promise<Record<string, string>> {
  const kind = addedPiece(key)?.kind;
  if (!kind) return {};
  const { piece } = await backend().fetchAuthQuery(api.content.piece, { key });
  const values = Object.fromEntries(
    (piece?.draft ?? []).map(({ path, value }) => [path, value]),
  );
  if (kind === "article") return unfinishedArticle(values);
  if (kind === "offer") {
    const slug = offerPageSlug(key)!;
    const whole: Record<string, unknown> = { ...writtenOffers[slug] };
    for (const field of pieceFields(key))
      if (values[field.path] !== undefined)
        whole[field.path] = parsed(field, values[field.path]!);
    return unfinishedOffer(whole);
  }
  const rows = await backend().fetchAuthQuery(api.content.list, {});
  const others = rows.flatMap((row) =>
    row.key !== key && addedPiece(row.key)?.kind === "service" && row.name
      ? [row.name]
      : [],
  );
  return unfinished(values, others);
}

export async function setHidden(
  key: string,
  revision: number,
  hidden: boolean,
): Promise<Saved> {
  return attempt<Saved>(async () => {
    await backend().fetchAuthMutation(api.content.setHidden, {
      key,
      revision,
      hidden,
    });
    refreshSite();
    return {};
  });
}

export async function publish(key: string, revision: number): Promise<Saved> {
  return attempt<Saved>(async () => {
    const wrong = await missing(key);
    if (Object.keys(wrong).length)
      return { error: "المسودة محفوظة، بس في حاجات ناقصة قبل النشر.", wrong };
    await backend().fetchAuthMutation(api.content.publish, {
      key,
      revision,
      /* المقال اللي مالوش تاريخ بياخد يوم النشر، ويفضل عليه. */
      day: addedPiece(key)?.kind === "article" ? today() : undefined,
    });
    refreshSite();
    return { ok: "اتنشر على الموقع." };
  });
}

export async function discardDraft(
  key: string,
  revision: number,
): Promise<Saved> {
  return attempt<Saved>(async () => {
    await backend().fetchAuthMutation(api.content.discardDraft, {
      key,
      revision,
    });
    revalidatePath(pathOf(key));
    return { ok: "المسودة اتلغت." };
  });
}

export async function restore(
  key: string,
  revision: number,
  version: number,
): Promise<Saved> {
  return attempt<Saved>(async () => {
    await backend().fetchAuthMutation(api.content.restore, {
      key,
      revision,
      version,
    });
    refreshSite();
    return { ok: "النسخة رجعت على الموقع." };
  });
}
