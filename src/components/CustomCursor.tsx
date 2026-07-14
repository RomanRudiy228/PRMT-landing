"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const elRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = elRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={elRef}
      aria-hidden
      className="pointer-events-none fixed z-50 mix-blend-exclusion"
      style={{
        left: -999,
        top: -999,
        transform: "translate(-50%, -50%)",
      }}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle
          cx="24"
          cy="24"
          r="22.75"
          stroke="white"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          fill="white"
          d="M24 10.5c-2.8 3.6-6.2 6.4-9.8 8.1 2.1 1.1 4.1 2.8 5.6 5.1-1.8.4-3.5 1.2-5 2.4 3.4.6 6.6 2.1 9.2 4.4 2.6-2.3 5.8-3.8 9.2-4.4-1.5-1.2-3.2-2-5-2.4 1.5-2.3 3.5-4 5.6-5.1C30.2 16.9 26.8 14.1 24 10.5zm0 8.2c1.4 1.6 2.5 3.4 3.2 5.4-.9.3-1.7.8-2.4 1.4-.3-.8-.8-1.5-1.4-2.1.2-1.6.4-3.1.6-4.7zm0 0c-.2 1.6-.4 3.1-.6 4.7-.6.6-1.1 1.3-1.4 2.1-.7-.6-1.5-1.1-2.4-1.4.7-2 1.8-3.8 3.2-5.4z"
        />
      </svg>
    </div>
  );
}
