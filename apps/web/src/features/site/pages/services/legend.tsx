import type { ServicesContent } from "@content/pages/services";
import { RouteStar } from "@/features/site/art";

export function LegendSection({ c }: { c: ServicesContent["legend"] }) {
  return (
    <div className="vl">
      <p>
        <RouteStar className="st4" />
        {`${c.text} `}
        <b>{c.strong}</b>
      </p>
    </div>
  );
}
