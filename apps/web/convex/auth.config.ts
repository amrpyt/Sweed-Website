/**
 * T14-5 N10: الدخول بحساب لكل شخص، مش كلمة سر مشتركة.
 *
 * CONVEX_AUTH_DOMAIN بيتحط في متغيرات البيئة وهو عنوان مُصدِر التوكن،
 * وConvex بيجيب منه .well-known/openid-configuration لوحده.
 *
 * من غير المتغير ده ctx.auth.getUserIdentity() بيرجع null دايما، يعني
 * كل الميوتيشن بترفض، وده المطلوب: مفيش باب مفتوح من غير حساب.
 */
export default {
  providers: [
    {
      domain: process.env.CONVEX_AUTH_DOMAIN ?? "",
      applicationID: "convex",
    },
  ],
};
