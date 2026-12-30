import type { Metadata } from "next";
import { CmsAdmin } from "@/features/cms";
import { isCmsConnected } from "@/features/cms/server/cms-store";
import { getSignedInEditor } from "@/features/cms/server/editor-session";

/** T14-5 N10: إدارة المحتوى. مقفولة عن جوجل، ومش بتفتح من غير حساب. */

export const metadata: Metadata = {
  title: "إدارة المحتوى - سويد",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function CmsAdminPage() {
  const editor = await getSignedInEditor();
  return <CmsAdmin connected={isCmsConnected()} editor={editor} />;
}
