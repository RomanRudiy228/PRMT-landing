"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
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

type BlackPanelGalleryProps = {
  spacerRef: RefObject<HTMLDivElement | null>;
};

export function BlackPanelGallery({ spacerRef }: BlackPanelGalleryProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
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
  reduceMotionRef.current = reduceMotion;

  const cols = getGalleryCols(width);
  const layout = buildLayout(GALLERY_IMAGES.length, cols);

  const updateSpacer = useCallback(() => {
    const wrap = wrapRef.current;
    const spacer =
      spacerRef.current ?? document.getElementById("scroll-spacer");
    if (!wrap || !spacer) return;
    const vh = window.innerHeight;
    const maxScroll = Math.max(0, wrap.scrollHeight - vh);
    maxScrollRef.current = maxScroll;
    (spacer as HTMLElement).style.height = `${vh + maxScroll + 2 * vh}px`;
  }, [spacerRef]);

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
      const spacer =
        spacerRef.current ?? document.getElementById("scroll-spacer");
      if (!panel || !spacer) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Instantly cover hero — no scrubbed slide.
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
            trigger: spacer,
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

      const cards = cardsRef.current;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (!card) continue;
        const rect = card.getBoundingClientRect();
        const { top, bottom } = rect;

        let scale = 0;
        if (bottom > 0 && top < vh) {
          if (reduce) {
            // In view → full size; no continuous scale loop.
            scale = 1;
          } else {
            const enter = Math.min(1, (vh - top) / (vh * 0.6));
            const exit = Math.min(1, bottom / (vh * 0.4));
            scale = Math.min(enter, exit);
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
  }, [spacerRef, updateSpacer]);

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
            cardsRef.current[cell] = el;
          }}
          className="bp-card aspect-[2/3] w-full overflow-hidden"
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
          className="grid w-full gap-0"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {cells}
        </div>
      </div>
    </div>
  );
}
