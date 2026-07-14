"use client";

import { motion, useReducedMotion } from "motion/react";
import { CAPTION_TEXT, ENTER_DURATION, ENTER_EASE } from "@/const/copy";

export function Caption() {
  const reduce = useReducedMotion();

  return (
    <motion.p
      className="pointer-events-none fixed z-20 mix-blend-exclusion font-[family-name:var(--font-inter-tight)] font-medium text-[12px] leading-[140%] tracking-[-0.04em] text-white left-4 top-[118px] w-[calc(100vw-32px)] sm:left-8 sm:top-[180px] sm:w-[calc(50vw-48px)] lg:top-[244px] lg:w-[692px]"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_DURATION, ease: ENTER_EASE, delay: 0.3 }
      }
    >
      {CAPTION_TEXT}
    </motion.p>
  );
}
