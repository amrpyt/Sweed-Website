"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Motion, motionClassName } from "@/components/motion";
import {
  L10LogoStrip,
  L13SideDrawer,
  L2CompactPageHeader,
  L4EqualCardGrid,
  L5NumberedTimeline,
  L9SplitForm,
} from "@/components/sections";
import {
  BrandActionButtonContent,
  getBrandActionButtonClassName,
} from "@/components/ui/brand-action-button";
import { getCatalog } from "@/content/catalog";
import type { CatalogService } from "@/content/catalog";
import { homeProcess } from "@/content/home-page";
import { getPlaceholder } from "@/content/placeholders";
import {
  servicesActions,
  servicesForm,
  servicesHero,
  servicesPartners,
  servicesProcess,
} from "@/content/services-page";
import { LeadForm } from "@/features/lead-form/lead-form";
import { LegacyFooter } from "@/features/legacy-site/legacy-footer";
import { LegacyHeader } from "@/features/legacy-site/legacy-header";
import styles from "./services-public-page.module.css";

/**
 * T14-5 القسم 8.2: صفحة الخدمات.
 * 6 أقسام: L2 بالبحث، L4 بالسبع مجموعات، L13 للتفاصيل، L5، L10، L9.
 */

/**
 * البحث بيدور من غير ما يفرق بين الهمزات. بيشيل التشكيل والتطويل كمان،
 * عشان اللي بيكتب بسرعة يلاقي اللي بيدور عليه.
 */
function normalizeArabic(value: string) {
  return value
    .replace(/[\u0622\u0623\u0625\u0671]/gu, "\u0627")
    .replace(/\u0649/gu, "\u064A")
    .replace(/\u0629/gu, "\u0647")
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/gu, "")
    .toLowerCase()
    .trim();
}

function matches(service: CatalogService, query: string) {
  if (!query) return true;
  const haystack = normalizeArabic(
    [service.name, service.description, service.problem, service.audience].join(
      " ",
    ),
  );
  return normalizeArabic(query)
    .split(/\s+/u)
    .every((word) => haystack.includes(word));
}

