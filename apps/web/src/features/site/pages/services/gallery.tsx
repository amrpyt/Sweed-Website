import type { ServicesContent } from "@content/pages/services";
import { Pic } from "@/features/site/pic";

export function GallerySection({ c }: { c: ServicesContent["gallery"] }) {
  return (
    <section className="vg" id="gallery">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="vg-m">
        <div>
          {[...c.figures, ...c.figures].map((item, i) => (
            <figure key={i}>
              <Pic image={item.image} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <p className="vg-t">
        <span className="tmp">{c.label2}</span>
      </p>
    </section>
  );
}
