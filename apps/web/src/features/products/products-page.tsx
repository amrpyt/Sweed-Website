import { LeadFormSection } from "@/features/lead-form";
import { PublicPageShell } from "@/features/public-site/pages/public-page-shell";
import { ProductsGallery } from "./products-gallery";
import styles from "./products-page.module.css";

/**
 * §8.7: معرض الشغل. الصفحة فاضلة على رابطها /products، والباقات القديمة
 * والأسعار والخصم والقوالب الجاهزة وعروض الفترة المحدودة والأكثر مبيعا
 * كلهم اتشالوا.
 */
export function ProductsPage() {
  return (
    <PublicPageShell page="products" sectionIds={["products-gallery", "products-form"]}>
      <main className={styles.page} id="main-content">
        <section className={styles.head}>
          <div className={styles.headInner}>
            <h1>كل حاجة عملناها أو نقدر نعملهالك</h1>
            <p>لف براحتك، ولما حاجة تعجبك دوس عليها واطلب زيها</p>
          </div>
        </section>

        <section className={styles.gallery} id="products-gallery">
          <div className={styles.galleryInner}>
            <ProductsGallery />
          </div>
        </section>

        <LeadFormSection
          id="products-form"
          lead="قولنا على اسمها والمقاس والكمية لو عارفهم"
          page="/products"
          source="products-cta"
          title="عايز زي حاجة شفتها؟"
          tone="surface"
        />
      </main>
    </PublicPageShell>
  );
}
