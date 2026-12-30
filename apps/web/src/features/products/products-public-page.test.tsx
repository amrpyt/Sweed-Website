import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { productFilters, products } from "@/content/catalog";
import { productsForm, productsGallery, productsHero } from "@/content/products-page";
import { projects } from "@/content/projects";
import { ProductsPublicPage } from "./products-public-page";

/** T14-5 القسم 8.7: معرض الشغل، 4 أقسام. */

const markup = renderToStaticMarkup(<ProductsPublicPage />);

describe("products page, section 8.7", () => {
  test("ships the four sections in the brief's order", () => {
    const order = ["top", "gallery", "contact"];
    let cursor = -1;
    for (const id of order) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes the headings exactly as the brief does", () => {
    expect(productsHero.title).toBe("كل حاجة عملناها أو نقدر نعملهالك");
    expect(productsHero.lead).toBe("لف براحتك، ولما حاجة تعجبك دوس عليها واطلب زيها");
    expect(productsForm.title).toBe("عايز زي حاجة شفتها؟");
    expect(productsForm.lead).toBe("قولنا على اسمها والمقاس والكمية لو عارفهم");
    for (const copy of [productsHero.title, productsHero.lead, productsForm.title, productsForm.lead]) {
      expect(markup).toContain(copy);
    }
  });

  test("offers the eight filters the brief lists", () => {
    expect(markup).toContain(productsGallery.all);
    expect(markup).toContain(productsGallery.projects);
    expect(productFilters.map((entry) => entry.name)).toEqual([
      "لوحات وواجهات",
      "حروف مضيئة",
      "مطبوعات",
      "هدايا",
      "معارض",
      "عربيات",
    ]);
    for (const entry of productFilters) expect(markup).toContain(entry.name);
  });

  test("shows the projects and all 35 products, each with its own button", () => {
    expect(products).toHaveLength(35);
    for (const product of products) expect(markup).toContain(product.name);
    for (const project of projects) expect(markup).toContain(project.title);
    expect([...markup.matchAll(/شوف المشروع/g)]).toHaveLength(projects.length);
    expect([...markup.matchAll(/اطلب الخدمة/g)]).toHaveLength(products.length);
  });

  test("spreads the products across the filters the way the brief says", () => {
    const byFilter = (id: string) => products.filter((entry) => entry.filter === id).map((entry) => entry.id);
    /* مجموعة 1 لوحات، ومعاها اللافتات الداخلية والأعلام وشاشات LED */
    expect(byFilter("signs")).toEqual(["PR01", "PR02", "PR03", "PR04", "PR06", "PR09", "PR10", "PR33"]);
    expect(byFilter("letters")).toEqual(["PR13", "PR14", "PR15", "PR16", "PR17", "PR18", "PR19"]);
    expect(byFilter("gifts")).toEqual(["PR07", "PR08", "PR20", "PR21", "PR22", "PR23", "PR24"]);
    expect(byFilter("print")).toEqual(["PR25", "PR26", "PR27", "PR28", "PR29", "PR30", "PR31", "PR32"]);
    expect(byFilter("exhibitions")).toEqual(["PR05", "PR11", "PR12", "PR35"]);
    expect(byFilter("vehicles")).toEqual(["PR34"]);
  });

  test("drops the old packages, prices and offers", () => {
    for (const gone of ["خصم", "الأكثر مبيعا", "قوالب جاهزة", "لفترة محدودة", "جنيه", "ج.م"]) {
      expect(markup).not.toContain(gone);
    }
  });
});
