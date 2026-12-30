import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tap = "transition-transform duration-150 ease-out active:scale-[0.96]";

const variants = {
  primary: "bg-forest text-cream hover:bg-deep",
  secondary: "border border-forest/25 bg-paper text-deep hover:border-forest",
  ghost: "text-deep hover:bg-forest/10",
  inverse: "bg-cream text-deep hover:bg-paper",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium",
    tap,
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
    variants[variant],
    className,
  );
}

export const fieldClass =
  "w-full min-h-11 rounded-md border border-forest/20 bg-paper px-3 text-base text-deep outline-none placeholder:text-deep/40 focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest";

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-deep">{label}</span>
      {hint ? <span className="mt-1 block text-sm leading-relaxed text-deep/70">{hint}</span> : null}
      <span className="mt-2 block">{children}</span>
      {error ? (
        <span className="mt-1 block text-sm text-deep" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="max-w-2xl">
      <p className="text-xs font-medium tracking-widest text-forest uppercase">{eyebrow}</p>
      <h1 className="mt-3 text-4xl leading-tight text-deep md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-deep/80">{lede}</p>
    </header>
  );
}

export function SampleBanner() {
  return (
    <p className="rounded-md border border-cocoa/30 bg-paper px-4 py-3 text-sm leading-relaxed text-deep">
      Sample catalogue. Prices are not listed. Food Empire confirms the design, availability and price on
      WhatsApp before anything is an order.
    </p>
  );
}
