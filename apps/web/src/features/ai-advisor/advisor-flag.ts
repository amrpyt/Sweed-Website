/**
 * The visitor-facing AI advisor is switched off. The feature code stays in the
 * repository behind this flag; nothing renders or answers until `ADVISOR_ENABLED`
 * is explicitly set to `true` on the server.
 */
export function isAdvisorEnabled(value: string | undefined = process.env.ADVISOR_ENABLED): boolean {
  return value?.trim().toLowerCase() === "true";
}
