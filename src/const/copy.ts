export const CAPTION_TEXT =
  "When switching between videos near the center, do not reset currentTime to 0 abruptly. Add a small dead zone: if cursor is within +/-50px of center, keep both videos at currentTime = 0 and show whichever was last active.";

export const COLLECTION_LINE_1 = "ARCHIVE COLLECTION";
export const COLLECTION_LINE_2 = "PROMPT";
export const PRICE_TEXT = "$97,33";

export const CIRCLE_SYMBOLS = ["8", "$", "^^", "%", "/"] as const;

export const FOOTER_LEFT = "PRMPT (R) 2026";
export const FOOTER_RIGHT = "PRIVACY POLICY";

export const NAV_ABOUT = "ABOUT";
export const NAV_CART = "[ CART ]";
export const VIEW_LABEL = "view";

export const ENTER_EASE = [0.25, 0.1, 0.25, 1] as const;
export const ENTER_DURATION = 0.6;
