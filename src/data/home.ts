import type { ImageId } from "./image-registry";

export const HERO = {
  eyebrow: "The Colour Issue — Spring / Summer 26",
  titleTop: "Loud Colour,",
  titleBottom: "Quiet",
  titleAccent: "Luxury.",
  kicker: "A wardrobe that smiles back",
  body: "Tailoring in tangerine, denim in cobalt, silk in every shade of summer — cut in Portugal, made to be lived in.",
  side: "Cut in Lisbon, worn everywhere",
  captions: [
    "Twelve colourways, one perfect cut — tailored by hand in Porto.",
    "Colour catches the light the way a good day catches you.",
    "Life's too short for beige.",
  ],
  /** Still layers used until public/video/hero.mp4 exists (the first and last frames match the clip's own first and last frames). */
  layers: ["hero-first-frame", "hero-last-frame", "hero-portrait"] as ImageId[],
};

export type Mood = { title: string; image: ImageId; href: string; tint: string };

export const MOODS: Mood[] = [
  { title: "Sunday Tailoring", image: "mood-tailoring", href: "/shop?category=tailoring", tint: "#FF5A1F" },
  { title: "Denim, Reworked", image: "mood-denim", href: "/shop?category=denim", tint: "#2E3FE8" },
  { title: "Silk & Slip", image: "mood-silk", href: "/shop?category=dresses", tint: "#EE2A7B" },
  { title: "Knit Club", image: "mood-knit", href: "/shop?category=knitwear", tint: "#D6F24B" },
  { title: "After Dark", image: "mood-evening", href: "/shop?category=evening", tint: "#0E6E55" },
  { title: "Resort Edit", image: "mood-resort", href: "/shop?category=separates", tint: "#FFD65C" },
];

export const SIGNATURES = [
  "riviera-linen-blazer",
  "cobalt-silk-slip-dress",
  "petal-boucle-jacket",
  "poppy-ruffle-maxi-dress",
  "marigold-trench-coat",
  "emerald-sequin-column-gown",
  "saffron-linen-suit",
  "lemon-pleated-midi-skirt",
  "chartreuse-cable-cardigan",
  "fuchsia-satin-wrap-dress",
];

export const NEW_ARRIVALS = [
  "riviera-linen-blazer",
  "saffron-linen-suit",
  "petal-boucle-jacket",
  "aqua-crochet-co-ord",
  "sorbet-stripe-knit-tee",
  "lilac-organza-blouse",
  "cherry-leather-shoulder-bag",
  "chartreuse-cable-cardigan",
];

export const BEST_SELLERS = [
  "poppy-ruffle-maxi-dress",
  "cobalt-silk-slip-dress",
  "ultramarine-flare-jeans",
  "fuchsia-satin-wrap-dress",
  "cobalt-camp-collar-shirt",
  "riviera-wide-leg-trouser",
  "marigold-trench-coat",
  "mint-terry-polo",
];

export const EVENING = {
  eyebrow: "After Dark",
  title: "The Evening Edit",
  body: "Sequins that catch every candle, satin that moves like water — for the nights you'll still be talking about in the morning.",
  features: ["evening-feature-1", "evening-feature-2", "evening-feature-3"] as ImageId[],
  products: [
    "emerald-sequin-column-gown",
    "fuchsia-satin-wrap-dress",
    "gilded-lame-midi-dress",
    "aubergine-velvet-tuxedo",
    "cobalt-silk-slip-dress",
  ],
};

export const TRENDING = [
  "lemon-pleated-midi-skirt",
  "ultramarine-flare-jeans",
  "lilac-organza-blouse",
  "cobalt-camp-collar-shirt",
  "sorbet-stripe-knit-tee",
  "chartreuse-cable-cardigan",
];

export const SUMMER_SPECIALS = [
  "aqua-crochet-co-ord",
  "mint-terry-polo",
  "riviera-wide-leg-trouser",
  "poppy-ruffle-maxi-dress",
  "marigold-trench-coat",
  "cherry-leather-shoulder-bag",
];

