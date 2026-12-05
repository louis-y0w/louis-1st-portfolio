export const BRAND = {
  name: "VIVANT",
  tagline: "Dressed in Colour",
  manifesto: "Life's too short for beige.",
  description:
    "VIVANT is a Western ready-to-wear label for people who aren't afraid of colour — tailoring in tangerine, denim in cobalt and silk in every shade of summer, cut in Portugal and Italy.",
  city: "Lisbon",
  year: 2026,
};

export const ANNOUNCEMENTS = [
  { text: "New season: The Colour Issue" },
  { text: "Up to 40% off summer silks", pill: true },
  { text: "Free shipping on orders over $150" },
];

export type NavItem = { label: string; href: string; mega?: boolean };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", mega: true },
  { label: "Collections", href: "/#moods" },
  { label: "Lookbook", href: "/#lookbook" },
  { label: "About", href: "/about" },
];

export const MEGA_MENU = [
  {
    title: "Women",
    links: [
      { label: "New in", href: "/shop?sort=new" },
      { label: "Tailoring", href: "/shop?category=tailoring" },
      { label: "Dresses", href: "/shop?category=dresses" },
      { label: "Knitwear", href: "/shop?category=knitwear" },
      { label: "Denim", href: "/shop?category=denim" },
      { label: "Outerwear", href: "/shop?category=outerwear" },
    ],
  },
  {
    title: "Men",
    links: [
      { label: "All menswear", href: "/shop?gender=men" },
      { label: "Suits", href: "/shop?gender=men&category=tailoring" },
      { label: "Shirts & polos", href: "/shop?gender=men&category=separates" },
      { label: "Evening", href: "/shop?gender=men&category=evening" },
    ],
  },
  {
    title: "Edits",
    links: [
      { label: "The Colour Issue", href: "/shop" },
      { label: "After Dark", href: "/shop?category=evening" },
      { label: "Resort", href: "/shop?category=separates" },
      { label: "Accessories", href: "/shop?category=accessories" },
      { label: "Best sellers", href: "/shop?sort=rating" },
    ],
  },
];

export const MARQUEE = [
  "Tailored in Portugal",
  "Italian deadstock silk",
  "Free alterations on suiting",
  "30-day easy returns",
  "Colour-true guarantee",
  "Carbon-neutral delivery",
];

export const TRUST = [
  { icon: "scissors", title: "Made in Portugal & Italy", sub: "Small ateliers, fair wages" },
  { icon: "truck", title: "Free shipping", sub: "On orders over $150" },
  { icon: "rotate", title: "30-day returns", sub: "Easy & free" },
] as const;

export const FOOTER_LINKS = [
  {
    title: "Shop",
    links: [
      { label: "New arrivals", href: "/shop?sort=new" },
      { label: "Women", href: "/shop?gender=women" },
      { label: "Men", href: "/shop?gender=men" },
      { label: "Best sellers", href: "/shop?sort=rating" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our story", href: "/about" },
      { label: "Lookbook", href: "/#lookbook" },
      { label: "Private atelier", href: "/about#atelier" },
      { label: "Season forecast", href: "/#forecast" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact us", href: "mailto:hello@vivant.example" },
      { label: "Shipping & delivery", href: "/about#service" },
      { label: "Returns & exchanges", href: "/about#service" },
      { label: "Size guide", href: "/shop" },
    ],
  },
];

export const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "Pinterest", href: "https://pinterest.com", icon: "pinterest" },
  { label: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
] as const;

export const SEARCH_SUGGESTIONS = ["Linen suit", "Silk slip", "Cobalt", "Knitwear", "Evening", "Denim"];
