"use client";

import { useCallback, useRef, useState } from "react";
import { Caption } from "@/components/Caption";
import { CartModal } from "@/components/CartModal";
import { DualVideo } from "@/components/DualVideo";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";
import { LookModal } from "@/components/LookModal";
import { OutroFooter } from "@/components/OutroFooter";
import { OutroOverlay } from "@/components/OutroOverlay";
import { ProductInfo } from "@/components/ProductInfo";
import { ViewButton } from "@/components/ViewButton";
import {
  LOOK_ITEM_ID,
  LOOK_ITEM_NAME,
  LOOK_ITEM_PRICE,
} from "@/const/copy";
import { AboutSection } from "@/sections/AboutSection";
import { BlackPanelGallery } from "@/sections/BlackPanelGallery";
import type { CartItem } from "@/types/cart";

export function ScrollCatalog() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [lookOpen, setLookOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const openAbout = useCallback(() => setAboutOpen(true), []);
  const closeAbout = useCallback(() => setAboutOpen(false), []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openLook = useCallback(() => setLookOpen(true), []);
  const closeLook = useCallback(() => setLookOpen(false), []);

  const addLookToCart = useCallback(() => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === LOOK_ITEM_ID);
      if (existing) {
        return prev.map((item) =>
          item.id === LOOK_ITEM_ID
            ? { ...item, qty: item.qty + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: LOOK_ITEM_ID,
          name: LOOK_ITEM_NAME,
          price: LOOK_ITEM_PRICE,
          qty: 1,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div
      id="scroll-spacer"
      ref={spacerRef}
      className="relative select-none bg-white"
      style={{ height: "500vh" }}
    >
      <Logo />
      <Caption />
      <HeaderNav
        onAbout={openAbout}
        onCart={openCart}
        cartCount={cartCount}
      />
      <ProductInfo />
      <ViewButton onView={openLook} />
      <DualVideo />
      <BlackPanelGallery />
      <OutroOverlay />
      <OutroFooter />
      <CartModal
        open={cartOpen}
        items={cartItems}
        onClose={closeCart}
        onRemove={removeFromCart}
      />
      <AboutSection open={aboutOpen} onClose={closeAbout} />
      <LookModal
        open={lookOpen}
        onClose={closeLook}
        onAddToCart={addLookToCart}
      />
    </div>
  );
}
