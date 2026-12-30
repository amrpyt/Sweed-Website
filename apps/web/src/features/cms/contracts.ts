import { z } from "zod";

/**
 * T14-5 N10: شكل كل نوع محتوى في لوحة الإدارة.
 *
 * الإذن خانة إجباري للمشروع والرأي: المخطط نفسه بيرفض النشر من غير
 * إذن مسجل، والسيرفر في convex/cms.ts بيرفضه تاني. التحقق مرتين عن قصد.
 */

const permissionRule = {
  message: "مينفعش ينشر من غير إذن مسجل",
  path: ["permissionGranted"],
};

export const cmsArticleSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(1, "لازم رابط"),
  title: z.string().min(1, "لازم عنوان"),
  summary: z.string().min(1, "لازم سطر تعريفي"),
  category: z.string().min(1, "لازم قسم"),
  readingTime: z.string().min(1, "لازم مدة قراية"),
  bodyJson: z.string().min(1, "لازم نص"),
  imageAlt: z.string().optional(),
  published: z.boolean(),
});

export const cmsProjectSchema = z
  .object({
    id: z.string().optional(),
    slug: z.string().min(1, "لازم رابط"),
    name: z.string().min(1, "لازم اسم"),
    sector: z.string().min(1, "لازم مجال"),
    story: z.string().min(1, "لازم حكاية"),
    problem: z.string().min(1, "لازم مشكلة"),
    result: z.string().min(1, "لازم نتيجة"),
    imageAlt: z.string().optional(),
    permissionGranted: z.boolean(),
    permissionNote: z.string().optional(),
    published: z.boolean(),
  })
  .refine((value) => !value.published || value.permissionGranted, permissionRule);

export const cmsReviewSchema = z
  .object({
    id: z.string().optional(),
    text: z.string().min(1, "لازم نص الرأي"),
    name: z.string().min(1, "لازم اسم"),
    activity: z.string().min(1, "لازم نشاط"),
    permissionGranted: z.boolean(),
    approvedOn: z.string().min(1, "لازم تاريخ الموافقة"),
    published: z.boolean(),
  })
  .refine((value) => !value.published || value.permissionGranted, permissionRule);

export const cmsTeamSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "لازم اسم"),
  role: z.string().min(1, "لازم دور"),
  initials: z.string().min(1, "لازم حرفين"),
  order: z.number().int().min(0),
  published: z.boolean(),
});

export const cmsImageSchema = z.object({
  storageId: z.string().min(1),
  /** وصف عربي إجباري، فمفيش صورة من غير alt. */
  alt: z.string().min(1, "لازم وصف عربي للصورة"),
  usage: z.string().min(1, "لازم تقول الصورة هتتحط في أنهي مكان"),
});

export type CmsArticle = z.infer<typeof cmsArticleSchema>;
export type CmsProject = z.infer<typeof cmsProjectSchema>;
export type CmsReview = z.infer<typeof cmsReviewSchema>;
export type CmsTeamMember = z.infer<typeof cmsTeamSchema>;
export type CmsImage = z.infer<typeof cmsImageSchema>;

export const cmsKinds = ["article", "project", "review", "team"] as const;
export type CmsKind = (typeof cmsKinds)[number];

export const cmsKindLabels: Readonly<Record<CmsKind, string>> = {
  article: "مقال",
  project: "مشروع",
  review: "رأي عميل",
  team: "عضو فريق",
};

/** النوعين اللي الإذن فيهم إجباري قبل النشر. */
export const kindsNeedingPermission: readonly CmsKind[] = ["project", "review"];
