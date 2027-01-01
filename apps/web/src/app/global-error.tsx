"use client";

import { errorPage } from "@content/pages/states";
import { PlainActionParts } from "@/features/site/action-parts";
import { StatePage } from "@/features/site/pages/state";
import { SiteDocument } from "@/features/site/shell/site-document";
import "@/styles/approved/article.css";
import "@/styles/approved/extra.css";

/** أي عطل في أي صفحة بيظهر هنا، من غير ما الزائر يشوف تفاصيل تقنية. */
export default function GlobalError({ reset }: { reset: () => void }) {
  const { retry, ...page } = errorPage;
  return (
    <SiteDocument page="article">
      <StatePage {...page}>
        <button type="button" className="btn btn-primary" onClick={reset}>
          <PlainActionParts>{retry}</PlainActionParts>
        </button>
      </StatePage>
    </SiteDocument>
  );
}
