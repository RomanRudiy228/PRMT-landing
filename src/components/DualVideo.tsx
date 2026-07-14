"use client";

import { useEffect, useRef, useState } from "react";
import { VIDEO_LEFT, VIDEO_RIGHT } from "@/const/assets";

type Side = "left" | "right";

const SEEK_EPS = 1 / 24;

function seekVideo(video: HTMLVideoElement, time: number) {
  if (!video.duration || video.seeking) return;
  if (Math.abs(video.currentTime - time) < SEEK_EPS) return;
  const clamped = Math.min(Math.max(time, 0), video.duration);
  const fastSeek = (
    video as HTMLVideoElement & { fastSeek?: (t: number) => void }
  ).fastSeek;
  if (typeof fastSeek === "function") {
    fastSeek.call(video, clamped);
  } else {
    video.currentTime = clamped;
  }
}

export function DualVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLVideoElement>(null);
  const rightRef = useRef<HTMLVideoElement>(null);
  const cursorXRef = useRef(0);
  const activeSideRef = useRef<Side>("right");
  const rafRef = useRef(0);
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
      // Opacity + z-index only - never display:none (avoids blank blink).
      if (side === "left") {
        left.style.opacity = "1";
        left.style.zIndex = "2";
        right.style.opacity = "0";
        right.style.zIndex = "1";
      } else {
        left.style.opacity = "0";
        left.style.zIndex = "1";
        right.style.opacity = "1";
        right.style.zIndex = "2";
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

    // Desktop scrub by cursor X — continuous progress, no center snap-to-0.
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
      const x = cursorXRef.current;
      // Tiny hysteresis only — prevents left/right flicker, never seeks to 0.
      const hold = 4;

      let side = activeSideRef.current;
      if (x < center - hold) side = "right";
      else if (x > center + hold) side = "left";

      showSide(side);

      if (side === "right") {
        const progress = Math.min(1, Math.max(0, (center - x) / center));
        if (right.duration) seekVideo(right, progress * right.duration);
      } else {
        const progress = Math.min(1, Math.max(0, (x - center) / center));
        if (left.duration) seekVideo(left, progress * left.duration);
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
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden"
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
        style={{ opacity: 0, zIndex: 1 }}
      />
      <video
        ref={rightRef}
        src={VIDEO_RIGHT}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 1, zIndex: 2 }}
      />
    </div>
  );
}
