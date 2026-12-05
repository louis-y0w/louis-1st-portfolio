import type { Metadata } from "next";
import { BRAND } from "@/data/site";
import { BackgroundMorph } from "@/components/home/BackgroundMorph";
import { PillLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { Reveal, SplitReveal } from "@/components/ui/SplitReveal";

export const metadata: Metadata = {
  title: "Our story",
  description: "Why VIVANT exists: colourful Western ready-to-wear, cut in small ateliers in Portugal and Italy.",
};

const VALUES = [
  { title: "Small ateliers", body: "Porto, Guimarães, Como, Florence — family workshops we visit every season.", bg: "#FF5A1F", fg: "#16121B" },
  { title: "Better fabric", body: "Deadstock silks, organic cotton, recycled satin. Never a colour we can't stand behind.", bg: "#2E3FE8", fg: "#F6F1E8" },
  { title: "Free alterations", body: "Every suit is altered free, for as long as you own it.", bg: "#D6F24B", fg: "#16121B" },
  { title: "Colour-true promise", body: "If it arrives a shade off from what you saw, the return is on us.", bg: "#EE2A7B", fg: "#F6F1E8" },
];

const RULES = [
  { big: "0", label: "shades of grey" },
  { big: "∞", label: "ways to wear tangerine" },
  { big: "1", label: "rule: never beige" },
];

const SERVICE = [
  { q: "How long does shipping take?", a: "Standard delivery takes 3–5 working days and is free on orders over $150. Express is available at checkout." },
  { q: "What is your returns policy?", a: "Free returns and exchanges within 30 days of delivery, as long as items are unworn with tags attached." },
  { q: "Do you offer alterations?", a: "Yes — every suit comes with free alterations for life. Everything else can be altered for a small fee." },
  { q: "How should I care for silk?", a: "Hand wash cold or dry clean, dry flat away from direct sun, and steam rather than iron where you can." },
];

export default function AboutPage() {
  return (
    <>
      <section data-bg="#F6F1E8" className="pt-[calc(var(--ann-h)+var(--nav-h)+3rem)] md:pt-[calc(var(--ann-h)+var(--nav-h)+5rem)]">
        <div className="container-x">
          <Eyebrow className="text-ink/70">Our story</Eyebrow>
          <h1 className="mt-6 flex flex-wrap items-end gap-x-6">
            <SplitReveal as="span" play className="font-display text-[clamp(4rem,12.5vw,12.5rem)] uppercase leading-[0.84]">
              Colour is a
            </SplitReveal>
            <SplitReveal as="span" play delay={0.25} className="pb-[1vw] font-serif text-[clamp(3rem,8vw,8rem)] italic leading-none text-tangerine">
              feeling.
            </SplitReveal>
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <p className="text-lg leading-relaxed text-ink-2 md:col-span-6 md:col-start-7">
              {BRAND.name} began with a small, stubborn idea: that the clothes you reach for on your best days are rarely beige. We make
              Western ready-to-wear in the colours people usually save for holidays — and we make it well enough to wear every day.
            </p>
          </div>
        </div>
        <div className="container-x mt-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] md:aspect-[16/8]">
            <Img id="about-atelier" sizes="100vw" priority />
          </div>
        </div>
      </section>

      <section data-bg="#FFF0C9" className="py-24 md:py-36">
        <div className="container-x">
          <SplitReveal as="p" className="mx-auto max-w-5xl text-center font-serif text-[clamp(2rem,4.4vw,4.2rem)] leading-[1.08]">
            We started {BRAND.name} because every rail we loved was beige. So we went to the ateliers of northern Portugal and the silk
            mills of Como and asked for the brightest thing they could make — then asked them to make it beautifully.
          </SplitReveal>
        </div>
      </section>

      <section data-bg="#F6F1E8" className="py-20 md:py-28">
        <div className="container-x">
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <article key={v.title} className="flex min-h-[20rem] flex-col justify-between rounded-[6px] p-7" style={{ backgroundColor: v.bg, color: v.fg }}>
                <span className="micro opacity-80">0{i + 1}</span>
                <span>
                  <span className="block font-serif text-[2.4rem] leading-[0.98]">{v.title}</span>
                  <span className="mt-3 block text-sm leading-relaxed opacity-85">{v.body}</span>
                </span>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="atelier" data-bg="#FBE3EA" className="py-24 md:py-32">
        <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[6px]">
            <Img id="about-fabric" sizes="(min-width:768px) 45vw, 100vw" />
          </div>
          <div>
            <Eyebrow color="var(--color-fuchsia)" className="text-ink/70">
              The swatch wall
            </Eyebrow>
            <SplitReveal as="h2" className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95]">
              Every piece starts as a scrap of colour.
            </SplitReveal>
            <p className="mt-6 max-w-md leading-relaxed text-ink-2">
              Swatches are pinned, argued over and re-dyed until the orange is exactly the orange we saw in our heads. Then comes the
              pattern, the toile, the fitting — and only then, the rail.
            </p>
            <div className="mt-10 rounded-[6px] bg-paper p-6">
              <p className="font-serif text-3xl">Private Atelier</p>
              <p className="mt-2 text-sm text-ink-2">Made-to-measure suits and occasionwear, fitted in Lisbon or over video with our tailors.</p>
              <PillLink href="mailto:atelier@vivant.example" variant="ink" className="mt-5">
                Book a fitting
              </PillLink>
            </div>
          </div>
        </div>
      </section>

      <section data-bg="#E4EAFF" className="py-24 md:py-32">
        <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <Eyebrow color="var(--color-cobalt)" className="text-ink/70">
              Designed in {BRAND.city}
            </Eyebrow>
            <SplitReveal as="h2" className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95]">
              A small studio with a very large colour chart.
            </SplitReveal>
            <ul className="mt-12 grid grid-cols-3 gap-4">
              {RULES.map((r) => (
                <li key={r.label}>
                  <span className="block font-display text-[clamp(3rem,6vw,5.4rem)] leading-none text-cobalt">{r.big}</span>
                  <span className="mt-2 block text-sm text-ink-2">{r.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative order-1 aspect-[3/4] overflow-hidden rounded-[6px] md:order-2">
            <Img id="about-studio" sizes="(min-width:768px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      <section id="service" data-bg="#F6F1E8" className="py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow className="text-ink/70">Service</Eyebrow>
            <h2 className="mt-4 font-serif text-5xl leading-[0.95]">Good to know</h2>
            <p className="mt-4 max-w-xs text-sm text-ink-2">Questions about an order? Write to hello@vivant.example — a real person answers within a day.</p>
          </div>
          <div className="border-t border-line md:col-span-7 md:col-start-6">
            {SERVICE.map((s, i) => (
              <details key={s.q} className="group border-b border-line" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-2xl [&::-webkit-details-marker]:hidden">
                  {s.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/20 text-lg transition-transform duration-500 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 text-sm leading-relaxed text-ink-2">{s.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-paper md:py-32">
        <div className="container-x flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <SplitReveal as="h2" className="font-serif text-[clamp(3rem,7vw,7rem)] leading-[0.9]">
            Find your <em className="text-chartreuse">colour.</em>
          </SplitReveal>
          <PillLink href="/shop" variant="lime">
            Shop the collection
          </PillLink>
        </div>
      </section>
      <BackgroundMorph />
    </>
  );
}