export function ServicesPublicPage() {
  const catalog = getCatalog();
  const [query, setQuery] = useState("");
  const [openServiceId, setOpenServiceId] = useState<string | null>(null);

  const found = useMemo(
    () => catalog.services.filter((service) => matches(service, query)),
    [catalog.services, query],
  );

  const groups = useMemo(
    () =>
      catalog.serviceGroups
        .map((group) => ({
          group,
          items: found.filter((service) => service.group === group.id),
        }))
        .filter((entry) => entry.items.length > 0),
    [catalog.serviceGroups, found],
  );

  /* القسم 8.2: "ورابطها #svc-SV06 بيفتحها على طول". */
  const openFromHash = useCallback(() => {
    const hash = window.location.hash.replace("#svc-", "");
    if (hash && hash !== window.location.hash) setOpenServiceId(hash);
  }, []);

  useEffect(() => {
    /* الرابط ما بيوصلش للسيرفر، فالقراءة بتحصل بعد أول رسمة عشان اللي
       اترسم على السيرفر واللي في المتصفح ما يختلفوش. */
    const frame = window.requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [openFromHash]);

  const openService =
    catalog.services.find((service) => service.id === openServiceId) ?? null;

  const closeDrawer = useCallback(() => {
    setOpenServiceId(null);
    if (window.location.hash.startsWith("#svc-")) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  }, []);

  const showService = useCallback((id: string) => {
    setOpenServiceId(id);
    window.history.replaceState(null, "", `#svc-${id}`);
  }, []);

  return (
    <>
      <LegacyHeader page="services" />
      <main id="main">
        {/* ——— 1 أول الصفحة، L2، من غير حركة ——— */}
        <L2CompactPageHeader
          actions={
            <div className={styles.search}>
              <label
                className="sweed-visually-hidden"
                htmlFor="services-search"
              >
                {servicesHero.searchLabel}
              </label>
              <input
                autoComplete="off"
                className={styles.searchInput}
                id="services-search"
                onChange={(event) => setQuery(event.target.value)}
                placeholder={servicesHero.searchPlaceholder}
                type="search"
                value={query}
              />
              <div className={styles.quickFilters}>
                {servicesHero.quickFilters.map((filter) => (
                  <button
                    aria-pressed={query === filter}
                    className={styles.quickFilter}
                    key={filter}
                    onClick={() => setQuery(query === filter ? "" : filter)}
                    type="button"
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          }
          id="top"
          lead={servicesHero.lead}
          title={servicesHero.title}
          tone="panel"
        />

        {/* ——— 2 الخدمات، L4، M1 و M7 مع البحث ——— */}
        <L4EqualCardGrid
          hideTitle
          id="services"
          title="كل الخدمات"
          tone="light"
        >
          {groups.length === 0 ? (
            <p className={styles.empty}>{servicesHero.emptyResult}</p>
          ) : (
            groups.map(({ group, items }) => (
              <section
                aria-labelledby={`group-${group.id}`}
                className={[styles.group, motionClassName.M7].join(" ")}
                id={
                  group.id === "quick" ? "quick" : `group-section-${group.id}`
                }
                key={group.id}
              >
                {/* "وفوقهم شريط أساميهم بيثبت وإنت بتنزل" */}
                <h2 className={styles.groupName} id={`group-${group.id}`}>
                  {group.name}
                </h2>
                <div className={styles.groupCards}>
                  {items.map((service, index) => (
                    <Motion
                      className={styles.card}
                      code="M1"
                      index={index}
                      key={service.id}
                    >
                      <h3>{service.name}</h3>
                      <p className={styles.cardProblem}>{service.problem}</p>
                      <p className={styles.cardDescription}>
                        {service.description}
                      </p>
                      <div className={styles.cardActions}>
                        <button
                          className={getBrandActionButtonClassName({
                            variant: "secondary",
                          })}
                          onClick={() => showService(service.id)}
                          type="button"
                        >
                          <BrandActionButtonContent>
                            {servicesActions.details}
                          </BrandActionButtonContent>
                        </button>
                        <Link
                          className={getBrandActionButtonClassName({
                            variant: "primary",
                          })}
                          href={`/contact?service=${service.id}`}
                          prefetch={false}
                        >
                          <BrandActionButtonContent>
                            {servicesActions.request}
                          </BrandActionButtonContent>
                        </Link>
                      </div>
                    </Motion>
                  ))}
                </div>
              </section>
            ))
          )}
        </L4EqualCardGrid>

        {/* ——— 4 بنشتغل إزاي، L5، M4 ——— */}
        <L5NumberedTimeline
          id="process"
          steps={homeProcess.steps}
          title={servicesProcess.title}
          tone="panel"
        />

        {/* ——— 5 شركاء بنشتغل معاهم، L10، M1 ——— */}
        <L10LogoStrip
          id="partners"
          items={Array.from({ length: servicesPartners.count }, () =>
            getPlaceholder("client-logo"),
          )}
          label={servicesPartners.title}
          tone="light"
        />

        {/* ——— 6 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page="services" source="services-final" />}
          id="contact"
          lead={servicesForm.lead}
          title={servicesForm.title}
          tone="lilac"
        />
      </main>
      <LegacyFooter />

      {/* ——— 3 التفاصيل، L13، M9 ——— */}
      <L13SideDrawer
        onClose={closeDrawer}
        open={openService !== null}
        title={openService?.name ?? ""}
      >
        {openService ? (
          <div className={styles.drawer}>
            <p className={styles.drawerProblem}>{openService.problem}</p>
            <p>{openService.description}</p>
            <h3>لمين</h3>
            <p>{openService.audience}</p>
            <h3>هتستلم إيه</h3>
            <ul>
              {openService.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {openService.excluded ? (
              <>
                <h3>مش داخل فيها</h3>
                <p>{openService.excluded}</p>
              </>
            ) : null}
            <h3>المدة</h3>
            <p>{openService.duration}</p>
            <div className={styles.drawerActions}>
              <Link
                className={getBrandActionButtonClassName({
                  variant: "primary",
                })}
                href={`/contact?service=${openService.id}`}
                prefetch={false}
              >
                <BrandActionButtonContent>
                  {servicesActions.request}
                </BrandActionButtonContent>
              </Link>
              <Link
                className={getBrandActionButtonClassName({
                  variant: "secondary",
                })}
                href={openService.page}
                prefetch={false}
              >
                <BrandActionButtonContent>افتح الصفحة</BrandActionButtonContent>
              </Link>
            </div>
          </div>
        ) : null}
      </L13SideDrawer>
    </>
  );
}
