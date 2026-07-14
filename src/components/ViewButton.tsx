"use client";

import { VIEW_LABEL } from "@/const/copy";

type ViewButtonProps = {
  onView: () => void;
};

export function ViewButton({ onView }: ViewButtonProps) {
  return (
    <button
      type="button"
      id="outro-buy"
      onClick={onView}
      className="fixed z-20 mix-blend-exclusion left-4 right-4 bottom-[60px] h-[100px] flex cursor-pointer items-center justify-center rounded-[1335px] bg-white transition-[transform,filter,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:brightness-95 hover:opacity-90 active:scale-[0.98] lg:left-auto lg:right-8 lg:bottom-8 lg:h-[174px] lg:w-[330px]"
      style={{
        transformOrigin: "right bottom",
        transform: "scale(0)",
        pointerEvents: "none",
      }}
      aria-label={VIEW_LABEL}
    >
      <span className="font-[family-name:var(--font-inter-tight)] font-medium text-[72px] lg:text-[110px] tracking-[-0.04em] text-white mix-blend-exclusion">
        {VIEW_LABEL}
      </span>
    </button>
  );
}
