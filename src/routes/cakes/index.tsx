import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CakeCard } from "@/components/cake-card";
import { PageIntro, SampleBanner } from "@/components/ui";
import { cakes, categories, isCategory, type CategoryId } from "@/lib/catalog";

export const Route = createFileRoute("/cakes/")({
  head: () => ({
    meta: [
      { title: "Birthday, Wedding and Custom Cakes in Lagos | Food Empire" },
      {
        name: "description",
        content:
          "Browse sample birthday, wedding, anniversary, children's, corporate and custom cake designs from Food Empire in Lagos. Prices on request. Order by WhatsApp.",
      },
    ],
  }),
  component: CakesPage,
});

function CakesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cakes.filter((cake) => {
      if (category !== "all" && cake.category !== category) return false;
      if (!q) return true;
      return (
        cake.name.toLowerCase().includes(q) ||
        cake.summary.toLowerCase().includes(q) ||
        cake.category.includes(q)
      );
    });
  }, [query, category]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 pb-24">
      <PageIntro
        eyebrow="Collection"
        title="Sample cakes"
        lede="Browse design ideas for birthdays, weddings, anniversaries, children, corporate tables and other celebrations. Every price is confirmed by Food Empire."
      />
      <div className="mt-6">
        <SampleBanner />
      </div>
      <div className="mt-8 flex flex-col gap-4">
        <label className="block max-w-md">
          <span className="text-sm font-medium">Search designs</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try wedding, berry, birthday"
            className="mt-2 w-full min-h-11 rounded-md border border-forest/20 bg-paper px-3 text-base outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <FilterChip active={category === "all"} onClick={() => setCategory("all")}>
            All
          </FilterChip>
          {categories.map((item) => (
            <FilterChip
              key={item.id}
              active={category === item.id}
              onClick={() => setCategory(isCategory(item.id) ? item.id : "all")}
            >
              {item.label}
            </FilterChip>
          ))}
        </div>
        <p className="text-sm text-deep/70">
          {visible.length} sample {visible.length === 1 ? "design" : "designs"}
        </p>
      </div>
      {visible.length === 0 ? (
        <p className="mt-8 max-w-md text-base leading-relaxed">
          No sample designs match that search. Try another word, or request a custom cake.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cake) => (
            <CakeCard key={cake.slug} cake={cake} />
          ))}
        </div>
      )}
    </main>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        active
          ? "min-h-11 rounded-full bg-forest px-4 text-sm font-medium text-cream"
          : "min-h-11 rounded-full border border-forest/20 bg-paper px-4 text-sm font-medium text-deep"
      }
    >
      {children}
    </button>
  );
}
