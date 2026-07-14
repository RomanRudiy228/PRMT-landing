"use client";

import { motion, useReducedMotion } from "motion/react";
import { ENTER_DURATION, ENTER_EASE } from "@/const/copy";

export function Logo() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="pointer-events-none fixed z-20 mix-blend-exclusion top-4 left-4 w-[124px] sm:top-8 sm:left-8 sm:w-[266px] lg:w-[355px]"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_DURATION, ease: ENTER_EASE, delay: 0 }
      }
      aria-label="prmpt"
    >
      <svg
        viewBox="0 0 355 110"
        fill="none"
        className="h-auto w-full"
        role="img"
      >
        <title>prmpt</title>
        {/* p */}
        <path
          fill="white"
          d="M8 18h28c18 0 30 10 30 28 0 17-12 27-30 27H28v29H8V18zm20 16v23h7c8 0 13-4 13-11.5S43 34 35 34h-7z"
        />
        {/* r */}
        <path
          fill="white"
          d="M78 42h19c11 0 18 6 18 16 0 7-4 12-10 14l12 28H96l-10-24h-8v24H58V18h20v24zm0 14v12h8c4.5 0 7-2 7-6s-2.5-6-7-6h-8z"
        />
        {/* m */}
        <path
          fill="white"
          d="M128 90V42h18l14 32 14-32h18v48h-18V62l-12 28h-4l-12-28v28h-18z"
        />
        {/* p */}
        <path
          fill="white"
          d="M208 18h28c18 0 30 10 30 28 0 17-12 27-30 27h-8v29h-20V18zm20 16v23h7c8 0 13-4 13-11.5S251 34 243 34h-7z"
        />
        {/* t */}
        <path
          fill="white"
          d="M278 34h14v-12h20v12h14v16h-14v28c0 6 2 8 8 8h6v16h-10c-16 0-24-8-24-24V50h-14V34z"
        />
        {/* circled R */}
        <circle
          cx="332"
          cy="28"
          r="16"
          stroke="white"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          fill="white"
          d="M326 20h8.5c4.2 0 7 2.2 7 5.6 0 2.6-1.4 4.4-3.6 5.1L342 36h-5.2l-3.4-4.8H331V36h-5V20zm5 3.2v5.2h3c1.8 0 2.8-.8 2.8-2.6s-1-2.6-2.8-2.6h-3z"
        />
      </svg>
    </motion.div>
  );
}
