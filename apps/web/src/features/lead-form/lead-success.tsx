"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { getWhatsappUrl } from "@/content/company";
import {
  OTHER_MAX_LENGTH,
  OTHER_OPTION,
  getRecommendationLine,
  qualificationClosing,
  qualificationIntro,
  qualificationQuestions,
  type QualificationKey,
} from "@/content/qualification";
import { leadFormMessages } from "./lead-schema";
import styles from "./lead-form.module.css";

type Answers = Partial<Record<QualificationKey, string>>;

export function LeadSuccess({
  requestId,
  answersToken,
  serviceLabel,
  name,
}: {
  requestId: string;
  answersToken?: string;
  serviceLabel?: string;
  name: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [otherText, setOtherText] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const total = qualificationQuestions.length;
  const current = qualificationQuestions[step];
  const askedTopic = serviceLabel ? ` عن ${serviceLabel}` : "";
  const whatsappMessage = `أهلا سويد، أنا ${name}، بعت طلب رقم ${requestId}${askedTopic}.`;

  async function sendAnswers(finalAnswers: Answers) {
    if (!answersToken) return;

    try {
      await fetch("/api/contact-leads/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId, token: answersToken, answers: finalAnswers }),
      });
    } catch {
      // الإجابات اختيارية، فمفيش رسالة خطأ للزائر
    }
  }

  function choose(option: string) {
    const isOther = option === OTHER_OPTION;
    if (isOther && !otherText.trim()) return;

    const value = isOther ? `${OTHER_OPTION}: ${otherText.trim()}` : option;
    const next: Answers = { ...answers, [current.key]: value };
    setAnswers(next);
    setOtherText("");

    if (step + 1 < total) {
      setStep(step + 1);
      return;
    }

    setFinished(true);
    void sendAnswers(next);
  }

  function skip() {
    setFinished(true);
    if (Object.keys(answers).length > 0) void sendAnswers(answers);
  }

  return (
    <div className={styles.successCard} data-lead-state="success">
      <span className={styles.successMark} aria-hidden="true">
        <Check size={20} strokeWidth={1.7} />
      </span>
      <h3 className={styles.successTitle} ref={headingRef} tabIndex={-1}>
        {leadFormMessages.success}
      </h3>
      <p className={styles.successMeta}>
        رقم طلبك: <bdi dir="ltr">{requestId}</bdi>
      </p>
      <a className={styles.successWhatsapp} href={getWhatsappUrl(whatsappMessage)} target="_blank" rel="noreferrer">
        كلمنا واتساب
      </a>

      {answersToken && !finished ? (
        <div className={styles.questions} aria-live="polite">
          <p className={styles.questionsIntro}>{qualificationIntro}</p>
          <div className={styles.questionsProgress} aria-hidden="true">
            <span style={{ inlineSize: `${((step + 1) / total) * 100}%` }} />
          </div>
          <p className={styles.questionsCount}>
            <bdi dir="ltr">{step + 1}</bdi> من <bdi dir="ltr">{total}</bdi>
          </p>
          <fieldset className={styles.questionBlock}>
            <legend className={styles.questionTitle}>{current.question}</legend>
            <div className={styles.questionOptions}>
              {current.options.map((option) => (
                <button className={styles.questionOption} key={option} type="button" onClick={() => choose(option)}>
                  {option}
                </button>
              ))}
            </div>
            <label className={styles.questionOther}>
              <span>لو اخترت {OTHER_OPTION}، اكتبها هنا</span>
              <input
                maxLength={OTHER_MAX_LENGTH}
                onChange={(event) => setOtherText(event.target.value)}
                type="text"
                value={otherText}
              />
            </label>
          </fieldset>
          <button className={styles.questionSkip} type="button" onClick={skip}>
            تخطي
          </button>
        </div>
      ) : null}

      {finished && Object.keys(answers).length > 0 ? (
        <p className={styles.recommendation}>
          {getRecommendationLine(answers)}، {qualificationClosing}
        </p>
      ) : null}
    </div>
  );
}
