"use client";

/**
 * مصدر كل طلب، N5: أول utm_* و qr والصفحة وجاي منين بيتحفظوا في
 * sessionStorage أول ما الزائر يدخل، وبيتبعتوا مع الطلب.
 */

const storageKey = "sweed-lead-origin";

export type LeadOrigin = {
  readonly page?: string;
  readonly referrer?: string;
  readonly qr?: string;
  readonly utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
    content?: string;
    term?: string;
  };
};

function readStored(): LeadOrigin | null {
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as LeadOrigin) : null;
  } catch {
    return null;
  }
}

export function captureLeadOrigin(): LeadOrigin {
  if (typeof window === "undefined") return {};

  const stored = readStored();
  if (stored) return stored;

  const params = new URLSearchParams(window.location.search);
  const utmEntries = (["source", "medium", "campaign", "content", "term"] as const)
    .map((key) => [key, params.get(`utm_${key}`)?.slice(0, 100) ?? ""] as const)
    .filter(([, value]) => value.length > 0);

  const origin: LeadOrigin = {
    page: window.location.pathname,
    referrer: document.referrer ? document.referrer.slice(0, 300) : undefined,
    qr: params.get("qr")?.slice(0, 60) || undefined,
    utm: utmEntries.length ? Object.fromEntries(utmEntries) : undefined,
  };

  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify(origin));
  } catch {
    // الزائر مقفل التخزين، نكمل من غيره
  }

  return origin;
}
