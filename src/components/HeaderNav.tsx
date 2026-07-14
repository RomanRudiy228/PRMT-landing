"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ENTER_DURATION,
  ENTER_EASE,
  NAV_ABOUT,
  NAV_CART,
} from "@/const/copy";

export function HeaderNav() {
  const reduce = useReducedMotion();

  return (
    <motion.nav
      className="pointer-events-none fixed z-20 mix-blend-exclusion top-4 right-4 h-[30px] w-auto flex items-center justify-between sm:top-8 sm:right-8 lg:w-[330px]"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_DURATION, ease: ENTER_EASE, delay: 0.15 }
      }
      aria-label="Primary"
    >
      <span className="inline max-sm:hidden font-[family-name:var(--font-inter-tight)] font-medium text-[15px] uppercase text-white">
        {NAV_ABOUT}
      </span>
      <div className="flex items-center gap-5 lg:gap-[50px] ml-auto">
        <svg
          viewBox="0 0 40 40"
          className="h-6 w-6 lg:h-[30px] lg:w-[30px]"
          fill="none"
          aria-hidden
        >
          <path d="M0 14H40" stroke="white" strokeWidth="2.5" />
          <path d="M0 26H40" stroke="white" strokeWidth="2.5" />
        </svg>
        <span className="font-[family-name:var(--font-inter-tight)] font-medium text-[13px] lg:text-[15px] text-white">
          {NAV_CART}
        </span>
      </div>
    </motion.nav>
  );
}
