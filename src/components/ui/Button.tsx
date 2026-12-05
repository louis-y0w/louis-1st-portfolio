import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "lime" | "ink" | "outline" | "outline-light" | "light" | "cobalt";

const VARIANTS: Record<Variant, { base: string; fill: string; hoverText: string }> = {
  lime: { base: "bg-chartreuse text-ink", fill: "bg-ink", hoverText: "group-hover:text-chartreuse" },
  ink: { base: "bg-ink text-paper", fill: "bg-chartreuse", hoverText: "group-hover:text-ink" },
  cobalt: { base: "bg-cobalt text-paper", fill: "bg-ink", hoverText: "group-hover:text-paper" },
  outline: { base: "border border-ink/80 text-ink", fill: "bg-ink", hoverText: "group-hover:text-paper" },
  "outline-light": { base: "border border-paper/70 text-paper", fill: "bg-paper", hoverText: "group-hover:text-ink" },
  light: { base: "bg-paper text-ink", fill: "bg-tangerine", hoverText: "group-hover:text-ink" },
};

type Common = {
  variant?: Variant;
  children: ReactNode;
  icon?: "arrow" | "up-right" | "none";
  size?: "sm" | "md";
  className?: string;
};

function Inner({ variant = "lime", children, icon = "arrow" }: Common) {
  const v = VARIANTS[variant];
  const Icon = icon === "up-right" ? ArrowUpRight : ArrowRight;
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-500 ease-expo group-hover:scale-y-100",
          v.fill,
        )}
      />
      <span className={cn("relative z-10 inline-flex items-center gap-2.5 transition-colors duration-300", v.hoverText)}>
        {children}
        {icon !== "none" && (
          <Icon className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" strokeWidth={1.75} />
        )}
      </span>
    </>
  );
}

function classes({ variant = "lime", size = "md", className }: Common) {
  return cn(
    "group relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-sans font-semibold uppercase tracking-[0.16em] transition-[transform,box-shadow] duration-300 active:scale-[0.97]",
    size === "sm" ? "px-4 py-2.5 text-[0.625rem]" : "px-6 py-3.5 text-[0.6875rem]",
    VARIANTS[variant].base,
    className,
  );
}

export function PillLink({ href, ...props }: Common & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "children" | "className">) {
  const { variant, children, icon, size, className, ...rest } = props;
  return (
    <Link href={href} className={classes({ variant, size, className, children })} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function PillButton(props: Common & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">) {
  const { variant, children, icon, size, className, type = "button", ...rest } = props;
  return (
    <button type={type} className={classes({ variant, size, className, children })} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}

/** Small uppercase text link with a sliding arrow — "View all new arrivals →". */
export function ArrowLink({ href, children, className, light }: { href: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 eyebrow text-[0.625rem]",
        light ? "text-paper/80 hover:text-paper" : "text-ink/70 hover:text-ink",
        className,
      )}
    >
      <span className="u-link pb-0.5">{children}</span>
      <ArrowRight className="size-3.5 transition-transform duration-500 ease-expo group-hover:translate-x-1" strokeWidth={1.75} />
    </Link>
  );
}
