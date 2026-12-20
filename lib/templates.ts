import type { Occasion, Religion } from "./types";
import type { BackgroundId } from "./themes";

export type Ornament =
  | "royal" | "classic" | "marigold" | "temple" | "jaali" | "pastel" | "madhubani"
  | "mandap" | "paisley" | "peacock" | "lights" | "photo" | "velvet" | "floralArch"
  | "minimal" | "polaroid" | "palace" | "diya" | "balloons" | "jungle" | "crown"
  | "confetti" | "garden" | "kalash" | "collage" | "garland" | "lotus" | "plain";

export type NewOrnament = "mandala" | "bandhani" | "banarasi" | "rangoli" | "artdeco" | "lily" | "clouds" | "space" | "rainbow";
export const NEW_ORNAMENTS: NewOrnament[] = ["mandala", "bandhani", "banarasi", "rangoli", "artdeco", "lily", "clouds", "space", "rainbow"];
export function isNewOrnament(o: string): o is NewOrnament {
  return (NEW_ORNAMENTS as string[]).includes(o);
}

export type TitleFont = "script" | "serif" | "deva" | "display" | "fun";

export interface Palette {
  bg: string; // main background
  bg2: string; // secondary / gradient end
  ink: string; // body text
  accent: string; // gold / highlight
  accent2: string; // secondary decoration
}

export interface Template {
  id: string;
  occasion: Occasion;
  nameEn: string;
  nameHi: string;
  descEn: string;
  ornament: Ornament | NewOrnament;
  font: TitleFont;
  palette: Palette;
  religions?: Religion[]; // undefined = all religions
  usesPhoto?: boolean;
  background?: BackgroundId; // default background pattern
  isNew?: boolean;
}

const P = (bg: string, bg2: string, ink: string, accent: string, accent2: string): Palette => ({ bg, bg2, ink, accent, accent2 });

