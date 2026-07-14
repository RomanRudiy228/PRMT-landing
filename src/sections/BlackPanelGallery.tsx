"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GALLERY_IMAGES } from "@/const/assets";
import { CIRCLE_SYMBOLS } from "@/const/copy";
import { buildLayout, getGalleryCols } from "@/lib/buildLayout";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function subscribeWidth(onStoreChange: () => void) {
  window.addEventListener("resize", onStoreChange);
  return () => window.removeEventListener("resize", onStoreChange);
}

function getWidth() {
  return window.innerWidth;
}

function getServerWidth() {
  return 1024;
}

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

export function BlackPanelGallery() {
  const panelRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const slotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const maxScrollRef = useRef(0);
  const rafRef = useRef(0);
  const lastSymbolAt = useRef(0);
  const reduceMotionRef = useRef(false);

  const width = useSyncExternalStore(subscribeWidth, getWidth, getServerWidth);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  useEffect(() => {
    reduceMotionRef.current = reduceMotion;
  }, [reduceMotion]);

  const cols = getGalleryCols(width);
  const layout = buildLayout(GALLERY_IMAGES.length, cols);

  const updateSpacer = useCallback(() => {
    const wrap = wrapRef.current;
    const spacerEl = document.getElementById("scroll-spacer");
    if (!wrap || !spacerEl) return;
    const vh = window.innerHeight;
    const maxScroll = Math.max(0, wrap.scrollHeight - vh);
    maxScrollRef.current = maxScroll;
    spacerEl.style.height = `${vh + maxScroll + 2 * vh}px`;
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      updateSpacer();
      window.setTimeout(() => ScrollTrigger.refresh(), 50);
    });
    return () => cancelAnimationFrame(frame);
  }, [cols, updateSpacer, reduceMotion]);

  useGSAP(
    () => {
      const panel = panelRef.current;
      const spacerEl = document.getElementById("scroll-spacer");
      if (!panel || !spacerEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Instantly cover hero - no scrubbed slide.
        gsap.set(panel, { y: 0, force3D: true });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(panel, { y: window.innerHeight, force3D: true });

        gsap.to(panel, {
          y: 0,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            id: "black-panel-scrub",
            trigger: spacerEl,
            start: "top top",
            end: () => `+=${window.innerHeight}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      // Spacer height may still be settling; refresh after measure.
      requestAnimationFrame(() => {
        updateSpacer();
        ScrollTrigger.refresh();
      });

      return () => {
        mm.revert();
      };
    },
    {
      dependencies: [cols, reduceMotion],
      revertOnUpdate: true,
      scope: panelRef,
    },
  );

  useEffect(() => {
    let refreshTimer: number | undefined;
    const debounceRefresh = () => {
      updateSpacer();
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    };

    window.addEventListener("resize", debounceRefresh);

    const tick = () => {
      const wrap = wrapRef.current;
      if (!wrap) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = maxScrollRef.current;
      const reduce = reduceMotionRef.current;

      // Phase-1 panel translateY is owned exclusively by GSAP ScrollTrigger.
      // Never write panel transform from RAF.

      if (scrollY > vh) {
        wrap.style.transform = `translate3d(0, ${-(scrollY - vh)}px, 0)`;
      } else {
        wrap.style.transform = "translate3d(0, 0, 0)";
      }

      const slots = slotsRef.current;
      const cards = cardsRef.current;
      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        const card = cards[i];
        if (!slot || !card) continue;
        // Measure the unscaled slot so scale + bottom origin don't skew enter vs exit.
        const rect = slot.getBoundingClientRect();
        const { top, bottom } = rect;

        let scale = 0;
        if (bottom > 0 && top < vh) {
          if (reduce) {
            scale = 1;
          } else {
            // Same linear zone for appear (bottom) and hide (top) — matches
            // scrolling back up from the page bottom.
            const zone = vh * 0.5;
            const fromBottom = Math.min(1, Math.max(0, (vh - top) / zone));
            const fromTop = Math.min(1, Math.max(0, bottom / zone));
            scale = Math.min(fromBottom, fromTop);
          }
        }
        card.style.transform = `scale(${scale})`;
      }

      const outroStart = vh + maxScroll;
      const progress =
        scrollY > outroStart
          ? Math.min(1, Math.max(0, (scrollY - vh - maxScroll) / (vh - 100)))
          : 0;

      const overlay = document.getElementById("outro-overlay");
      const info = document.getElementById("outro-info");
      const buy = document.getElementById("outro-buy");
      const footer = document.getElementById("outro-footer");

      if (overlay) overlay.style.opacity = String(progress);
      if (footer) footer.style.opacity = String(progress);
      if (buy) {
        buy.style.transform = reduce
          ? `scale(${progress > 0 ? 1 : 0})`
          : `scale(${progress})`;
        // Gate interaction until outro is visible.
        buy.style.pointerEvents = progress > 0.08 ? "auto" : "none";
      }

      if (info) {
        const isDesktop = window.innerWidth >= 1024;
        const offset = isDesktop
          ? Number(info.dataset.outroOffsetDesktop ?? 166)
          : Number(info.dataset.outroOffsetMobile ?? 132);
        info.style.transform = reduce
          ? `translateY(${progress > 0 ? -offset : 0}px)`
          : `translateY(${-progress * offset}px)`;
      }

      if (!reduce && scrollY > 0 && Date.now() - lastSymbolAt.current > 80) {
        lastSymbolAt.current = Date.now();
        const symbol = document.getElementById("circle-symbol");
        if (symbol) {
          const next =
            CIRCLE_SYMBOLS[Math.floor(Math.random() * CIRCLE_SYMBOLS.length)];
          symbol.textContent = next;
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", debounceRefresh);
      window.clearTimeout(refreshTimer);
    };
  }, [updateSpacer]);

  const cells: ReactNode[] = [];
  layout.forEach((row, ri) => {
    row.forEach((cell, ci) => {
      if (cell < 0) {
        cells.push(
          <div
            key={`empty-${ri}-${ci}`}
            className="aspect-[2/3] w-full"
            aria-hidden
          />,
        );
        return;
      }
      const origin = ci < cols / 2 ? "right bottom" : "left bottom";
      cells.push(
        <div
          key={`img-${ri}-${ci}-${cell}`}
          ref={(el) => {
            slotsRef.current[cell] = el;
          }}
          className="aspect-[2/3] w-full"
        >
          <div
            ref={(el) => {
              cardsRef.current[cell] = el;
            }}
            className="bp-card h-full w-full overflow-hidden"
            style={{
              transform: "scale(0)",
              transformOrigin: origin,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={GALLERY_IMAGES[cell]}
              alt=""
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        </div>,
      );
    });
  });

  return (
    <div
      id="black-panel"
      ref={panelRef}
      className="bp-panel fixed inset-0 z-10 bg-black"
    >
      <div
        ref={wrapRef}
        className="w-full"
        style={{ paddingTop: "min(400px, 40vh)" }}
      >
        <div
          className="grid w-full gap-3 px-3 sm:gap-4 sm:px-4 lg:gap-5 lg:px-6"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {cells}
        </div>
      </div>
    </div>
  );
}
