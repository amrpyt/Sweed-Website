import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { images, type ImageName } from "@content/images";
import { api } from "../../../../../../convex/_generated/api";
import { ContentEditor } from "@/features/admin/content/editor";
import { labelOf } from "@/features/admin/content/field-labels";
import { Visibility } from "@/features/admin/content/visibility";
import { Versions, type Version } from "@/features/admin/content/versions";
import { when } from "@/features/admin/labels";
import { backend, requirePerson } from "@/features/admin/session";
import { AdminShell } from "@/features/admin/shell";
import { addedPiece, findPiece, pieceFields } from "@/features/content/pieces";

type Values = { path: string; value: string }[];

const short = (value: string) => (value.length > 60 ? `${value.slice(0, 60)}...` : value);

/** الفرق بين نسختين بكلام يتقري: اسم الخانة، وكانت إيه وبقت إيه. */
function changes(key: string, before: Values, after: Values) {
  const [old, now] = [before, after].map((values) => new Map(values.map(({ path, value }) => [path, value])));
  const hidden = now!.has("hidden");
  const moved = hidden === old!.has("hidden") ? [] : [hidden ? "اختفى من الموقع" : "رجع للموقع"];
  const edited = pieceFields(key).flatMap((field) => {
    const from = old!.get(field.path) ?? field.original;
    const to = now!.get(field.path) ?? field.original;
    if (from === to) return [];
    if (field.type === "blocks") return [`${field.ask!.section}: التفاصيل اتغيرت`];
    return field.type === "image" ? ["صورة اتغيرت"] : [`${labelOf(field)}: ${short(from) || "فاضي"}، بقت: ${short(to) || "فاضي"}`];
  });
  return [...moved, ...edited];
}

export default async function PiecePage({ params }: { params: Promise<{ piece: string[] }> }) {
  const person = await requirePerson("editor");
  const key = (await params).piece.join("/");
  const info = findPiece(key);
  if (!info) notFound();
  const { piece, versions } = await backend().fetchAuthQuery(api.content.piece, { key });
  const added = addedPiece(key);
  /* خدمة أو مقال لسه ما اتضافتش، أو مسودتها اتلغت قبل ما تتنشر. */
  if (added && !added.written && !piece?.draft && !piece?.version) redirect("/admin/content");
  const fields = pieceFields(key).map((field) =>
    field.type === "image" && field.original
      ? { ...field, src: images[field.original as ImageName].src as string }
      : field,
  );
  const edited = new Map((piece?.draft ?? piece?.live ?? []).map(({ path, value }) => [path, value]));
  const values = Object.fromEntries(fields.map(({ path, original }) => [path, edited.get(path) ?? original]));
  const history: Version[] = [
    ...versions.map((version, i) => ({
      version: version.version,
      by: version.by,
      when: when(version._creationTime),
      note: version.from === undefined ? "" : version.from ? `رجوع لنسخة ${version.from}` : "رجوع للأصلي",
      changes: i + 1 < versions.length || version.version === 1 ? changes(key, versions[i + 1]?.values ?? [], version.values) : [],
    })),
    /* اللي اتضاف من اللوحة مالوش كلام أصلي يرجعله. */
    ...(added && !added.written ? [] : [{ version: 0, by: "", when: "", note: "", changes: [] }]),
  ];
  const hidden = piece?.live?.some(({ path }) => path === "hidden") ?? false;
  return (
    <AdminShell person={person} active="/admin/content" title={(added && values[added.kind === "article" ? "title" : "name"]) || info.title}>
      <p>
        <Link href="/admin/content">كل الصفحات</Link>
      </p>
      {added ? (
        <Visibility piece={key} kind={added.kind} page={added.page} revision={piece?.revision ?? 0} published={Boolean(added.written || piece?.version)} hidden={hidden} />
      ) : null}
      <ContentEditor
        piece={key}
        fields={fields}
        values={values}
        revision={piece?.revision ?? 0}
        hasDraft={Boolean(piece?.draft)}
      />
      {piece?.version ? (
        <Versions piece={key} revision={piece.revision} current={piece.version} versions={history} />
      ) : null}
    </AdminShell>
  );
}