export const FORECAST = {
  label: "Season forecast",
  titleTop: "Spring–",
  titleBottom: "Summer",
  year: "2026",
  body: "Three moods for the season ahead — pulled from the atelier floor, not a mood board.",
  arches: [
    { title: "Citrus Tailoring", image: "forecast-citrus" as ImageId, speed: 0.9 },
    { title: "Cobalt Hour", image: "forecast-cobalt" as ImageId, speed: 1.25 },
    { title: "Petal Pink", image: "forecast-petal" as ImageId, speed: 1.05 },
  ],
};

export type Look = {
  id: string;
  name: string[];
  word: string;
  productSlug: string;
  price: number;
  rating: number;
  reviews: number;
  image: ImageId;
  color: { name: string; hex: string };
  tint: string;
  glow: string;
  description: string;
  features: { icon: "leaf" | "wind" | "sparkles" | "scissors" | "gem" | "droplets" | "feather" | "ruler"; label: string }[];
};

export const LOOKS: Look[] = [
  {
    id: "riviera",
    name: ["The Riviera", "Suit"],
    word: "Tangerine",
    productSlug: "riviera-linen-blazer",
    price: 560,
    rating: 4.9,
    reviews: 318,
    image: "look-tangerine",
    color: { name: "Tangerine", hex: "#FF5A1F" },
    tint: "#FBE6DA",
    glow: "#FF8A5C",
    description:
      "Linen-silk, double-breasted and softly structured — cut in Porto to move the way you do. Wear it together, or break it apart all summer.",
    features: [
      { icon: "leaf", label: "Linen-silk blend" },
      { icon: "scissors", label: "Half-canvas tailoring" },
      { icon: "ruler", label: "Free alterations" },
      { icon: "sparkles", label: "Made in Portugal" },
    ],
  },
  {
    id: "cobalt",
    name: ["The Cobalt", "Slip"],
    word: "Cobalt",
    productSlug: "cobalt-silk-slip-dress",
    price: 260,
    rating: 4.8,
    reviews: 412,
    image: "look-cobalt",
    color: { name: "Cobalt", hex: "#2E3FE8" },
    tint: "#E2E6FB",
    glow: "#6F7DF5",
    description:
      "Bias-cut from Italian deadstock silk in the bluest blue we could find. Pools like water, packs like a secret, goes everywhere.",
    features: [
      { icon: "droplets", label: "100% mulberry silk" },
      { icon: "wind", label: "Bias-cut drape" },
      { icon: "feather", label: "Featherlight" },
      { icon: "gem", label: "Made in Italy" },
    ],
  },
  {
    id: "petal",
    name: ["The Petal", "Set"],
    word: "Petal",
    productSlug: "petal-boucle-jacket",
    price: 420,
    rating: 4.7,
    reviews: 148,
    image: "look-petal",
    color: { name: "Petal", hex: "#F4A7BE" },
    tint: "#FBE4EB",
    glow: "#F58FB0",
    description:
      "A cropped bouclé jacket and matching mini in the softest pink — Old-Hollywood polish with a Sunday-morning attitude.",
    features: [
      { icon: "sparkles", label: "Cotton-silk bouclé" },
      { icon: "scissors", label: "Hand-frayed fringe" },
      { icon: "gem", label: "Gold-tone buttons" },
      { icon: "leaf", label: "Made in Portugal" },
    ],
  },
];

export type Edit = { title: string; meta: string; image: ImageId; href: string; tint: string };

export const EDITS: Edit[] = [
  { title: "The Wedding Guest", meta: "Silk, sorbet & a good heel", image: "edit-wedding-guest", href: "/shop?category=dresses", tint: "#BBA7FF" },
  { title: "Out of Office", meta: "Linen, stripes & long lunches", image: "edit-out-of-office", href: "/shop?category=separates", tint: "#34CBB8" },
  { title: "The New Suit", meta: "Tailoring that trades grey for joy", image: "edit-new-suit", href: "/shop?category=tailoring", tint: "#2E3FE8" },
  { title: "Private Atelier", meta: "Made-to-measure, made for you", image: "edit-atelier", href: "/about#atelier", tint: "#FF5A1F" },
];

