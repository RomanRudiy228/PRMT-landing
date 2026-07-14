"use client";

import { VIEW_LABEL } from "@/const/copy";

export function ViewButton() {
  return (
    <div
      id="outro-buy"
      className="pointer-events-none fixed z-20 mix-blend-exclusion left-4 right-4 bottom-[60px] h-[100px] flex items-center justify-center rounded-[1335px] bg-white lg:left-auto lg:right-8 lg:bottom-8 lg:h-[174px] lg:w-[330px]"
      style={{
        transformOrigin: "right bottom",
        transform: "scale(0)",
      }}
    >
      <span className="font-[family-name:var(--font-inter-tight)] font-medium text-[72px] lg:text-[110px] tracking-[-0.04em] text-white mix-blend-exclusion">
        {VIEW_LABEL}
      </span>
    </div>
  );
}
