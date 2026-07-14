"use client";

import { useEffect, useRef, useState } from "react";
import { Caption } from "@/components/Caption";
import { CustomCursor } from "@/components/CustomCursor";
import { DualVideo } from "@/components/DualVideo";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";
import { OutroFooter } from "@/components/OutroFooter";
import { OutroOverlay } from "@/components/OutroOverlay";
import { ProductInfo } from "@/components/ProductInfo";
import { ViewButton } from "@/components/ViewButton";
import { BlackPanelGallery } from "@/sections/BlackPanelGallery";

export function ScrollCatalog() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const [cursorNone, setCursorNone] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setCursorNone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div
      id="scroll-spacer"
      ref={spacerRef}
      className="relative select-none bg-white"
      style={{
        height: "500vh",
        cursor: cursorNone ? "none" : "auto",
      }}
    >
      <CustomCursor />
      <Logo />
      <Caption />
      <HeaderNav />
      <ProductInfo />
      <ViewButton />
      <DualVideo />
      <BlackPanelGallery spacerRef={spacerRef} />
      <OutroOverlay />
      <OutroFooter />
    </div>
  );
}
