import { address } from "./address";
import { editable } from "./editable";

/*
 * بيانات شركة سويد، مكتوبة مرة واحدة. أي صفحة محتاجة رقم أو عنوان أو لينك
 * بتقراه من هنا.
 */
const whatsappNumber = "201068274662";

export const company = editable("company", {
  name: "سويد للإستشارات وتأسيس البراندات",
  slogan: "في مستوى تاني",
  since: 2011,
  phone: "01068274662",
  phoneDisplay: "+20 106 827 4662",
  phoneUrl: "tel:+201068274662",
  whatsappUrl: `https://wa.me/${whatsappNumber}`,
  email: "info@sweed.com",
  /** يبقى true لما صاحب المشروع يأكد إن الإيميل ده شغال. وهو false الإيميل مش بيظهر في أي مكان. */
  emailConfirmed: false,
  emailUrl: "mailto:info@sweed.com",
  address,
  hours: "من السبت للخميس، 10 الصبح لـ 7 بالليل",
  profileUrl:
    "https://drive.google.com/file/d/1fPhkyPNzVbFqCoLyghcdLHIfaJFz8Xb4/view",
  /* لينك الحساب الحقيقي يتكتب في href. وهو فاضي الزرار بيقول إنه مستني اللينك. */
  social: [
    {
      name: "واتساب",
      icon: "fa-whatsapp",
      href: `https://wa.me/${whatsappNumber}`,
    },
    { name: "فيسبوك", icon: "fa-facebook-f", href: "" },
    { name: "إنستجرام", icon: "fa-instagram", href: "" },
    { name: "تيك توك", icon: "fa-tiktok", href: "" },
    { name: "لينكدإن", icon: "fa-linkedin-in", href: "" },
  ],
});

export const whatsappLink = (message: string) =>
  `${company.whatsappUrl}?text=${encodeURIComponent(message)}`;
