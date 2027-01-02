import { launched } from "@content/approval";

/** علامة مؤقت. بتظهر في المراجعة بس، وعمرها ما بتظهر للجمهور. */
export function TemporaryLabel({ children }: { children: string }) {
  return launched() ? null : <span className="tmp">{children}</span>;
}
