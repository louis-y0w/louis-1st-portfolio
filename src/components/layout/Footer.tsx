import Link from "next/link";
import { BRAND, FOOTER_LINKS, SOCIALS } from "@/data/site";
import { ColourDot } from "@/components/ui/BrandMark";
import { Img } from "@/components/ui/Img";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Newsletter } from "./Newsletter";
import { FooterWordmark } from "./FooterWordmark";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden" data-bg="#F6F1E8">
      <div className="container-x pt-24 lg:pt-32">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-start gap-1 font-serif text-6xl italic leading-none text-fuchsia">
              Vivant
              <ColourDot className="mt-1 size-3" />
            </Link>
            <p className="mt-5 max-w-[16rem] font-serif text-[1.45rem] italic leading-snug">
              Clothes for people who aren&apos;t afraid of colour.
            </p>
            <p className="mt-4 text-sm text-mute">{BRAND.manifesto}</p>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="mb-4 font-serif text-2xl italic">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="u-link text-sm text-ink/75 transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2 lg:col-span-3">
            <p className="mb-2 font-serif text-2xl italic">Stay in colour</p>
            <p className="mb-5 max-w-sm text-sm text-ink/70">
              New drops, private offers and styling notes from the atelier — twice a month, never beige.
            </p>
            <Newsletter />
          </div>
        </div>
      </div>

      <FooterWordmark />

      <div className="relative -mt-[6vw] h-[48vw] max-h-[620px] min-h-[320px]">
        <Img id="footer-panorama" sizes="100vw" position="50% 70%" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[var(--page-bg)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 via-ink/30 to-transparent pt-24 text-paper">
          <div className="container-x flex flex-col gap-4 pb-6 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p className="opacity-85">© {BRAND.year} {BRAND.name}. All rights reserved.</p>
            <div className="flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid size-9 place-items-center rounded-full bg-paper/10 backdrop-blur transition-colors hover:bg-paper hover:text-ink"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
            <div className="flex gap-5 opacity-85">
              <Link href="/about#service" className="u-link">
                Terms &amp; Conditions
              </Link>
              <Link href="/about#service" className="u-link">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
