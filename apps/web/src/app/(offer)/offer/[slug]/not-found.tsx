import { company } from "@content/company";
import { offerPage } from "@content/pages/offer-page";
import { notFoundPage } from "@content/pages/states";
import { OfferMessage } from "@/features/site/pages/offer-page/message";

/** لينك عرض مش موجود أو اتخفى. الإعلان القديم ممكن يفضل يجيب ناس، فقدامهم واتساب على طول. */
export default function NotFound() {
  return (
    <OfferMessage
      title={notFoundPage.title[0]}
      highlight={notFoundPage.title[1]}
      text={offerPage.over.text}
      whatsapp={company.whatsappUrl}
    />
  );
}
