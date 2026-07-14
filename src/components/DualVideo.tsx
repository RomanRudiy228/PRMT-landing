"use client";

import { useEffect, useRef, useState } from "react";
import { VIDEO_LEFT, VIDEO_RIGHT } from "@/const/assets";

type Side = "left" | "right";

export function DualVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLVideoElement>(null);
  const rightRef = useRef<HTMLVideoElement>(null);
  const cursorXRef = useRef(0);
  const activeSideRef = useRef<Side>("right");
  const rafRef = useRef<number>(0);
  const [loaded, setLoaded] = useState(false);
  const [hiddenByScroll, setHiddenByScroll] = useState(false);

  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;
    if (!left || !right) return;

    let leftReady = false;
    let rightReady = false;
    const check = () => {
      if (leftReady && rightReady) setLoaded(true);
    };

    const onLeft = () => {
      leftReady = true;
      check();
    };
    const onRight = () => {
      rightReady = true;
      check();
    };

    if (left.readyState >= 2) onLeft();
    else left.addEventListener("loadeddata", onLeft);
    if (right.readyState >= 2) onRight();
    else right.addEventListener("loadeddata", onRight);

    return () => {
      left.removeEventListener("loadeddata", onLeft);
      right.removeEventListener("loadeddata", onRight);
    };
  }, []);

  useEffect(() => {
    let id = 0;
    let prev = false;
    const check = () => {
      const next = window.scrollY >= window.innerHeight;
      if (next !== prev) {
        prev = next;
        setHiddenByScroll(next);
      }
      id = requestAnimationFrame(check);
    };
    id = requestAnimationFrame(check);
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;
    if (!left || !right) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const isTouch = coarse || window.innerWidth < 1024;

    const showSide = (side: Side) => {
      if (side === "left") {
        left.style.display = "block";
        right.style.display = "none";
      } else {
        left.style.display = "none";
        right.style.display = "block";
      }
      activeSideRef.current = side;
    };

    showSide("right");

    if (reduceMotion) {
      left.pause();
      right.pause();
      left.currentTime = 0;
      right.currentTime = 0;
      return;
    }

    if (isTouch) {
      let playing: Side = "left";
      showSide("left");
      const playSide = async (side: Side) => {
        playing = side;
        showSide(side);
        const v = side === "left" ? left : right;
        const other = side === "left" ? right : left;
        other.pause();
        try {
          v.currentTime = 0;
          await v.play();
        } catch {
          /* autoplay may be blocked */
        }
      };

      const onEnded = () => {
        void playSide(playing === "left" ? "right" : "left");
      };

      left.addEventListener("ended", onEnded);
      right.addEventListener("ended", onEnded);
      void playSide("left");

      return () => {
        left.removeEventListener("ended", onEnded);
        right.removeEventListener("ended", onEnded);
        left.pause();
        right.pause();
      };
    }

    // Desktop scrub by cursor X
    left.pause();
    right.pause();
    cursorXRef.current = window.innerWidth / 2;

    const onMove = (e: MouseEvent) => {
      cursorXRef.current = e.clientX;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const scrub = () => {
      const width = window.innerWidth;
      const center = width / 2;
      const dead = Math.max(30, width * 0.05);
      const x = cursorXRef.current;

      if (x < center - dead) {
        showSide("right");
        const video = right;
        const range = center - dead;
        const dist = center - dead - x;
        const progress = Math.min(1, Math.max(0, dist / range));
        if (video.duration && !video.seeking) {
          video.currentTime = progress * video.duration;
        }
      } else if (x > center + dead) {
        showSide("left");
        const video = left;
        const range = width - (center + dead);
        const dist = x - (center + dead);
        const progress = Math.min(1, Math.max(0, dist / range));
        if (video.duration && !video.seeking) {
          video.currentTime = progress * video.duration;
        }
      } else {
        const active =
          activeSideRef.current === "left" ? left : right;
        if (!active.seeking) {
          active.currentTime = 0;
        }
        showSide(activeSideRef.current);
      }

      rafRef.current = requestAnimationFrame(scrub);
    };

    rafRef.current = requestAnimationFrame(scrub);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      id="main-canvas"
      ref={containerRef}
      className="pointer-events-none fixed z-0 overflow-hidden left-0 top-[220px] w-screen h-[calc(100vh-220px)] lg:inset-0 lg:h-full lg:w-full"
      style={{
        opacity: loaded ? 1 : 0,
        transition: "opacity 0.3s ease",
        visibility: hiddenByScroll ? "hidden" : "visible",
      }}
    >
      <video
        ref={leftRef}
        src={VIDEO_LEFT}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ display: "none" }}
      />
      <video
        ref={rightRef}
        src={VIDEO_RIGHT}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ display: "block" }}
      />
    </div>
  );
}
