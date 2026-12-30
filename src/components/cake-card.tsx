import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Photo } from "@/components/photo";
import { buttonClass } from "@/components/ui";
import { categoryLabel, priceLabel, type Cake } from "@/lib/catalog";
import { useOrder } from "@/lib/order-store";
import { buildSingleCakeMessage, whatsappUrl } from "@/lib/whatsapp";

export function CakeCard({ cake }: { cake: Cake }) {
  const addLine = useOrder((state) => state.addLine);
  const [added, setAdded] = useState(false);
  const label = categoryLabel(cake.category);
  const wa = whatsappUrl(buildSingleCakeMessage({ name: cake.name, category: label, quantity: 1, notes: "" }));

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-forest/10 bg-paper">
      <Link
        to="/cakes/$slug"
        params={{ slug: cake.slug }}
        className="relative block aspect-square overflow-hidden"
      >
        <Photo src={cake.image} alt={cake.alt} className="media-zoom h-full w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-xs font-medium tracking-widest text-cocoa uppercase">{label}</p>
        <h3 className="text-2xl leading-tight text-deep">
          <Link to="/cakes/$slug" params={{ slug: cake.slug }} className="hover:text-forest">
            {cake.name}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-deep/80">{cake.summary}</p>
        <p className="text-sm font-medium text-forest">{priceLabel}</p>
        <p className="text-xs text-deep/60">Sample design</p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            className={buttonClass("secondary")}
            onClick={() => {
              addLine({ slug: cake.slug, name: cake.name, image: cake.image, quantity: 1, notes: "" });
              setAdded(true);
            }}
          >
            {added ? "Added" : "Add"}
          </button>
          <a className={buttonClass("primary")} href={wa} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
        {added ? (
          <Link to="/order" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
            Review your order summary
          </Link>
        ) : null}
      </div>
    </article>
  );
}
