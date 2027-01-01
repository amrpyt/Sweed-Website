import { articlePage } from "@content/pages/article";
import { company } from "@content/company";
import { legalHelp, type LegalPage } from "@content/legal";
import { projectPage, type Project } from "@content/projects";
import { ReadingBody, Unfinished } from "@/features/site/pages/article/body";
import { HelpCard } from "@/features/site/pages/article/service";
import { PaperBehaviors } from "./behaviors";
import { PaperHero } from "./hero";

/** الخصوصية والشروط، بشكل صفحة المقال المعتمدة. */
export function LegalPaper({ c }: { c: LegalPage }) {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <PaperHero name={c.name} title={c.title} text={c.text} />
      <ReadingBody
        sections={c.sections}
        top={<Unfinished {...c.review} />}
        inside={articlePage.insidePage}
        conclusion={c.conclusion}
      />
      <HelpCard
        icon="chat"
        {...legalHelp}
        links={[
          { href: company.whatsappUrl, label: legalHelp.ask },
          { href: "/contact", label: articlePage.service.book },
        ]}
      />
      <PaperBehaviors />
    </main>
  );
}

/** تفاصيل مشروع واحد. */
export function ProjectPaper({ project }: { project: Project }) {
  const { all, pending, sections, conclusion, help } = projectPage;
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <PaperHero
        name={project.field}
        parent={{ href: "/portfolio", label: all }}
        title={[project.title, ""]}
        text={project.story}
        image={project.image}
      />
      <ReadingBody
        sections={sections.map((section) => ({ ...section, details: [] }))}
        top={project.approval ? null : <Unfinished {...pending} />}
        inside={articlePage.insidePage}
        conclusion={conclusion}
      />
      <HelpCard
        icon="compass"
        {...help}
        links={[
          { href: "/contact", label: articlePage.service.book },
          { href: "/portfolio", label: all },
        ]}
      />
      <PaperBehaviors />
    </main>
  );
}
