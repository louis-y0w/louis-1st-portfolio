import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { BRAND } from "@/data/site";
import { getImageManifest } from "@/lib/image-manifest";
import { ImageProvider } from "@/components/providers/ImageProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { StoreHydrator } from "@/components/providers/StoreHydrator";
import { BagDrawer } from "@/components/layout/BagDrawer";
import { Cursor } from "@/components/layout/Cursor";
import { FilmModal } from "@/components/layout/FilmModal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Intro } from "@/components/layout/Intro";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { SizeGuide } from "@/components/layout/SizeGuide";
import { Toasts } from "@/components/layout/Toasts";

// Self-hosted (SIL OFL) so builds never depend on reaching Google Fonts.
const serif = localFont({
  src: [
    { path: "../fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Times New Roman", "serif"],
});
const anton = localFont({ src: "../fonts/anton-latin-400-normal.woff2", weight: "400", variable: "--font-anton", display: "swap", fallback: ["Impact", "sans-serif"] });
const inter = localFont({ src: "../fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter", display: "swap", fallback: ["system-ui", "sans-serif"] });
const caveat = localFont({ src: "../fonts/caveat-latin-wght-normal.woff2", weight: "400 700", variable: "--font-caveat", display: "swap", fallback: ["cursive"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `${BRAND.name} — ${BRAND.tagline}`, template: `%s — ${BRAND.name}` },
  description: BRAND.description,
  applicationName: BRAND.name,
  keywords: ["colourful fashion", "linen suits", "silk slip dress", "western wear", "designer clothing", "resort wear"],
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.description,
  },
  twitter: { card: "summary_large_image", title: `${BRAND.name} — ${BRAND.tagline}`, description: BRAND.description },
};

export const viewport: Viewport = {
  themeColor: "#F6F1E8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const manifest = getImageManifest();

  return (
    <html lang="en" className={`${serif.variable} ${anton.variable} ${inter.variable} ${caveat.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="micro fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-ink px-4 py-3 text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <ImageProvider manifest={manifest}>
          <StoreHydrator />
          <SmoothScroll>
            <Intro />
            <Header />
            <MobileMenu />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <BagDrawer />
            <SearchOverlay />
            <FilmModal />
            <SizeGuide />
            <Toasts />
            <Cursor />
          </SmoothScroll>
        </ImageProvider>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
