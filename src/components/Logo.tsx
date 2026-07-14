"use client";

import { motion, useReducedMotion } from "motion/react";
import { ENTER_DURATION, ENTER_EASE } from "@/const/copy";

export function Logo() {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href="/"
      className="pointer-events-auto cursor-pointer fixed z-20 mix-blend-exclusion top-4 left-4 sm:top-8 sm:left-8"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_DURATION, ease: ENTER_EASE, delay: 0 }
      }
      aria-label="prmpt home"
    >
      <span className="inline-flex items-start font-[family-name:var(--font-inter-tight)] text-[28px] leading-[1.1] tracking-[-0.04em] text-white sm:text-[48px] lg:text-[64px] font-extrabold italic pb-1">
        prmpt
        <sup
          className="ml-[0.08em] mt-[0.15em] text-[0.35em] not-italic font-extrabold leading-none"
          aria-hidden
        >
          ®
        </sup>
      </span>
    </motion.a>
  );
}
