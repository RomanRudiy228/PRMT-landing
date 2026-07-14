"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  COLLECTION_LINE_1,
  COLLECTION_LINE_2,
  ENTER_DURATION,
  ENTER_EASE,
  PRICE_TEXT,
} from "@/const/copy";

export function ProductInfo() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      id="outro-info"
      data-outro-offset-desktop="166"
      data-outro-offset-mobile="132"
      className="pointer-events-none fixed z-20 mix-blend-exclusion left-0 right-0 bottom-12 flex flex-col items-center lg:left-auto lg:right-8 lg:bottom-20 lg:w-[330px]"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_DURATION, ease: ENTER_EASE, delay: 0.45 }
      }
    >
      <div className="mb-3 flex w-[252px] flex-col items-start lg:mb-8 lg:w-full">
        <div className="relative mb-2 h-5 w-5 lg:h-[30px] lg:w-[30px]">
          <svg
            viewBox="0 0 40 40"
            className="absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden
          >
            <circle
              cx="20"
              cy="20"
              r="18.75"
              stroke="white"
              strokeWidth="2.5"
              className="lg:[stroke-width:2.5]"
            />
          </svg>
          <span
            id="circle-symbol"
            className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-inter-tight)] font-medium text-[10px] lg:text-[15px] tracking-[-0.04em] uppercase text-white"
          >
            8
          </span>
        </div>
        <p className="w-full text-center font-[family-name:var(--font-inter-tight)] font-medium text-[20px] lg:text-[30px] leading-none tracking-[-0.04em] uppercase text-white">
          {COLLECTION_LINE_1}
          <br />
          &quot;{COLLECTION_LINE_2}&quot;
        </p>
      </div>
      <p className="font-[family-name:var(--font-inter-tight)] font-medium text-[60px] lg:text-[80px] leading-none tracking-[-0.04em] text-center text-white">
        {PRICE_TEXT}
      </p>
    </motion.div>
  );
}
