import type {
  ContactPageModel,
  FaqPageModel,
  PublicSiteShellData,
} from "./types";
import { publicSiteContentRepository } from "../repositories/public-site-content-repository";

export function getPublicSiteShellData(): PublicSiteShellData {
  return publicSiteContentRepository.getShellData();
}

export function getFaqPageModel(): FaqPageModel {
  const source = publicSiteContentRepository.getFaqPageSource();

  return {
    seo: source.seo,
    breadcrumb: source.breadcrumb,
    hero: source.hero,
    sections: source.sections,
    cta: source.cta,
  };
}

export function getContactPageModel(): ContactPageModel {
  const source = publicSiteContentRepository.getContactPageSource();

  return {
    seo: source.seo,
    breadcrumb: source.breadcrumb,
    hero: source.hero,
    form: {
      ...source.form,
      elementId: "contact-inquiry-form",
    },
    sections: source.sections,
  };
}
