"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ENTER_DURATION,
  ENTER_EASE,
  NAV_ABOUT,
  NAV_CART,
} from "@/const/copy";

type HeaderNavProps = {
  onAbout: () => void;
  onCart: () => void;
  cartCount: number;
};

export function HeaderNav({ onAbout, onCart, cartCount }: HeaderNavProps) {
  const reduce = useReducedMotion();

  return (
    <motion.nav
      className="pointer-events-none fixed z-20 mix-blend-exclusion top-4 right-4 h-[30px] w-auto flex items-center sm:top-8 sm:right-8"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_DURATION, ease: ENTER_EASE, delay: 0.15 }
      }
      aria-label="Primary"
    >
      <div className="ml-auto flex items-center gap-5 lg:gap-[50px]">
        <button
          type="button"
          onClick={onAbout}
          className="pointer-events-auto cursor-pointer font-[family-name:var(--font-inter-tight)] font-medium text-[13px] uppercase text-white transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-70 active:scale-[0.97] lg:text-[15px]"
        >
          {NAV_ABOUT}
        </button>
        <svg
          viewBox="0 0 40 40"
          className="pointer-events-none h-6 w-6 lg:h-[30px] lg:w-[30px]"
          fill="none"
          aria-hidden
        >
          <path d="M0 14H40" stroke="white" strokeWidth="2.5" />
          <path d="M0 26H40" stroke="white" strokeWidth="2.5" />
        </svg>
        <button
          type="button"
          onClick={onCart}
          className="pointer-events-auto cursor-pointer font-[family-name:var(--font-inter-tight)] font-medium text-[13px] text-white transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-70 active:scale-[0.97] lg:text-[15px]"
          aria-label={
            cartCount > 0 ? `Cart, ${cartCount} items` : "Cart"
          }
        >
          {NAV_CART}
        </button>
      </div>
    </motion.nav>
  );
}
