import { Link } from "@tanstack/react-router";
import { Flower2, Leaf, Wallet } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CakeCard } from "@/components/cake-card";
import { Photo } from "@/components/photo";
import { buttonClass } from "@/components/ui";
import { featuredCakes } from "@/lib/catalog";
import { reasons, site, steps } from "@/lib/site";
import { generalEnquiry, whatsappUrl } from "@/lib/whatsapp";

const icons = [Wallet, Flower2, Leaf];

export function HomePage() {
  const featured = featuredCakes();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const wa = whatsappUrl(generalEnquiry);

  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-xs font-medium tracking-widest text-forest uppercase">Cake bakery · Lagos</p>
          <p className="mt-4 font-display text-sm tracking-widest text-deep">{site.wordmark}</p>
          <h1 className="mt-4 text-4xl leading-tight text-deep md:text-6xl">{site.tagline}</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-deep/80">{site.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/cakes" className={buttonClass("primary")}>
              Explore Our Cakes
            </Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
              Order via WhatsApp
            </a>
          </div>
        </div>
        <div ref={heroRef} className="relative">
          <div
            aria-hidden="true"
            className="float-slow pointer-events-none absolute -top-6 -right-2 size-24 rounded-full border border-cocoa/40"
          />
          <div className="relative overflow-hidden rounded-lg">
            <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-full w-full rounded-lg border border-forest/30" />
            <motion.div style={{ y }} className="relative">
              <Photo
                src="/media/rose-procession.jpg"
                alt="Tall ivory celebration cake with blush and cream roses"
                priority
                className="aspect-square w-full scale-105 object-cover md:aspect-video"
              />
            </motion.div>
          </div>
          <p className="mt-3 text-xs text-deep/70">Illustrative photography. Prices are confirmed by Food Empire.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest text-forest uppercase">Featured</p>
            <h2 className="mt-2 text-3xl text-deep md:text-4xl">A few designs to start with</h2>
          </div>
          <Link to="/cakes" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
            See the full sample collection
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((cake) => (
            <CakeCard key={cake.slug} cake={cake} />
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = icons[index] ?? Leaf;
            return (
              <article key={reason.title} className="border-t border-forest pt-5">
                <Icon className="size-6 text-cocoa" aria-hidden="true" />
                <h2 className="mt-4 text-2xl text-deep">{reason.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-deep/80">{reason.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-deep text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-xs font-medium tracking-widest text-cream/70 uppercase">How to order</p>
          <h2 className="mt-2 max-w-xl text-3xl md:text-4xl">From browsing to a confirmed cake</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/80">
            Opening WhatsApp does not place or confirm an order. Food Empire replies with availability, the
            price and payment details.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n}>
                <p className="font-display text-3xl text-cream/50">{step.n}</p>
                <h3 className="mt-2 text-xl text-cream">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
        <Photo
          src="/media/fig-layer.jpg"
          alt="Layered cake with fruit and leaves, used as a custom-cake example"
          className="aspect-square w-full rounded-lg object-cover"
        />
        <div>
          <p className="text-xs font-medium tracking-widest text-forest uppercase">Custom cakes</p>
          <h2 className="mt-2 text-3xl text-deep md:text-4xl">Have a design in mind?</h2>
          <p className="mt-4 text-base leading-relaxed text-deep/80">
            Tell us the occasion, size, colours and the date. You can attach a reference photo on the form.
            We show you a summary, then WhatsApp opens with the request written out. The photo itself is sent
            by you in the chat.
          </p>
          <Link to="/custom" className={buttonClass("primary", "mt-6")}>
            Request a custom cake
          </Link>
        </div>
      </section>

      <section className="border-t border-forest/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl text-deep">Visit the bakery</h2>
            <p className="mt-2 text-sm leading-relaxed text-deep/80">
              {site.addressOneLine}. Monday–Saturday, 8:00 AM–8:00 PM. Sunday closed.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className={buttonClass("secondary")}>
              Contact and map
            </Link>
            <a className={buttonClass("primary")} href={`tel:${site.phoneTel}`}>
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
