import type { ReactNode } from "react";
import { bookLabel, session } from "@content/session";
import { ActionArrow } from "./art";

/** علامة إن جلسة التشخيص مجانية. بتختفي من كل مكان لما الخانة تفضى. */
export const FreeTag = () =>
  session.free ? <small className="free-tag">{session.free}</small> : null;

const labelOf = (label: ReactNode) =>
  label === bookLabel ? (
    <>
      {session.book}
      <FreeTag />
    </>
  ) : (
    label
  );

/** اللي جوه زرار سويد الموحد: الطبقة المتحركة، ومربع السهم، والكلام. */
export function ActionParts({ children }: { children: ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="brand-action-button__fill"
        data-sweed-action-fill="true"
      />
      <span className="brand-action-button__iconBox">
        <ActionArrow height="18" width="18" />
      </span>
      <span className="brand-action-button__label">{labelOf(children)}</span>
    </>
  );
}

/** نفس الزرار بأسماء الكلاسات اللي في الصفحات الداخلية. */
export function PlainActionParts({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="sweed-action-fill" />
      <span aria-hidden="true" className="sweed-action-icon">
        <ActionArrow height="18" width="18" />
      </span>
      <span className="sweed-action-label">{labelOf(children)}</span>
    </>
  );
}
