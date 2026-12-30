"use client";

import { useEffect, useState } from "react";
import { isBookingLive } from "@/lib/booking-flag";
import styles from "./slot-picker.module.css";

/**
 * T14-5 N4: اختيار ميعاد الجلسة. مقفول لحد ما NEXT_PUBLIC_BOOKING_LIVE
 * يبقى true، وساعتها بيجيب المواعيد الفاضية من السيرفر، والعميل يختار
 * ويتأكد فورا، وبياخد لينك يغير بيه الميعاد.
 *
 * وهو مقفول بيرجع null، فالفورم بيفضل على خانة "أنسب يوم ووقت" بس.
 */

export type Slot = { readonly id: string; readonly label: string };

export function SlotPicker({
  name = "slot",
  label,
  hint,
}: {
  name?: string;
  label: string;
  hint?: string;
}) {
  const live = isBookingLive();
  const [slots, setSlots] = useState<readonly Slot[]>([]);
  /* بيبدأ loading عشان ما نحطش حالة جوه الأثر على طول. */
  const [state, setState] = useState<"idle" | "loading" | "failed">(live ? "loading" : "idle");

  useEffect(() => {
    if (!live) return;

    let cancelled = false;

    fetch("/api/slots")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("slots"))))
      .then((body: { slots?: Slot[] }) => {
        if (!cancelled) {
          setSlots(body.slots ?? []);
          setState("idle");
        }
      })
      .catch(() => {
        if (!cancelled) setState("failed");
      });

    return () => {
      cancelled = true;
    };
  }, [live]);

  if (!live) return null;

  return (
    <div className={styles.field}>
      <label htmlFor={`booking-${name}`}>{label}</label>
      {state === "failed" || slots.length === 0 ? (
        /* لو المواعيد ما وصلتش، الزائر بيكتب وقته زي ما الباب مقفول. */
        <input id={`booking-${name}`} name={name} type="text" />
      ) : (
        <select disabled={state === "loading"} id={`booking-${name}`} name={name}>
          <option value="">{state === "loading" ? "بنجيب المواعيد" : "اختار ميعاد"}</option>
          {slots.map((slot) => (
            <option key={slot.id} value={slot.id}>
              {slot.label}
            </option>
          ))}
        </select>
      )}
      {hint ? <p className={styles.hint}>{hint}</p> : null}
    </div>
  );
}
