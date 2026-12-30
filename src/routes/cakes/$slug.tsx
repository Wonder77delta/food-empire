import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CakeStage } from "@/components/cake-stage";
import { Photo } from "@/components/photo";
import { buttonClass } from "@/components/ui";
import { cakes, categoryLabel, getCake, priceLabel } from "@/lib/catalog";
import { useOrder } from "@/lib/order-store";
import { buildSingleCakeMessage, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/cakes/$slug")({
  loader: ({ params }) => {
    const cake = getCake(params.slug);
    if (!cake) throw notFound();
    return { cake };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.cake.name} | Food Empire` : "Cake | Food Empire" },
      {
        name: "description",
        content: loaderData?.cake.summary ?? "Sample cake design from Food Empire, a bakery in Lagos.",
      },
    ],
  }),
  component: CakeDetail,
});

function CakeDetail() {
  const { cake } = Route.useLoaderData();
  const addLine = useOrder((state) => state.addLine);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [added, setAdded] = useState(false);
  const label = categoryLabel(cake.category);
  const related = cakes.filter((item) => item.category === cake.category && item.slug !== cake.slug).slice(0, 3);
  const wa = whatsappUrl(
    buildSingleCakeMessage({ name: cake.name, category: label, quantity, notes }),
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 pb-24">
      <p className="text-sm text-deep/70">
        <Link to="/cakes" className="underline-offset-4 hover:underline">
          Sample cakes
        </Link>
        <span aria-hidden="true"> / </span>
        {cake.name}
      </p>
      <div className="mt-6 grid items-start gap-10 md:grid-cols-2">
        <CakeStage src={cake.image} alt={cake.alt} priority />
        <div>
          <p className="text-xs font-medium tracking-widest text-cocoa uppercase">{label}</p>
          <h1 className="mt-2 text-4xl text-deep md:text-5xl">{cake.name}</h1>
          <p className="mt-4 text-base leading-relaxed text-deep/80">{cake.description}</p>
          <p className="mt-4 text-sm font-medium text-forest">{priceLabel}</p>
          <p className="mt-2 text-sm text-deep/70">Sample design. Not a published price.</p>
          <div className="mt-6 flex flex-col gap-4">
            <label className="block max-w-xs">
              <span className="text-sm font-medium">Quantity</span>
              <span className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  className={buttonClass("secondary", "px-3")}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="min-w-8 text-center tabular-nums">{quantity}</span>
                <button
                  type="button"
                  className={buttonClass("secondary", "px-3")}
                  onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </span>
            </label>
            <label className="block">
              <span className="text-sm font-medium">Notes for this cake</span>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value.slice(0, 400))}
                rows={4}
                className="mt-2 w-full rounded-md border border-forest/20 bg-paper px-3 py-2 text-base outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                placeholder="Colours, writing, or anything Food Empire should know"
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className={buttonClass("secondary")}
                onClick={() => {
                  addLine({
                    slug: cake.slug,
                    name: cake.name,
                    image: cake.image,
                    quantity,
                    notes,
                  });
                  setAdded(true);
                }}
              >
                {added ? "Added to order" : "Add to order"}
              </button>
              <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
                Order this cake on WhatsApp
              </a>
            </div>
            {added ? (
              <Link to="/order" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
                Review the order summary
              </Link>
            ) : null}
            <p className="text-sm leading-relaxed text-deep/70">
              WhatsApp opens with this cake written in. Food Empire still confirms availability and the price.
              The order is not confirmed just because the chat opened.
            </p>
          </div>
        </div>
      </div>
      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-2xl text-deep">More in {label}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link to="/cakes/$slug" params={{ slug: item.slug }} className="block overflow-hidden rounded-lg bg-paper">
                  <Photo src={item.image} alt={item.alt} className="aspect-square w-full object-cover" />
                  <span className="block p-4">
                    <span className="text-lg text-deep">{item.name}</span>
                    <span className="mt-1 block text-sm text-deep/70">{priceLabel}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
