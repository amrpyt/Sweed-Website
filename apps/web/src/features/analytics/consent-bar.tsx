"use client";

import { useState, useSyncExternalStore } from "react";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { consentBar } from "@/content/consent";
import { consentStorageKey, getAnalyticsId, setConsent, track } from "@/lib/analytics";
import styles from "./consent-bar.module.css";

/**
 * T14-5 القسم 11: شريط الموافقة. بيظهر بس لما يبقى في متغير قياس
 * والزائر لسه ما ردش. الزرارين بنفس الحجم بالظبط.
 */
/* الإجابة محفوظة في الجهاز، فبنقراها من برة React مش في useEffect. */
const subscribe = () => () => {};

function needsAsking() {
  if (!getAnalyticsId()) return false;

  try {
    return !window.localStorage.getItem(consentStorageKey);
  } catch {
    /* المتصفح مقفل التخزين، فمفيش شريط ومفيش قياس. */
    return false;
  }
}

export function ConsentBar() {
  const unanswered = useSyncExternalStore(subscribe, needsAsking, () => false);
  const [answered, setAnswered] = useState(false);

  if (!unanswered || answered) return null;

  const answer = (granted: boolean) => {
    setConsent(granted);
    setAnswered(true);
    if (granted) track("cookie_consent", { choice: "granted" });
  };

  return (
    <div aria-label={consentBar.label} className={styles.bar} role="region">
      <p className={styles.text}>{consentBar.text}</p>
      <div className={styles.actions}>
        <button
          className={getBrandActionButtonClassName({ variant: "primary" })}
          onClick={() => answer(true)}
          type="button"
        >
          <BrandActionButtonContent>{consentBar.accept}</BrandActionButtonContent>
        </button>
        <button
          className={getBrandActionButtonClassName({ variant: "secondary" })}
          onClick={() => answer(false)}
          type="button"
        >
          <BrandActionButtonContent>{consentBar.decline}</BrandActionButtonContent>
        </button>
      </div>
    </div>
  );
}
