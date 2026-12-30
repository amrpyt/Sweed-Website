/**
 * Launch gate for the public site.
 *
 * The site stays closed to search engines until `SITE_LAUNCHED` is explicitly
 * set to `true`. Any other value, including a missing variable, keeps it closed.
 */
export const SITE_LAUNCH_ENV_KEY = "SITE_LAUNCHED";

export function isSiteLaunched(value: string | undefined = process.env.SITE_LAUNCHED): boolean {
  return value?.trim().toLowerCase() === "true";
}
