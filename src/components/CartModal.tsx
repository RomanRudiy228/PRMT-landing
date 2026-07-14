"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CART_CHECKOUT,
  CART_CLOSE,
  CART_EMPTY,
  CART_REMOVE,
  CART_TITLE,
  OVERLAY_DURATION,
  ENTER_EASE,
} from "@/const/copy";
import type { CartItem } from "@/types/cart";

type CartModalProps = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
};

export function CartModal({ open, items, onClose, onRemove }: CartModalProps) {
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
        <motion.div
          className="fixed inset-0 z-40 flex items-start justify-end bg-black/40"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : OVERLAY_DURATION, ease: ENTER_EASE }}
          onClick={onClose}
          role="presentation"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex h-full w-full max-w-md flex-col bg-white text-black shadow-[0_0_40px_rgba(0,0,0,0.12)]"
            initial={reduce ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: 16 }}
            transition={{ duration: reduce ? 0 : OVERLAY_DURATION, ease: ENTER_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <h2
                id={titleId}
                className="font-[family-name:var(--font-inter-tight)] text-[20px] font-medium tracking-[-0.02em]"
              >
                {CART_TITLE}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="cursor-pointer text-[13px] uppercase tracking-[-0.02em] transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-60 active:scale-[0.97]"
              >
                {CART_CLOSE}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <p className="text-[15px] leading-relaxed text-black/70">
                  {CART_EMPTY}
                </p>
              ) : (
                <ul className="flex flex-col gap-6">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-[15px] font-medium tracking-[-0.02em]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[13px] text-black/60">
                          {item.price} · qty {item.qty}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="shrink-0 cursor-pointer text-[12px] uppercase tracking-[-0.02em] text-black/50 transition-opacity duration-200 hover:opacity-100 active:scale-[0.97]"
                      >
                        {CART_REMOVE}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-black/10 px-6 py-5">
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed bg-black/10 py-4 text-[13px] uppercase tracking-[-0.02em] text-black/40"
              >
                {CART_CHECKOUT}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
