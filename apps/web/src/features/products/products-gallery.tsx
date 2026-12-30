"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getCatalog, productFilters, type ProductFilterId } from "@/content/catalog";
import { projects } from "@/content/projects";
import styles from "./products-page.module.css";

type GalleryFilter = "all" | "projects" | ProductFilterId;

/**
 * §8.7 القسم 2 و3: المعرض بفلتر واحد، وتفاصيل المنتج بتتفتح من الكارت نفسه.
 */
export function ProductsGallery() {
  const catalog = getCatalog();
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [openProduct, setOpenProduct] = useState<string | null>(null);

  const filters = useMemo(
    () => [
      { id: "all" as const, name: "الكل" },
      { id: "projects" as const, name: "مشروعات" },
      ...productFilters,
    ],
    [],
  );

  const visibleProjects = filter === "all" || filter === "projects" ? projects : [];
  const visibleProducts =
    filter === "projects" ? [] : catalog.products.filter((product) => filter === "all" || product.filter === filter);

  return (
    <>
      <div className={styles.filters} role="group" aria-label="فلتر المعرض">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item.id}
            className={styles.filterButton}
            key={item.id}
            onClick={() => setFilter(item.id)}
            type="button"
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {visibleProjects.map((project) => (
          <article className={styles.projectCard} key={project.slug}>
            {/* §10: الصور الرسمية لسه جاية. */}
            <div className={styles.media} data-placeholder="project-media" aria-hidden="true" />
            <div className={styles.cardBody}>
              <p className={styles.cardMeta}>{project.group}</p>
              <h3 data-placeholder={project.placeholder ? "project-name" : undefined}>{project.title}</h3>
              <p className={styles.cardLine}>{project.line}</p>
              {/* القسم 8.5: صفحة كل مشروع بقت موجودة. */}
              <Link className={styles.cardAction} href={`/portfolio/${project.slug}`} prefetch={false}>
                شوف المشروع
              </Link>
            </div>
          </article>
        ))}

        {visibleProducts.map((product) => {
          const isOpen = openProduct === product.id;

          return (
            <article className={styles.productCard} key={product.id}>
              <div className={styles.media} data-placeholder="project-media" aria-hidden="true" />
              <div className={styles.cardBody}>
                <h3>{product.name}</h3>
                <p className={styles.cardLine}>{product.description}</p>

                <button
                  aria-expanded={isOpen}
                  className={styles.detailsToggle}
                  onClick={() => setOpenProduct(isOpen ? null : product.id)}
                  type="button"
                >
                  التفاصيل
                </button>

                {isOpen ? (
                  <ol className={styles.steps}>
                    {product.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                ) : null}

                <a className={styles.cardAction} href="#products-form">
                  اطلب الخدمة
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
