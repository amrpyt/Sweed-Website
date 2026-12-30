"use client";

import { ChevronDown } from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import { motionClassName } from "@/components/motion";
import styles from "./accordion.module.css";
import { Icon } from "./icon";

/**
 * T14-5 القسم 7، جدول الكروت والمكونات:
 * "السؤال يمين والسهم شمال، سطر فاصل #e6dff0، سؤال واحد مفتوح في المرة،
 * وaria-expanded".
 *
 * النسخة القديمة كانت <details> من غير aria-expanded ومن غير سهم، وكل
 * الأسئلة ممكن تفتح مع بعض. اتكتبت من أول بـ button و aria-expanded،
 * والفتح بحركة M6: grid-template-rows من 0fr لـ 1fr والسهم بيلف 180.
 */

export type AccordionEntry = {
  id: string;
  title: string;
  body: ReactNode;
};

export function Accordion({ items, label }: { items: readonly AccordionEntry[]; label?: string }) {
  /* القسم 7: سؤال واحد مفتوح في المرة. */
  const [openId, setOpenId] = useState<string | null>(null);
  const groupId = useId();

  return (
    <div aria-label={label} className={[styles.group, motionClassName.M6].join(" ")} role="group">
      {items.map((item) => {
        const open = openId === item.id;
        const panelId = `${groupId}-${item.id}`;

        return (
          <div className={styles.item} key={item.id}>
            <h3 className={styles.heading}>
              <button
                aria-controls={panelId}
                aria-expanded={open}
                className={styles.summary}
                id={`${panelId}-button`}
                onClick={() => setOpenId(open ? null : item.id)}
                type="button"
              >
                <span>{item.title}</span>
                <span className={styles.chevron} data-motion-chevron>
                  <Icon icon={ChevronDown} />
                </span>
              </button>
            </h3>
            <div aria-labelledby={`${panelId}-button`} data-motion-panel data-open={open} id={panelId} role="region">
              <div>
                <div className={styles.content}>{item.body}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** النسخة المفردة، للأماكن اللي عايزة سؤال واحد بس. */
export function AccordionItem({ title, children }: { title: string; children: ReactNode }) {
  return <Accordion items={[{ id: "single", title, body: children }]} />;
}
