import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Photo } from "@/components/photo";
import { PageIntro, buttonClass } from "@/components/ui";
import { cakes } from "@/lib/catalog";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Cake Gallery | Food Empire" },
      {
        name: "description",
        content:
          "A visual gallery of illustrative cake styles from Food Empire, a bakery in Lagos. Sample photography, not a price list.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [index, setIndex] = useState<number | null>(null);
  const shot = index === null ? null : cakes[index];

  function step(direction: number) {
    setIndex((current) => {
      if (current === null) return current;
      const next = (current + direction + cakes.length) % cakes.length;
      return next;
    });
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 pb-24">
      <PageIntro
        eyebrow="Gallery"
        title="Cake styles"
        lede="A look at sample finishes and shapes. These photographs illustrate the kind of work to enquire about. They are not Food Empire's display counter, and they do not show prices."
      />
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
        {cakes.map((cake, cakeIndex) => (
          <li key={cake.slug}>
            <button
              type="button"
              className="group block w-full overflow-hidden rounded-lg text-left"
              onClick={() => setIndex(cakeIndex)}
            >
              <Photo src={cake.image} alt={cake.alt} className="media-zoom aspect-square w-full object-cover" />
              <span className="mt-2 block text-sm font-medium text-deep">{cake.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog.Root open={shot !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-deep/80" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
          >
            <Dialog.Title className="sr-only">{shot?.alt ?? "Cake photograph"}</Dialog.Title>
            {shot ? (
              <img src={shot.image} alt={shot.alt} className="max-h-[70vh] max-w-full rounded-lg object-contain" />
            ) : null}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button type="button" className={buttonClass("inverse")} onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" className={buttonClass("inverse")} onClick={() => step(1)}>
                Next
              </button>
              <Dialog.Close className={buttonClass("secondary")}>Close</Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
