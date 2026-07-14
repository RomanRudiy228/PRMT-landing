"use client";

import { motion, useReducedMotion } from "motion/react";
import { CAPTION_TEXT, ENTER_DURATION, ENTER_EASE } from "@/const/copy";

export function Caption() {
  const reduce = useReducedMotion();

  return (
    <motion.p
      className="pointer-events-none fixed z-20 mix-blend-exclusion font-[family-name:var(--font-inter-tight)] font-medium text-[22px] leading-[140%] tracking-[-0.04em] text-pretty text-white left-4 top-[100px] w-[calc(100vw-32px)] max-w-[42ch] sm:left-8 sm:top-[110px] sm:w-[calc(50vw-48px)] lg:top-[244px] lg:w-[692px] lg:max-w-none"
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
