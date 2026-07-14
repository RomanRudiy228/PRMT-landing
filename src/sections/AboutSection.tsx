"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ABOUT_BODY,
  ABOUT_CLOSE,
  ABOUT_TITLE,
  ENTER_EASE,
  OVERLAY_DURATION,
} from "@/const/copy";

type AboutSectionProps = {
  open: boolean;
  onClose: () => void;
};

export function AboutSection({ open, onClose }: AboutSectionProps) {
  const reduce = useReducedMotion();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-40 flex min-h-[100dvh] flex-col bg-white text-black"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : OVERLAY_DURATION, ease: ENTER_EASE }}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-8 sm:py-8">
            <h2
              id={titleId}
              className="font-[family-name:var(--font-inter-tight)] text-[20px] font-medium tracking-[-0.02em] sm:text-[28px]"
            >
              {ABOUT_TITLE}
            </h2>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="cursor-pointer text-[13px] uppercase tracking-[-0.02em] transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-60 active:scale-[0.97]"
            >
              {ABOUT_CLOSE}
            </button>
          </div>

          <div className="flex flex-1 items-center px-4 pb-16 sm:px-8">
            <p className="max-w-[52ch] text-[22px] leading-[1.35] tracking-[-0.03em] text-pretty sm:text-[36px] sm:leading-[1.25]">
              {ABOUT_BODY}
            </p>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
