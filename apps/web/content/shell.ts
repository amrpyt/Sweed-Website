import { editable } from "./editable";
import { company, whatsappLink } from "./company";

/* الهيدر والفوتر وزراير المحادثة، مشتركين في كل الصفحات. */
export const shell = editable("shell", {
  skip: "تخطي إلى المحتوى",
  readingProgress: "تقدم قراءة الصفحة",
  header: {
    navLabel: "القائمة الرئيسية",
    logoLabel: "SWEED الرئيسية",
    openMenu: "فتح القائمة الرئيسية",
    closeMenu: "إغلاق قائمة التنقل",
    welcome: "أهلا بيك في سويد",
    welcomeHint: "اختار الصفحة أو كلمنا على طول",
    brand: "SWEED",
    nav: [
      { page: "home", href: "/", label: "الرئيسية" },
      { page: "about", href: "/about", label: "من نحن" },
      { page: "services", href: "/services", label: "خدماتنا" },
      { page: "portfolio", href: "/portfolio", label: "أعمالنا" },
      { page: "offers", href: "/offers", label: "العروض" },
      { page: "articles", href: "/articles", label: "المقالات" },
      { page: "contact", href: "/contact", label: "اتصل بنا" },
    ],
    contactLabel: "وسائل التواصل السريع",
    contactTitle: "كلمنا أو تابعنا",
    contacts: [
      {
        href: company.whatsappUrl,
        label: "واتساب",
        ariaLabel: "تواصل عبر واتساب",
        icon: "fab fa-whatsapp",
      },
      {
        href: company.phoneUrl,
        label: "اتصال",
        ariaLabel: "اتصل بسويد",
        icon: "fas fa-phone",
      },
      ...(company.emailConfirmed
        ? [
            {
              href: company.emailUrl,
              label: "بريد",
              ariaLabel: "راسل سويد بالبريد الإلكتروني",
              icon: "fas fa-envelope",
            },
          ]
        : []),
    ],
    profile: "بروفايل الشركة",
    profileLabel: "افتح بروفايل شركة سويد، الكتالوج التعريفي الرسمي",
  },
  footer: {
    promise: "نحدد لك الاتجاه",
    promiseStrong: "ونلتزم معك بالوصول",
    brand: "SWEED",
    about:
      "سويد للإستشارات وتأسيس البراندات. بنفهم مشروعك ونبني البراند ونسوق معاك، من 2011.",
    whatsapp: "كلمنا على واتساب",
    whatsappUrl: whatsappLink("أهلا SWEED، أريد استشارة لمشروعي"),
    groups: [
      {
        ariaLabel: "روابط سريعة",
        title: "صفحات الموقع",
        links: [
          { href: "/", label: "الرئيسية" },
          { href: "/about", label: "من نحن" },
          { href: "/services", label: "خدماتنا" },
          { href: "/portfolio", label: "أعمالنا" },
          { href: "/offers", label: "العروض" },
          { href: "/articles", label: "المقالات" },
        ],
      },
      {
        ariaLabel: "خدمات SWEED",
        title: "خدماتنا",
        links: [
          { href: "/services/diagnosis", label: "جلسة التشخيص" },
          { href: "/services/consulting", label: "الاستشارات وتطوير الأعمال" },
          { href: "/services/branding", label: "تأسيس البراندات" },
          { href: "/services/identity", label: "الهوية البصرية" },
          { href: "/services/digital-marketing", label: "التسويق الشهري" },
          { href: "/services/media", label: "المحتوى والفيديو" },
          {
            href: "/services/advertising",
            label: "الدعاية واللوحات والمطبوعات",
          },
          { href: "/services/software-development", label: "البرمجة" },
        ],
      },
    ],
    contactTitle: "كلمنا",
    contactPage: "صفحة اتصل بنا",
    rights: "سويد للإستشارات وتأسيس البراندات. كل الحقوق محفوظة.",
    legalLabel: "روابط قانونية",
    legal: [
      { href: "/privacy", label: "سياسة الخصوصية" },
      { href: "/terms", label: "شروط الاستخدام" },
    ],
    wordmarkLabel: "SWEED - الرئيسية",
  },
  /* شريط القياس. بيظهر بس لما خدمة قياس تتوصل. recording بيتزاد لما Clarity يتوصل، ومحتاج مراجعة المحامي. */
  consent: {
    label: "الموافقة على القياس",
    text: "عايزين نعرف الناس بتوصلنا منين. مش بنبعت اسمك ولا رقمك ولا اللي كتبته.",
    recording: "وبنسجل حركة التصفح، واللي بتكتبه بيبقى متغطي.",
    yes: "موافق",
    no: "مش موافق",
    change: "إعدادات القياس",
  },
  videoPending: "الفيديو لسه بيتجهز",
  social: {
    groupLabel: "حسابات سويد",
    on: "سويد على",
    pending: "الزرار جاهز، ومستني لينك الحساب",
  },
  dock: {
    label: "اسأل سويد وواتساب",
    ask: "اسأل سويد",
    whatsapp: "واتساب",
    whatsappLabel: "كلمنا على واتساب",
    about: "مساعد آلي بيجاوب من معلومات سويد",
    close: "اقفل",
    placeholder: "اكتب سؤالك هنا",
    inputLabel: "اكتب سؤالك",
    send: "ابعت السؤال",
    typing: "بيكتب",
    human: "كلم حد من الفريق على واتساب",
    fromSite: "أهلا سويد، بكلمكم من الموقع",
    fromPage: "أهلا سويد، بكلمكم من صفحة",
    asked: "أهلا سويد، سألت على الموقع:",
  },
  toTop: "العودة للأعلى",
});
