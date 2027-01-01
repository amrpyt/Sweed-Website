/** الخدمات الخارجية: إيه المطلوب لكل واحدة، وهي موصولة ولا لأ. من غير أي قيمة. */
export const env = (name: string) => process.env[name]?.trim() ?? "";
const has = (...names: string[]) => names.every((name) => env(name));

export const isEmailConnected = () => has("EMAIL_API_KEY", "EMAIL_FROM", "LEADS_NOTIFY_EMAIL");
export const isSheetConnected = () => has("SWEED_LEADS_ENDPOINT", "SWEED_LEADS_SECRET");
/** الرابط لازم يبقى مشفر، لأن فيه بيانات عملاء. */
export const isCrmConnected = () => env("CRM_BASE_URL").startsWith("https://") && env("CRM_SIGNING_SECRET").length >= 32;
const isWhatsappReady = () => has("WHATSAPP_PHONE_ID", "WHATSAPP_TOKEN", "WHATSAPP_APP_SECRET", "WHATSAPP_VERIFY_TOKEN");
/** من غير كلمة صاحب المشروع مفيش رسالة بتطلع لعميل، حتى لو كل المفاتيح موجودة. */
export const isWhatsappLive = () => isWhatsappReady() && env("WHATSAPP_LIVE").toLowerCase() === "true";

export const isBackupConnected = () =>
  has("BACKUP_BUCKET", "BACKUP_ACCESS_KEY_ID", "BACKUP_SECRET_ACCESS_KEY", "BACKUP_KEY") &&
  /^https:\/\/|^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(env("BACKUP_ENDPOINT"));

export type ServiceState = "on" | "test" | "off";
export const states = (): Record<"email" | "sheet" | "crm" | "whatsapp" | "backup", ServiceState> => ({
  email: isEmailConnected() ? "on" : "test",
  sheet: isSheetConnected() ? "on" : "off",
  crm: isCrmConnected() ? "on" : "off",
  whatsapp: isWhatsappLive() ? "on" : "test",
  backup: isBackupConnected() ? "on" : "off",
});
