import { editable } from "./editable";
import { launched } from "./approval";

/*
 * فريق سويد. pending هي علامة المؤقت اللي فوق الصورة. اللي اسمه لسه مؤقت
 * ما بيظهرش للجمهور، واللي صورته بس مؤقتة بيظهر من غير العلامة.
 */
type Member = {
  name: string;
  role: string;
  text: string;
  image: { file: string; alt: string };
  pending?: string;
};

const NO_NAME = "الاسم هنا";

const members: Member[] = editable("team", [
  {
    image: {
      file: "about-03",
      alt: "محمد سويد، المؤسس ورئيس مجلس الإدارة",
    },
    name: "محمد سويد",
    role: "المؤسس ورئيس مجلس الإدارة",
    text: "بيحضر معاك التشخيص، ويعتمد خطة مشروعك بنفسه.",
  },
  {
    image: { file: "about-04", alt: "" },
    pending: "صورة مؤقتة",
    name: "مصطفى سويد",
    role: "مسؤول الدعاية والإعلان والتركيبات",
    text: "بيتابع لوحاتك ومطبوعاتك من التصميم لحد التركيب.",
  },
  {
    image: { file: "about-05", alt: "" },
    pending: "صورة مؤقتة",
    name: "محمود سويد",
    role: "مسؤول التسويق الإلكتروني",
    text: "بيدير صفحاتك ومحتواك، ويتابع معاك كل اللي بيتنشر.",
  },
  {
    image: { file: "about-06", alt: "" },
    pending: "صورة مؤقتة",
    name: "أحمد شعلان",
    role: "متخصص الإعلانات الممولة",
    text: "بيشغل حملاتك، ويقولك كل أسبوع جابت إيه.",
  },
  {
    image: { file: "about-07", alt: "" },
    pending: "مؤقت",
    name: "الاسم هنا",
    role: "استشاري سويد",
    text: "بيكتب خطة مشروعك، ويشرحهالك لحد ما تبقى واضحة.",
  },
  {
    image: { file: "about-08", alt: "" },
    pending: "مؤقت",
    name: "الاسم هنا",
    role: "مصمم الهوية والمحتوى",
    text: "بيحول فكرتك لشكل ثابت في كل مكان.",
  },
]);

export const team = (): Member[] =>
  launched()
    ? members
        .filter((member) => member.name !== NO_NAME)
        .map((member) => ({ ...member, pending: undefined }))
    : members;
