"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ENTER_EASE,
  LOOK_ADD,
  LOOK_CLOSE,
  LOOK_ITEM_NAME,
  LOOK_ITEM_PRICE,
  LOOK_TITLE,
  OVERLAY_DURATION,
} from "@/const/copy";

type LookModalProps = {
  open: boolean;
  onClose: () => void;
  onAddToCart: () => void;
};

export function LookModal({ open, onClose, onAddToCart }: LookModalProps) {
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

  const handleAdd = () => {
    onAddToCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : OVERLAY_DURATION, ease: ENTER_EASE }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-full max-w-lg bg-white p-8 text-black"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: reduce ? 0 : OVERLAY_DURATION, ease: ENTER_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] uppercase tracking-[-0.02em] text-black/50">
                  {LOOK_TITLE}
                </p>
                <h2
                  id={titleId}
                  className="mt-2 text-[28px] font-medium leading-[1.1] tracking-[-0.04em]"
                >
                  {LOOK_ITEM_NAME}
                </h2>
                <p className="mt-3 text-[40px] font-medium tracking-[-0.04em]">
                  {LOOK_ITEM_PRICE}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="cursor-pointer text-[13px] uppercase tracking-[-0.02em] transition-opacity duration-200 hover:opacity-60 active:scale-[0.97]"
              >
                {LOOK_CLOSE}
              </button>
            </div>

            <p className="mb-8 max-w-[42ch] text-[15px] leading-relaxed text-black/70">
              One archive look from the PROMPT drop. Demo cart only - no real
              checkout.
            </p>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full cursor-pointer bg-black py-4 text-[13px] uppercase tracking-[-0.02em] text-white transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]"
            >
              {LOOK_ADD}
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
