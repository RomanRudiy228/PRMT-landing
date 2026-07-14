"use client";

import { FOOTER_LEFT, FOOTER_RIGHT } from "@/const/copy";

export function OutroFooter() {
  return (
    <footer
      id="outro-footer"
      className="pointer-events-none fixed z-20 mix-blend-exclusion left-4 bottom-6 flex w-[calc(100%-32px)] items-center justify-between gap-0 lg:bottom-8 lg:justify-start lg:gap-20"
      style={{ opacity: 0 }}
    >
      <span className="font-[family-name:var(--font-inter-tight)] font-medium text-[11px] lg:text-[13px] tracking-[-0.02em] uppercase text-white">
        {FOOTER_LEFT}
      </span>
      <span className="font-[family-name:var(--font-inter-tight)] font-medium text-[11px] lg:text-[13px] tracking-[-0.02em] uppercase text-white">
        {FOOTER_RIGHT}
      </span>
    </footer>
  );
}
