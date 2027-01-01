"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { wrongValue } from "@content/fields";
import {
  newServiceFields,
  serviceKey,
  slugOf,
  unfinished,
  wrongSlug,
} from "@content/new-services";
import { api } from "../../../../convex/_generated/api";
import { CONTENT_TAG } from "@/features/content/published";
import { findPiece, pieceFields } from "@/features/content/pieces";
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

/** بيضيف الخدمة مسودة باسمها ولينكها، ويفتح صفحتها في اللوحة. */
export async function createService(_: Saved, form: FormData): Promise<Saved> {
  const name = String(form.get("name") ?? "").trim();
  const slug = String(form.get("slug") ?? "")
    .trim()
    .toLowerCase();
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

/** اللي ناقص في مسودة الخدمة الجديدة. */
async function missing(key: string): Promise<Record<string, string>> {
  const { piece } = await backend().fetchAuthQuery(api.content.piece, { key });
  const rows = await backend().fetchAuthQuery(api.content.list, {});
  const others = rows.flatMap((row) =>
    row.key !== key && row.name ? [row.name] : [],
  );
  const values = (piece?.draft ?? []).map(({ path, value }) => [path, value]);
  return unfinished(Object.fromEntries(values), others);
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
    const wrong = slugOf(key) ? await missing(key) : {};
    if (Object.keys(wrong).length)
      return { error: "المسودة محفوظة، بس في حاجات ناقصة قبل النشر.", wrong };
    await backend().fetchAuthMutation(api.content.publish, { key, revision });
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
