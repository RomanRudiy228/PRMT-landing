"use client";

export function OutroOverlay() {
  return (
    <div
      id="outro-overlay"
      className="pointer-events-none fixed inset-0 z-[12] bg-white"
      style={{ opacity: 0 }}
      aria-hidden
    />
  );
}