export type Offer = {
  title: string;
  body: string;
  kicker: string;
  image: ImageId;
  bigType?: string;
  accent: string;
};

export const OFFERS: Offer[] = [
  { title: "Summer Silks", body: "Up to 40% off silk dresses & separates.", kicker: "Ends Sunday", image: "offer-silks", bigType: "−40%", accent: "#FF5A1F" },
  { title: "The Suit Deal", body: "Free tailoring with every suit, always.", kicker: "Always on", image: "offer-suit", accent: "#D6F24B" },
  { title: "Denim Days", body: "Any two denim pieces for $250.", kicker: "This week", image: "offer-denim", accent: "#2E3FE8" },
  { title: "Members First", body: "Join free for early access & a birthday gift.", kicker: "Free to join", image: "offer-members", accent: "#EE2A7B" },
  { title: "Gift & Get", body: "$50 back on every $250 gift card.", kicker: "Limited time", image: "offer-gift", accent: "#FFD65C" },
  { title: "Resort, Last Call", body: "Final sizes of the resort edit.", kicker: "While it lasts", image: "offer-resort", bigType: "SALE", accent: "#34CBB8" },
];

export type Chapter = {
  title: string;
  study: string;
  fabric: string;
  light: string;
  image: ImageId;
  tint: string;
  productSlug: string;
};

export const LOOKBOOK: Chapter[] = [
  { title: "First Light", study: "The Balcony Study", fabric: "Silk pyjama set", light: "Morning light", image: "lookbook-first-light", tint: "#E89A3C", productSlug: "lemon-pleated-midi-skirt" },
  { title: "Poolside", study: "The Pool Study", fabric: "Crochet & terry", light: "High noon", image: "lookbook-poolside", tint: "#1FA79A", productSlug: "aqua-crochet-co-ord" },
  { title: "Lemon Grove", study: "The Orchard Study", fabric: "Chartreuse knit", light: "Dappled shade", image: "lookbook-lemon-grove", tint: "#8DAA2E", productSlug: "chartreuse-cable-cardigan" },
  { title: "Night Swim", study: "The After-Hours Study", fabric: "Cobalt sequins", light: "Blue hour", image: "lookbook-night-swim", tint: "#1E2BB8", productSlug: "emerald-sequin-column-gown" },
  { title: "Gallery Hours", study: "The Art Study", fabric: "Lilac tailoring", light: "Museum light", image: "lookbook-gallery", tint: "#7C63D8", productSlug: "lilac-organza-blouse" },
  { title: "The Long Lunch", study: "The Table Study", fabric: "Tangerine linen", light: "Late afternoon", image: "lookbook-long-lunch", tint: "#E0521C", productSlug: "riviera-linen-blazer" },
  { title: "Golden Hour", study: "The Shore Study", fabric: "Fuchsia silk", light: "Sunset", image: "lookbook-golden-hour", tint: "#D02A6B", productSlug: "fuchsia-satin-wrap-dress" },
];

export const TRENDS = {
  pill: "Explore collection",
  title: ["Latest", "Trends"],
  cta: "Discover now",
  storyTitle: "Stories Behind the Seams",
  story:
    "Every piece starts as a swatch pinned to a wall in Lisbon — then a pattern, a toile, a fitting, and a lot of arguing about exactly which orange.",
  cards: [
    { title: "Colour Blocking", sub: "Three brights, zero rules", image: "trend-colour-blocking" as ImageId, href: "/shop?category=tailoring" },
    { title: "Sheer Layers", sub: "Organza over everything", image: "trend-sheer-layers" as ImageId, href: "/shop?category=separates" },
    { title: "The New Prep", sub: "Knits, pleats & loafers", image: "trend-new-prep" as ImageId, href: "/shop?category=knitwear" },
  ],
  range: [
    { label: "Tailoring", category: "tailoring" },
    { label: "Dresses", category: "dresses" },
    { label: "Knitwear", category: "knitwear" },
    { label: "Outerwear", category: "outerwear" },
    { label: "Evening", category: "evening" },
  ],
};
