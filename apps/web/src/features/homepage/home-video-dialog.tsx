"use client";

import type { ReactNode } from "react";
import { useId, useRef, useState } from "react";
import styles from "./home-video-dialog.module.css";
import { Play, X } from "lucide-react";
import { Icon } from "@/components/ui/icon";

type HomeVideoDialogProps = {
  title: string;
  videoSrc: string;
  poster?: string;
  triggerClassName?: string;
  triggerTestId?: string;
  children: ReactNode;
};

export function HomeVideoDialog({
  title,
  videoSrc,
  poster,
  triggerClassName,
  triggerTestId,
  children,
}: HomeVideoDialogProps) {
  const dialogId = useId();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function openDialog() {
    setIsOpen(true);
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    videoRef.current?.pause();
    dialogRef.current?.close();
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        className={`${styles.trigger} ${triggerClassName ?? ""}`}
        data-testid={triggerTestId}
        type="button"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={openDialog}
      >
        {children}
        <span className={styles.playBadge} aria-hidden="true">
          <Icon icon={Play} />
        </span>
        <span className={styles.playLabel}>شاهد الفيديو التعريفي</span>
      </button>

      <dialog
        id={dialogId}
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        <div className={styles.dialogPanel}>
          <div className={styles.dialogHeader}>
            <h2 id={titleId}>{title}</h2>
            <button className={styles.closeButton} type="button" onClick={closeDialog} aria-label="إغلاق الفيديو">
              <Icon icon={X} />
            </button>
          </div>
          <div className={styles.videoFrame}>
            <video ref={videoRef} src={isOpen ? videoSrc : undefined} poster={poster} controls playsInline preload="none" />
          </div>
        </div>
      </dialog>
    </>
  );
}
