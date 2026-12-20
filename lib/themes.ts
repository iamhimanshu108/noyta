import type { Occasion } from "./types";
import { getTemplate, type Palette, type Template } from "./templates";

/* ---------------- Colour themes ---------------- */
export interface ColorTheme {
  id: string;
  nameEn: string;
  nameHi: string;
  palette: Palette;
  memorial?: boolean; // shown first (and only these + neutrals) for death cards
}

const P = (bg: string, bg2: string, ink: string, accent: string, accent2: string): Palette => ({ bg, bg2, ink, accent, accent2 });

export const COLOR_THEMES: ColorTheme[] = [
  { id: "maroon-gold", nameEn: "Maroon & Gold", nameHi: "मैरून और सुनहरा", palette: P("#5c0f1b", "#8a1c2b", "#fbe9c6", "#e2b44a", "#f6d47a") },
  { id: "sindoor-red", nameEn: "Sindoor Red", nameHi: "सिंदूरी लाल", palette: P("#a3121f", "#d22a2f", "#fff2d6", "#f6c95a", "#ffe29a") },
  { id: "rani-pink", nameEn: "Rani Pink", nameHi: "रानी गुलाबी", palette: P("#8c0f4f", "#c2185b", "#fff0f6", "#f5c76a", "#ffd6e7") },
  { id: "saffron", nameEn: "Saffron Glow", nameHi: "केसरिया", palette: P("#b84a00", "#f08a00", "#fff6e5", "#ffe08a", "#fff3c4") },
  { id: "haldi-yellow", nameEn: "Haldi Yellow", nameHi: "हल्दी पीला", palette: P("#fff4c2", "#ffd84d", "#5a3300", "#c05a00", "#2e7d32") },
  { id: "mehendi-green", nameEn: "Mehendi Green", nameHi: "मेहंदी हरा", palette: P("#2f4a12", "#557a1f", "#fbf6dc", "#e8c55a", "#f3e49a") },
  { id: "emerald", nameEn: "Emerald & Ivory", nameHi: "पन्ना हरा", palette: P("#0b4d3c", "#0f6b52", "#fdf6e3", "#e0c068", "#f3e4b0") },
  { id: "peacock-teal", nameEn: "Peacock Teal", nameHi: "मोरपंखी", palette: P("#063b45", "#0b6e78", "#f0f7f2", "#e0bc5e", "#3fc5b0") },
  { id: "royal-blue", nameEn: "Royal Blue", nameHi: "शाही नीला", palette: P("#0b1f5c", "#1d47a3", "#eef3ff", "#e0bd62", "#8fb3ff") },
  { id: "royal-purple", nameEn: "Royal Purple", nameHi: "शाही बैंगनी", palette: P("#2e0f4f", "#5b2a8c", "#f6efff", "#e9c46a", "#d4b3ff") },
  { id: "midnight-gold", nameEn: "Midnight & Gold", nameHi: "काला और सुनहरा", palette: P("#0d0d12", "#24202e", "#f4e7c5", "#d8b25a", "#fff1b8") },
  { id: "ivory-gold", nameEn: "Ivory & Gold", nameHi: "आइवरी और सुनहरा", palette: P("#fffaf0", "#f4e8cf", "#3d2b14", "#b8892e", "#d9b77a") },
  { id: "blush", nameEn: "Blush Pastel", nameHi: "हल्का गुलाबी", palette: P("#fff5f6", "#fbdfe5", "#5a3d48", "#c97a8e", "#9cbfa7") },
  { id: "lavender", nameEn: "Lavender", nameHi: "लैवेंडर", palette: P("#f6f1ff", "#e3d8fb", "#3c2f5c", "#8a6fd1", "#e7a6c6") },
  { id: "mint", nameEn: "Mint Fresh", nameHi: "पुदीना", palette: P("#f0fbf6", "#d3f2e4", "#1f4034", "#2e9e74", "#f2a65a") },
  { id: "sky", nameEn: "Sky Blue", nameHi: "आसमानी", palette: P("#eef7ff", "#cfe6ff", "#1f3557", "#3b82d6", "#f59ac0") },
  { id: "peach", nameEn: "Peach Sunset", nameHi: "आड़ू", palette: P("#fff3ea", "#ffd4bd", "#5a2c1a", "#e0673a", "#c99a2e") },
  { id: "white-grey", nameEn: "White & Grey", nameHi: "सफ़ेद और ग्रे", palette: P("#ffffff", "#eeeeec", "#222222", "#6d6d6d", "#bdbdbd"), memorial: true },
  { id: "white-saffron", nameEn: "White & Saffron", nameHi: "सफ़ेद और केसरी", palette: P("#fffdf7", "#f6efe0", "#2b2418", "#d98a1e", "#e9c27a"), memorial: true },
  { id: "soft-green", nameEn: "Soft Sage", nameHi: "हल्का हरा", palette: P("#f4f7f3", "#e1e9df", "#1f2a24", "#5f7d6a", "#a9bdb0"), memorial: true },
  { id: "dove-blue", nameEn: "Dove Blue", nameHi: "हल्का नीला", palette: P("#f3f6fa", "#dfe7f1", "#1f2a38", "#5a7395", "#a8b9cf"), memorial: true },
  { id: "charcoal", nameEn: "Charcoal & Gold", nameHi: "चारकोल", palette: P("#1d1d1f", "#323236", "#efefef", "#e0b45a", "#9a9a9a"), memorial: true },
];

