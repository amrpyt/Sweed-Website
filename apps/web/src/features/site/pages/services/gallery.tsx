import { isHidden } from "@content/temporary";
import { TemporaryLabel } from "@/features/site/temporary";
import type { ServicesContent } from "@content/pages/services";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

export function GallerySection({ c }: { c: ServicesContent["gallery"] }) {
  if (isHidden("servicesGallery")) return null;
  return (
    <section className="vg" id="gallery">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="vg-m" {...swipe}>
        <div>
          {[...c.figures, ...c.figures].map((item, i) => (
            <figure key={i}>
              <Pic image={item.image} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <p className="vg-t">
        <TemporaryLabel>{c.label2}</TemporaryLabel>
      </p>
    </section>
  );
}
