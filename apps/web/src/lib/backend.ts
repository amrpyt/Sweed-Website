/**
 * عنوان قاعدة البيانات. من غيره الموقع بيفتح من الملفات عادي، والفورم بيقول إن الطلب
 * ما وصلش، ولوحة الإدارة بتبقى 404.
 */
export const backendUrl = () => process.env.NEXT_PUBLIC_CONVEX_URL?.trim() ?? "";

/** عنوان مسارات الدخول على Convex، وبينتهي بـ convex.site. */
export const backendSiteUrl = () => process.env.NEXT_PUBLIC_CONVEX_SITE_URL?.trim() ?? "";

/** المفتاح اللي بيثبت للقاعدة إن الطلب جاي من سيرفر الموقع مش من متصفح. */
export const serverKey = () => process.env.SITE_SERVER_KEY?.trim() ?? "";

export const isBackendConnected = () => Boolean(backendUrl() && backendSiteUrl() && serverKey());