export const TEMPLATES: Template[] = [
  // ---------- Marriage ----------
  { id: "m1-royal-rajasthani", occasion: "marriage", nameEn: "Royal Rajasthani", nameHi: "राजसी राजस्थानी", descEn: "Jharokha arches, maroon and gold", ornament: "royal", font: "script", palette: P("#5c0f1b", "#8a1c2b", "#fbe9c6", "#e2b44a", "#f6d47a"), background: "damask" },
  { id: "m2-ganesha-classic", occasion: "marriage", nameEn: "Classic Red", nameHi: "पारंपरिक लाल", descEn: "Big top symbol, gold border on red", ornament: "classic", font: "deva", palette: P("#a3121f", "#c8202e", "#fff2d6", "#f2c14e", "#ffde8a"), background: "silk" },
  { id: "m3-floral-marigold", occasion: "marriage", nameEn: "Floral Marigold", nameHi: "गेंदा फूल", descEn: "Genda garlands and toran on cream", ornament: "marigold", font: "serif", palette: P("#fff6e3", "#ffe8bf", "#6b2a0b", "#f08a00", "#c0392b"), background: "floral" },
  { id: "m4-south-temple", occasion: "marriage", nameEn: "South Indian Temple", nameHi: "दक्षिण भारतीय मंदिर", descEn: "Gopuram, kolam border, kasavu gold", ornament: "temple", font: "serif", palette: P("#fffaf0", "#f6ecd2", "#3d2b0a", "#c99a2e", "#2f6b2f"), background: "jaali" },
  { id: "m5-mughal-jaali", occasion: "marriage", nameEn: "Mughal Jaali", nameHi: "मुगल जाली", descEn: "Arched jaali frame, emerald and ivory", ornament: "jaali", font: "script", palette: P("#0b4d3c", "#0f6b52", "#fdf6e3", "#e0c068", "#f3e4b0"), religions: ["muslim"], background: "jaali" },
  { id: "m6-pastel-modern", occasion: "marriage", nameEn: "Pastel Modern", nameHi: "पेस्टल मॉडर्न", descEn: "Watercolour florals, monogram", ornament: "pastel", font: "script", palette: P("#fdf3f4", "#f6e1e6", "#5a3d48", "#c98b9b", "#9cbfa7"), background: "watercolour" },
  { id: "m7-madhubani", occasion: "marriage", nameEn: "Madhubani Folk", nameHi: "मधुबनी लोक कला", descEn: "Mithila-style fish and patterns", ornament: "madhubani", font: "deva", palette: P("#fff3d6", "#ffe4a8", "#2b1a0e", "#d1261f", "#1f5aa6"), background: "plain" },
  { id: "m8-mandap", occasion: "marriage", nameEn: "Mandap Illustration", nameHi: "मंडप", descEn: "Illustrated mandap canopy", ornament: "mandap", font: "serif", palette: P("#fff1e0", "#ffd9b0", "#5a1a0a", "#d4442a", "#e8a33b"), background: "rays" },
  { id: "m9-paisley-mehendi", occasion: "marriage", nameEn: "Paisley Mehendi", nameHi: "पैस्ले मेहंदी", descEn: "Henna paisley pattern", ornament: "paisley", font: "script", palette: P("#f4ecd0", "#e6d8a8", "#3e3a12", "#7a8a1e", "#a5562b"), background: "paisley" },
  { id: "m10-lotus-peacock", occasion: "marriage", nameEn: "Lotus and Peacock", nameHi: "कमल और मोर", descEn: "Teal and gold peacock feathers", ornament: "peacock", font: "serif", palette: P("#063b45", "#0b5e6b", "#f0f7f2", "#d9b45a", "#3fb5a0"), background: "silk" },
  { id: "m11-mandala-gold", occasion: "marriage", nameEn: "Mandala Gold", nameHi: "स्वर्ण मंडला", descEn: "Rising gold mandala on deep maroon", ornament: "mandala", font: "script", palette: P("#4a0a1a", "#7a1430", "#fbe9c6", "#e8c065", "#f6d98f"), background: "silk", isNew: true },
  { id: "m12-bandhani-rajwada", occasion: "marriage", nameEn: "Bandhani Rajwada", nameHi: "बांधनी राजवाड़ा", descEn: "Tie-dye border and festive bunting", ornament: "bandhani", font: "deva", palette: P("#fff3e0", "#ffe0b8", "#5a1a0a", "#c2185b", "#f6a821"), background: "bandhani", isNew: true },
  { id: "m13-banarasi-silk", occasion: "marriage", nameEn: "Banarasi Silk", nameHi: "बनारसी सिल्क", descEn: "Saree border with zari butis", ornament: "banarasi", font: "serif", palette: P("#7a0d2e", "#9c1442", "#fff1dc", "#e3b552", "#f7d98f"), background: "silk", isNew: true },
  { id: "m14-haldi-rangoli", occasion: "marriage", nameEn: "Haldi Rangoli", nameHi: "हल्दी रंगोली", descEn: "Bright rangoli corners, haldi yellow", ornament: "rangoli", font: "deva", palette: P("#fff6c9", "#ffe066", "#5a3300", "#e8590c", "#2b8a3e"), background: "floral", isNew: true },
  { id: "m15-leheriya-pink", occasion: "marriage", nameEn: "Leheriya Pink", nameHi: "लहरिया गुलाबी", descEn: "Rani pink waves with jharokha arches", ornament: "royal", font: "script", palette: P("#8c0f4f", "#c2185b", "#fff0f6", "#f5c76a", "#ffd6e7"), background: "leheriya", isNew: true },

  // ---------- Reception ----------
  { id: "r1-golden-night", occasion: "reception", nameEn: "Golden Night", nameHi: "सुनहरी रात", descEn: "Black and gold, fairy lights", ornament: "lights", font: "script", palette: P("#0d0d12", "#1d1b26", "#f4e7c5", "#d8b25a", "#fff1b8"), background: "sparkle" },
  { id: "r2-couple-photo", occasion: "reception", nameEn: "Couple Photo Hero", nameHi: "युगल फोटो", descEn: "Your couple photo, soft frame", ornament: "photo", font: "script", palette: P("#fbf7f2", "#efe6da", "#3a2c22", "#b8925a", "#d9c3a5"), usesPhoto: true, background: "silk" },
  { id: "r3-royal-velvet", occasion: "reception", nameEn: "Royal Velvet", nameHi: "शाही मखमल", descEn: "Wine-red velvet, gold foil look", ornament: "velvet", font: "serif", palette: P("#4a0b1e", "#701432", "#fbe7cf", "#e4be6a", "#f7d98f"), background: "damask" },
  { id: "r4-floral-arch", occasion: "reception", nameEn: "Floral Arch", nameHi: "फूलों का तोरण", descEn: "Rose and jasmine arch", ornament: "floralArch", font: "script", palette: P("#fffaf6", "#fbeee8", "#4c2a33", "#d76a86", "#7fa36b"), background: "watercolour" },
  { id: "r5-walima", occasion: "reception", nameEn: "Walima Elegance", nameHi: "वलीमा", descEn: "Emerald, crescent and lanterns", ornament: "jaali", font: "serif", palette: P("#083d33", "#0d5a4a", "#fbf3dc", "#dcbf6a", "#f6e6ad"), religions: ["muslim"], background: "stars" },
  { id: "r6-minimal-ivory", occasion: "reception", nameEn: "Minimal Ivory", nameHi: "सादा आइवरी", descEn: "Clean ivory card, serif names", ornament: "minimal", font: "serif", palette: P("#fbf8f1", "#f3ede0", "#2d2a26", "#a88b4f", "#cbb98f"), background: "silk" },
  { id: "r7-polaroid", occasion: "reception", nameEn: "Polaroid Story", nameHi: "यादों की तस्वीरें", descEn: "Scattered photo memories", ornament: "polaroid", font: "fun", palette: P("#f6efe6", "#eadfce", "#3b2f2a", "#c0574a", "#5a8f9b"), usesPhoto: true, background: "plain" },
  { id: "r8-palace-lawn", occasion: "reception", nameEn: "Palace Lawn", nameHi: "महल का लॉन", descEn: "Palace silhouette at dusk", ornament: "palace", font: "serif", palette: P("#1c2a4a", "#3b4f7d", "#fff6e0", "#f3c76b", "#ff9a6b"), background: "stars" },
  { id: "r9-peacock-blue", occasion: "reception", nameEn: "Peacock Blue", nameHi: "मोरपंखी नीला", descEn: "Royal blue with peacock feathers", ornament: "peacock", font: "script", palette: P("#0b1f5c", "#173a8a", "#eef3ff", "#d8b45a", "#2cb5a3"), background: "paisley" },
  { id: "r10-diya-glow", occasion: "reception", nameEn: "Diya Glow", nameHi: "दीयों की रोशनी", descEn: "Rows of diyas and warm light", ornament: "diya", font: "deva", palette: P("#3a1405", "#6b2a0a", "#ffeccc", "#ffb02e", "#ff7a1a"), background: "sparkle" },
  { id: "r11-art-deco", occasion: "reception", nameEn: "Art Deco Champagne", nameHi: "आर्ट डेको", descEn: "Gatsby-style gold fan and lines", ornament: "artdeco", font: "serif", palette: P("#101820", "#1f2d3a", "#f3e9d2", "#d9b46a", "#f2d99a"), background: "sparkle", isNew: true },
  { id: "r12-midnight-mandala", occasion: "reception", nameEn: "Midnight Mandala", nameHi: "रात्रि मंडला", descEn: "Royal purple with a gold mandala", ornament: "mandala", font: "script", palette: P("#2e0f4f", "#5b2a8c", "#f6efff", "#e9c46a", "#d4b3ff"), background: "stars", isNew: true },
  { id: "r13-banarasi-emerald", occasion: "reception", nameEn: "Banarasi Emerald", nameHi: "बनारसी पन्ना", descEn: "Emerald silk with zari border", ornament: "banarasi", font: "script", palette: P("#0b4d3c", "#0f6b52", "#fdf6e3", "#e0c068", "#f3e4b0"), background: "damask", isNew: true },
  { id: "r14-blush-deco", occasion: "reception", nameEn: "Blush Deco", nameHi: "ब्लश डेको", descEn: "Soft blush and rose-gold lines", ornament: "artdeco", font: "script", palette: P("#fff5f4", "#f8dcd8", "#5a3a3a", "#c08a6e", "#e6b7a9"), background: "watercolour", isNew: true },

  // ---------- Birthday ----------
  { id: "b1-first-birthday", occasion: "birthday", nameEn: "First Birthday", nameHi: "पहला जन्मदिन", descEn: "Baby photo, pastel balloons, moon and stars", ornament: "balloons", font: "fun", palette: P("#eef6ff", "#fde9f1", "#2f3b5c", "#7aa7e8", "#f49cbb"), usesPhoto: true, background: "stars" },
  { id: "b2-kids-jungle", occasion: "birthday", nameEn: "Kids Jungle", nameHi: "जंगल पार्टी", descEn: "Bright jungle leaves and fun", ornament: "jungle", font: "fun", palette: P("#fff8dc", "#e5f6c9", "#1f3a12", "#3a9a2a", "#ff8a1f"), background: "plain" },
  { id: "b3-royal-prince", occasion: "birthday", nameEn: "Little Prince / Princess", nameHi: "राजकुमार / राजकुमारी", descEn: "Crown, gold and pink", ornament: "crown", font: "script", palette: P("#fff0f5", "#ffd9e6", "#5a1f3a", "#d8a840", "#e86a9a"), background: "sparkle" },
  { id: "b4-elegant-adult", occasion: "birthday", nameEn: "Elegant Black and Gold", nameHi: "सुरुचिपूर्ण", descEn: "Black and gold for adults", ornament: "lights", font: "serif", palette: P("#111111", "#262222", "#f2e6c8", "#d4af37", "#f8e08e"), background: "sparkle" },
  { id: "b5-sweet-confetti", occasion: "birthday", nameEn: "Sweet 16 / 18 Confetti", nameHi: "कॉन्फ़ेटी पार्टी", descEn: "Neon colours and confetti", ornament: "confetti", font: "fun", palette: P("#1b1036", "#3a1a6b", "#ffffff", "#ff3fa4", "#2ee6d6"), background: "plain" },
  { id: "b6-shashtipurti", occasion: "birthday", nameEn: "50th / 60th Shashtipurti", nameHi: "षष्ठिपूर्ति", descEn: "Marigold and blessings for elders", ornament: "marigold", font: "deva", palette: P("#fff4dc", "#ffe1a6", "#5a2a05", "#e07b00", "#b0301f"), usesPhoto: true, background: "rays" },
  { id: "b7-floral-garden", occasion: "birthday", nameEn: "Floral Garden", nameHi: "फूलों का बगीचा", descEn: "Watercolour flowers, any age", ornament: "garden", font: "script", palette: P("#fbfaf4", "#eef4e6", "#34402a", "#d9738b", "#86a86b"), background: "watercolour" },
  { id: "b8-sanskar-kalash", occasion: "birthday", nameEn: "Naamkaran / Mundan / Annaprashan", nameHi: "नामकरण / मुंडन / अन्नप्राशन", descEn: "Kalash and tradition", ornament: "kalash", font: "deva", palette: P("#fff7e6", "#ffe9bd", "#5c2a00", "#d9822b", "#2e7d32"), religions: ["hindu", "jain", "buddhist"], background: "mandala" },
  { id: "b9-aqiqah", occasion: "birthday", nameEn: "Aqiqah", nameHi: "अक़ीक़ा", descEn: "Crescent and soft green", ornament: "jaali", font: "serif", palette: P("#eef7ef", "#d8eedb", "#1f3d2a", "#b99a45", "#5fa56f"), religions: ["muslim"], background: "jaali" },
  { id: "b10-photo-collage", occasion: "birthday", nameEn: "Photo Collage", nameHi: "फोटो कोलाज", descEn: "Photo grid with a big age number", ornament: "collage", font: "display", palette: P("#fffdf8", "#f4efe6", "#222222", "#ff6b3d", "#3d7eff"), usesPhoto: true, background: "plain" },
  { id: "b11-space-explorer", occasion: "birthday", nameEn: "Space Explorer", nameHi: "अंतरिक्ष यात्री", descEn: "Rocket, planets and stars", ornament: "space", font: "fun", palette: P("#0b1440", "#1e2a78", "#ffffff", "#ffd43b", "#ff6b9a"), background: "stars", isNew: true },
  { id: "b12-rainbow-dreams", occasion: "birthday", nameEn: "Rainbow Dreams", nameHi: "इंद्रधनुष", descEn: "Rainbow, clouds and pastel stars", ornament: "rainbow", font: "fun", palette: P("#f3f9ff", "#fdeef6", "#2f3b5c", "#7048e8", "#f783ac"), background: "plain", isNew: true },
  { id: "b13-mandala-milestone", occasion: "birthday", nameEn: "Mandala Milestone", nameHi: "मंडला उत्सव", descEn: "Elegant mandala for 25th, 50th, 75th", ornament: "mandala", font: "serif", palette: P("#063b45", "#0b6e78", "#f0f7f2", "#e0bc5e", "#3fc5b0"), background: "silk", isNew: true },
  { id: "b14-rangoli-party", occasion: "birthday", nameEn: "Rangoli Party", nameHi: "रंगोली पार्टी", descEn: "Colourful rangoli for any age", ornament: "rangoli", font: "fun", palette: P("#fff8ef", "#ffe8d1", "#3b1f0e", "#e64980", "#fab005"), background: "floral", isNew: true },

  // ---------- Death / memorial ----------
  { id: "d1-shraddhanjali-photo", occasion: "death", nameEn: "Shraddhanjali Photo", nameHi: "श्रद्धांजलि फोटो", descEn: "Framed photo with garland", ornament: "garland", font: "serif", palette: P("#f7f6f2", "#e9e7e0", "#2b2b2b", "#8a8a8a", "#f2a516"), usesPhoto: true, background: "silk" },
  { id: "d2-prarthana-sabha", occasion: "death", nameEn: "Prarthana Sabha", nameHi: "प्रार्थना सभा", descEn: "Prayer meet with venue and time", ornament: "plain", font: "serif", palette: P("#ffffff", "#f0f0ee", "#222222", "#6d6d6d", "#b8b8b8"), usesPhoto: true, background: "plain" },
  { id: "d3-uthavna", occasion: "death", nameEn: "Uthavna / Chautha", nameHi: "उठावना / चौथा", descEn: "Post-cremation ceremony", ornament: "diya", font: "deva", palette: P("#f3f1ec", "#e4e0d6", "#2a2a2a", "#a07a3a", "#d9a441"), religions: ["hindu", "jain"], usesPhoto: true, background: "mandala" },
  { id: "d4-terahvi", occasion: "death", nameEn: "Terahvi / Brahmbhoj", nameHi: "तेरहवीं / ब्रह्मभोज", descEn: "13th-day ceremony", ornament: "minimal", font: "deva", palette: P("#fbfbf8", "#eeeeea", "#262626", "#7c7c7c", "#c9c9c9"), religions: ["hindu"], usesPhoto: true, background: "silk" },
  { id: "d5-inna-lillahi", occasion: "death", nameEn: "Inna Lillahi", nameHi: "इन्ना लिल्लाहि", descEn: "Muslim condolence notice", ornament: "jaali", font: "serif", palette: P("#f4f6f4", "#e3e8e4", "#1f2a24", "#5f7d6a", "#a9bdb0"), religions: ["muslim"], background: "jaali" },
  { id: "d6-fateha", occasion: "death", nameEn: "Fateha / Soyem / Chehlum", nameHi: "फ़ातिहा / सोयम / चेहलुम", descEn: "Prayer gathering, 3rd and 40th day", ornament: "plain", font: "serif", palette: P("#f6f8f6", "#e6ece8", "#1d2b23", "#4f6f5c", "#9fb8a8"), religions: ["muslim"], background: "plain" },
  { id: "d7-lotus-remembrance", occasion: "death", nameEn: "Lotus Remembrance", nameHi: "कमल स्मृति", descEn: "Lotus and lamp", ornament: "lotus", font: "serif", palette: P("#f8f6f2", "#ece6dc", "#2c2a26", "#b0855a", "#e0b9a0"), religions: ["buddhist"], usesPhoto: true, background: "watercolour" },
  { id: "d8-jain-samadhi", occasion: "death", nameEn: "Bhavpurna Shraddhanjali", nameHi: "भावपूर्ण श्रद्धांजलि", descEn: "White and saffron, Navkar Mantra", ornament: "kalash", font: "deva", palette: P("#fffdf7", "#f6efe0", "#2b2418", "#d98a1e", "#e9c27a"), religions: ["jain"], usesPhoto: true, background: "mandala" },
  { id: "d9-diya-memorial", occasion: "death", nameEn: "Diya Memorial", nameHi: "दीया स्मृति", descEn: "Single diya and photo", ornament: "garland", font: "serif", palette: P("#1d1d1f", "#2e2e31", "#efefef", "#f0b44a", "#9a9a9a"), usesPhoto: true, background: "stars" },
  { id: "d10-simple-notice", occasion: "death", nameEn: "Simple Text Notice", nameHi: "सादा सूचना", descEn: "No photo, easy to forward", ornament: "plain", font: "serif", palette: P("#ffffff", "#f5f5f5", "#1a1a1a", "#555555", "#bbbbbb"), background: "plain" },
  { id: "d11-white-lily", occasion: "death", nameEn: "White Lily", nameHi: "सफ़ेद लिली", descEn: "Lilies on soft sage", ornament: "lily", font: "serif", palette: P("#f4f7f3", "#e1e9df", "#1f2a24", "#5f7d6a", "#c9a227"), background: "watercolour", usesPhoto: true, isNew: true },
  { id: "d12-peaceful-sky", occasion: "death", nameEn: "Peaceful Sky", nameHi: "शांत आकाश", descEn: "Clouds, soft light and a dove", ornament: "clouds", font: "serif", palette: P("#e9f1fa", "#cfdff0", "#1f2a38", "#5a7395", "#a8b9cf"), background: "plain", usesPhoto: true, isNew: true },
  { id: "d13-shanti-mandala", occasion: "death", nameEn: "Shanti Mandala", nameHi: "शांति मंडला", descEn: "Calm mandala in white and saffron", ornament: "mandala", font: "deva", palette: P("#fffdf7", "#f6efe0", "#2b2418", "#c98a2e", "#e9c27a"), background: "silk", religions: ["hindu", "jain", "buddhist"], usesPhoto: true, isNew: true },
];

