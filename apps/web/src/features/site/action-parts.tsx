import type { ReactNode } from "react";
import { ActionArrow } from "./art";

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
      <span className="brand-action-button__label">{children}</span>
    </>
  );
}
