import { PillLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[85vh] flex-col items-center justify-center px-6 pb-20 pt-[calc(var(--ann-h)+var(--nav-h)+2rem)] text-center">
      <p aria-hidden className="font-display text-[clamp(8rem,30vw,22rem)] leading-[0.85]">
        <span className="text-tangerine">4</span>
        <span className="text-cobalt">0</span>
        <span className="text-fuchsia">4</span>
      </p>
      <h1 className="mt-4 font-serif text-4xl md:text-6xl">This page went beige.</h1>
      <p className="mt-3 max-w-md text-mute">It isn&apos;t here — but there&apos;s plenty of colour everywhere else.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <PillLink href="/">Back home</PillLink>
        <PillLink href="/shop" variant="outline">
          Shop the collection
        </PillLink>
      </div>
    </section>
  );
}