export function getTemplate(id: string): Template {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

export function templatesFor(occasion: Occasion, religion: Religion): Template[] {
  return TEMPLATES.filter((t) => t.occasion === occasion && (!t.religions || t.religions.includes(religion)));
}

// ---------------- Religion layer ----------------
export interface ReligionLayer {
  blessingHi: string;
  blessingEn: string;
  blessingNative?: string; // e.g. Arabic
  symbol: "om" | "ganesh" | "crescent" | "chakra" | "jain";
  eventWords: string[];
  eventWordsHi: string[];
  memorialHi: string;
  memorialEn: string;
}

export const RELIGIONS: Record<Religion, ReligionLayer> = {
  hindu: {
    blessingHi: "॥ श्री गणेशाय नमः ॥",
    blessingEn: "With the blessings of Lord Ganesha",
    symbol: "ganesh",
    eventWords: ["Tilak", "Haldi", "Mehendi", "Sangeet", "Baraat", "Phere", "Vidaai", "Reception"],
    eventWordsHi: ["तिलक", "हल्दी", "मेहंदी", "संगीत", "बारात", "फेरे", "विदाई", "रिसेप्शन"],
    memorialHi: "॥ ॐ शान्ति ॥",
    memorialEn: "Om Shanti",
  },
  muslim: {
    blessingHi: "बिस्मिल्लाह हिर्रहमान निर्रहीम",
    blessingEn: "In the name of Allah, the Most Gracious, the Most Merciful",
    blessingNative: "بسم الله الرحمن الرحيم",
    symbol: "crescent",
    eventWords: ["Mehendi", "Manjha", "Nikah", "Rukhsati", "Walima", "Reception"],
    eventWordsHi: ["मेहंदी", "मांझा", "निकाह", "रुख़सती", "वलीमा", "रिसेप्शन"],
    memorialHi: "इन्ना लिल्लाहि व इन्ना इलैहि राजिऊन",
    memorialEn: "Inna Lillahi wa Inna Ilayhi Raji'un",
  },
  buddhist: {
    blessingHi: "॥ नमो बुद्धाय ॥",
    blessingEn: "Namo Buddhaya",
    symbol: "chakra",
    eventWords: ["Buddha Vandana", "Mangal Parinay", "Paritta Blessing", "Reception"],
    eventWordsHi: ["बुद्ध वंदना", "मंगल परिणय", "परित्राण पाठ", "रिसेप्शन"],
    memorialHi: "॥ भवतु सब्ब मंगलं ॥",
    memorialEn: "May all beings be at peace",
  },
  jain: {
    blessingHi: "॥ णमो अरिहंताणं ॥",
    blessingEn: "With the blessings of the Tirthankaras",
    symbol: "jain",
    eventWords: ["Vinayakyantra Puja", "Mehendi", "Sangeet", "Lagna", "Mandap", "Bhakti Sandhya", "Reception"],
    eventWordsHi: ["विनायकयंत्र पूजा", "मेहंदी", "संगीत", "लग्न", "मंडप", "भक्ति संध्या", "रिसेप्शन"],
    memorialHi: "॥ णमो अरिहंताणं ॥",
    memorialEn: "Navkar Mantra",
  },
};

export const OCCASION_FUNCTIONS: Record<Occasion, { en: string[]; hi: string[] }> = {
  marriage: { en: [], hi: [] }, // uses religion eventWords
  reception: { en: ["Reception", "Dinner", "Walima", "Sangeet Night", "Cocktail"], hi: ["रिसेप्शन", "प्रीतिभोज", "वलीमा", "संगीत संध्या", "कॉकटेल"] },
  birthday: { en: ["Cake Cutting", "Puja / Havan", "Dinner", "Party", "Games"], hi: ["केक कटिंग", "पूजा / हवन", "प्रीतिभोज", "पार्टी", "खेल"] },
  death: { en: ["Prayer Meet", "Uthavna", "Chautha", "Terahvi", "Fateha", "Chehlum", "Bhajan Sandhya"], hi: ["प्रार्थना सभा", "उठावना", "चौथा", "तेरहवीं", "फ़ातिहा", "चेहलुम", "भजन संध्या"] },
};