export function themesFor(occasion: Occasion): ColorTheme[] {
  return occasion === "death" ? COLOR_THEMES.filter((t) => t.memorial) : COLOR_THEMES.filter((t) => !t.memorial);
}

/* ---------------- Backgrounds ---------------- */
export type BackgroundId =
  | "default" | "silk" | "mandala" | "damask" | "bandhani" | "leheriya" | "jaali"
  | "paisley" | "stars" | "floral" | "sparkle" | "watercolour" | "rays" | "plain";

export interface Background { id: BackgroundId; nameEn: string; nameHi: string; memorialOk?: boolean }

export const BACKGROUNDS: Background[] = [
  { id: "default", nameEn: "Design default", nameHi: "डिज़ाइन जैसा", memorialOk: true },
  { id: "silk", nameEn: "Silk sheen", nameHi: "रेशमी चमक", memorialOk: true },
  { id: "mandala", nameEn: "Mandala", nameHi: "मंडला", memorialOk: true },
  { id: "damask", nameEn: "Damask", nameHi: "दमास्क" },
  { id: "bandhani", nameEn: "Bandhani dots", nameHi: "बांधनी" },
  { id: "leheriya", nameEn: "Leheriya waves", nameHi: "लहरिया" },
  { id: "jaali", nameEn: "Jaali lattice", nameHi: "जाली", memorialOk: true },
  { id: "paisley", nameEn: "Paisley", nameHi: "पैस्ले" },
  { id: "floral", nameEn: "Little flowers", nameHi: "छोटे फूल", memorialOk: true },
  { id: "stars", nameEn: "Stars", nameHi: "तारे", memorialOk: true },
  { id: "sparkle", nameEn: "Gold sparkle", nameHi: "सुनहरी चमक" },
  { id: "watercolour", nameEn: "Watercolour", nameHi: "वॉटरकलर", memorialOk: true },
  { id: "rays", nameEn: "Sun rays", nameHi: "किरणें" },
  { id: "plain", nameEn: "Plain colour", nameHi: "सादा रंग", memorialOk: true },
];

export function backgroundsFor(occasion: Occasion): Background[] {
  return occasion === "death" ? BACKGROUNDS.filter((b) => b.memorialOk) : BACKGROUNDS;
}

/* ---------------- Name lettering ---------------- */
export type NameStyle = "default" | "foil" | "shadow" | "plain";
export const NAME_STYLES: { id: NameStyle; nameEn: string; nameHi: string }[] = [
  { id: "default", nameEn: "Design default", nameHi: "डिज़ाइन जैसा" },
  { id: "foil", nameEn: "Gold foil", nameHi: "सुनहरी पन्नी" },
  { id: "shadow", nameEn: "Soft shadow", nameHi: "छाया" },
  { id: "plain", nameEn: "Plain", nameHi: "सादा" },
];

export interface ResolvedLook {
  tpl: Template;
  palette: Palette;
  background: BackgroundId;
  nameStyle: Exclude<NameStyle, "default">;
}

/** True when a colour is dark (used to pick foil vs shadow defaults). */
export function isDark(hex: string): boolean {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

export function resolveLook(templateId: string, theme: { palette?: string; background?: string; nameStyle?: string } | undefined): ResolvedLook {
  const tpl = getTemplate(templateId);
  const ct = COLOR_THEMES.find((c) => c.id === theme?.palette);
  const palette = ct ? ct.palette : tpl.palette;
  const bgOk = BACKGROUNDS.find((b) => b.id === theme?.background);
  const background = (bgOk ? bgOk.id : "default") === "default" ? tpl.background ?? "silk" : (bgOk!.id as BackgroundId);
  const ns = NAME_STYLES.find((n) => n.id === theme?.nameStyle)?.id ?? "default";
  const nameStyle = ns === "default" ? (tpl.occasion === "death" ? "plain" : isDark(palette.bg) ? "foil" : "shadow") : ns;
  return { tpl, palette, background, nameStyle };
}

/** Mix a colour toward white (t > 0) or black (t < 0). */
export function shade(hex: string, t: number): string {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(t >= 0 ? v + (255 - v) * t : v * (1 + t)));
  return "#" + ch.map((v) => v.toString(16).padStart(2, "0")).join("");
}
