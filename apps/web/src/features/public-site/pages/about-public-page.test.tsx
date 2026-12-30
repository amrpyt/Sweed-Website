import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { aboutClients, aboutForm, aboutHero, aboutPromise, aboutStory, aboutTeam } from "@/content/about-page";
import { placeholderCounts } from "@/content/placeholders";
import { team } from "@/content/team";
import { AboutPublicPage } from "./about-public-page";

/** T14-5 القسم 8.4: من نحن، 7 أقسام بدل 14. */

const markup = renderToStaticMarkup(<AboutPublicPage />);

describe("about page, section 8.4", () => {
  test("ships the seven sections in the brief's order, no more", () => {
    const order = ["top", "story", "process", "promise", "team", "clients", "contact"];
    let cursor = -1;
    for (const id of order) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes the hero and the story exactly as the brief does", () => {
    expect(aboutHero.title).toBe("قبل ما نبيعلك حاجة، بنسألك إيه اللي تاعبك");
    expect(aboutHero.lead).toBe("إحنا سويد، شغالين مع أصحاب المشاريع من 2011.");
    expect(aboutHero.blockSurface).toBe("#ddd3ef");
    expect(aboutStory.title).toBe("بدأنا من الدعاية، وبقينا نبدأ من المشكلة");
    expect(aboutStory.body).toBe(
      "بدأنا في 2011 شركة دعاية وإعلان. ومن الشغل في السوق عرفنا إن التصميم الحلو لوحده مش بيبيع. ومن 2018 بقينا نقعد مع صاحب المشروع الأول، نفهم المشكلة، وبعدها نعمل البراند والتسويق والدعاية.",
    );
    expect(aboutStory.stations.map((station) => `${station.year} ${station.label}`)).toEqual([
      "2011 دعاية وإعلان",
      "2018 استشارات وبراندات",
      "النهارده كله في مكان واحد",
    ]);
  });

  test("keeps the five promises and the four numbers", () => {
    expect(aboutPromise.title).toBe("مش هنوعدك إنه سهل، بس مش هتبقى لوحدك");
    expect(aboutPromise.points).toHaveLength(5);
    for (const point of aboutPromise.points) expect(markup).toContain(point);
    expect(markup).toContain(`<mark>${aboutPromise.highlight}</mark>`);
    /* سنة البداية حقيقية، والتلاتة الباقيين مؤقتين من القسم 10 */
    expect(markup).toContain("سنة البداية");
    expect([...markup.matchAll(/data-placeholder="sweed-number"/g)]).toHaveLength(3);
  });

  test("shows the four team members from section 5", () => {
    expect(aboutTeam.title).toBe("دول اللي هترد عليهم");
    expect(team).toHaveLength(4);
    for (const member of team) {
      expect(markup).toContain(member.name);
      expect(markup).toContain(member.role);
      expect(markup).toContain(member.line);
    }
    expect([...markup.matchAll(/data-placeholder="team-photo"/g)]).toHaveLength(4);
  });

  test("keeps the eight client logos, four partners and three quotes", () => {
    expect(aboutClients.title).toBe("ناس سلمتنا شغلها");
    expect(aboutClients.partnersTitle).toBe("شركاء بنكمل بيهم الشغل");
    /* الشريط متكرر مرتين عشان اللفة تبقى من غير فراغ، فالعدد في الضعف */
    expect([...markup.matchAll(/data-placeholder="client-logo"/g)]).toHaveLength(
      placeholderCounts.clientLogos * 2,
    );
    expect([...markup.matchAll(/data-placeholder="partner-logo"/g)]).toHaveLength(
      placeholderCounts.partnerLogosAbout,
    );
    expect([...markup.matchAll(/data-placeholder="testimonial-quote"/g)]).toHaveLength(
      placeholderCounts.testimonials,
    );
  });

  test("ends with the form the brief asks for", () => {
    expect(aboutForm.title).toBe("نتعرف على مشروعك؟");
    expect(aboutForm.lead).toBe("احكيلنا في كلمتين، وإحنا نكلمك");
    expect(markup).toContain('name="phone"');
  });

  test("drops what 8.4 says to remove", () => {
    /* الرؤية والرسالة والقيم الستة، والمنهج بخمس مراحل، والأرقام القديمة،
       والزراير اللي مش بتفتح حاجة */
    for (const gone of ["رؤيتنا", "رسالتنا", "قيمنا", "منهجنا", "تحالفات", "343"]) {
      expect(markup).not.toContain(gone);
    }
    /* الزراير اللي مش بتفتح حاجة */
    expect(markup).not.toContain(`href="\u0023"`);
    /* الرقم 27 كان مكتوب جنب كلمة عميل. مفيش رقم دلوقتي غير سنة البداية
       والأصفار المؤقتة. */
    expect(markup).not.toMatch(/>27</u);
  });
});
