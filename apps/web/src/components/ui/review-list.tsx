import { getPlaceholder } from "@/content/placeholders";
import { placeholderCounts } from "@/content/placeholders";
import { reviews } from "@/content/reviews";

/**
 * T14-5 N8: آراء العملاء. لو content/reviews.ts فيه آراء بتتعرض، ولو
 * فاضي بيتعرض الكلام المؤقت من القسم 10 وعليه data-placeholder، فيختفي
 * لوحده أول ما ينزل رأي حقيقي.
 */
export function ReviewList({ className }: { className?: string }) {
  if (reviews.length > 0) {
    return (
      <>
        {reviews.map((review) => (
          <div className={className} key={review.id}>
            <blockquote>{review.text}</blockquote>
            <footer>
              <span>{review.name}</span>
              {". "}
              <span>{review.activity}</span>
            </footer>
          </div>
        ))}
      </>
    );
  }

  return (
    <>
      {Array.from({ length: placeholderCounts.testimonials }, (_unused, index) => (
        <div className={className} key={`testimonial-${index}`}>
          {/* القسم 10 بند 3: الرأي كلام مؤقت لحد موافقة صاحبه */}
          <blockquote data-placeholder="testimonial-quote">{getPlaceholder("testimonial-quote")}</blockquote>
          <footer>
            <span data-placeholder="testimonial-name">{getPlaceholder("testimonial-name")}</span>
            {". "}
            <span data-placeholder="testimonial-activity">{getPlaceholder("testimonial-activity")}</span>
          </footer>
        </div>
      ))}
    </>
  );
}
