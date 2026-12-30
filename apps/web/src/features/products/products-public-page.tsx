"use client";

import Link from "next/link";
import { useState } from "react";
import { L2CompactPageHeader, L9SplitForm, L12FilterableGallery, L13SideDrawer } from "@/components/sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { MediaBlock } from "@/components/ui/media-block";
import { type CatalogProduct, productFilters, products } from "@/content/catalog";
import { productsForm, productsGallery, productsHero } from "@/content/products-page";
import { projects } from "@/content/projects";
import { LeadForm } from "@/features/lead-form/lead-form";
import styles from "./products-public-page.module.css";

/** T14-5 القسم 8.7: معرض الشغل، 4 أقسام. */

type GalleryItem =
  | { id: string; kind: "project"; name: string; note: string; href: string }
  | { id: string; kind: "product"; name: string; note: string; product: CatalogProduct };

const items: readonly GalleryItem[] = [
  ...projects.map(
    (project) =>
      ({
        id: `pj-${project.slug}`,
        kind: "project",
        name: project.title,
        note: project.line,
        href: `/portfolio/${project.slug}`,
      }) as const,
  ),
  ...products.map(
    (product) =>
      ({
        id: product.id,
        kind: "product",
        name: product.name,
        note: product.description,
        product,
      }) as const,
  ),
];

const filterGroups = [
  {
    id: "kind",
    label: productsGallery.filterLabel,
    options: [
      { id: "all", label: productsGallery.all },
      { id: "projects", label: productsGallery.projects },
      ...productFilters.map((entry) => ({ id: entry.id, label: entry.name })),
    ],
  },
];

export function ProductsPublicPage() {
  const [open, setOpen] = useState<CatalogProduct | null>(null);

  return (
    <>
      <SiteHeader page="products" />
      <main id="main">
        {/* ——— 1 العنوان، L2، من غير حركة ——— */}
        <L2CompactPageHeader id="top" lead={productsHero.lead} title={productsHero.title} tone="panel" />

        {/* ——— 2 المعرض، L12، M7 و M10 ——— */}
        <L12FilterableGallery
          empty={productsGallery.empty}
          filterGroups={filterGroups}
          hideTitle
          id="gallery"
          items={items}
          matches={(item, selected) => {
            if (selected.kind === "all") return true;
            if (selected.kind === "projects") return item.kind === "project";
            return item.kind === "product" && item.product.filter === selected.kind;
          }}
          renderItem={(item) =>
            item.kind === "project" ? (
              <Link className={styles.card} href={item.href} prefetch={false}>
                <MediaBlock placeholder="project-media" ratio="project" />
                <h3>{item.name}</h3>
                <p className={styles.cardNote}>{item.note}</p>
                <span className={styles.cardAction}>{productsGallery.projectAction}</span>
              </Link>
            ) : (
              <button className={styles.card} onClick={() => setOpen(item.product)} type="button">
                <MediaBlock placeholder="product" ratio="project" />
                <h3>{item.name}</h3>
                <p className={styles.cardNote}>{item.note}</p>
                <span className={styles.cardAction}>{productsGallery.productAction}</span>
              </button>
            )
          }
          title={productsHero.title}
          tone="light"
        />

        {/* ——— 3 تفاصيل المنتج، L13، M9 ——— */}
        <L13SideDrawer onClose={() => setOpen(null)} open={open !== null} title={open?.name ?? ""}>
          {open ? (
            <div className={styles.drawer}>
              <p>{open.description}</p>
              <h3>{productsGallery.stepsTitle}</h3>
              <ol className={styles.steps}>
                {open.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <Link
                className={getBrandActionButtonClassName({ variant: "primary" })}
                href={`/contact?product=${open.id}`}
                prefetch={false}
              >
                <BrandActionButtonContent>{productsGallery.productAction}</BrandActionButtonContent>
              </Link>
            </div>
          ) : null}
        </L13SideDrawer>

        {/* ——— 4 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page="products" source="products-final" />}
          id="contact"
          lead={productsForm.lead}
          title={productsForm.title}
          tone="lilac"
        />
      </main>
      <SiteFooter />
    </>
  );
}
