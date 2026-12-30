export const categories = [
  { id: "birthday", label: "Birthday" },
  { id: "wedding", label: "Wedding" },
  { id: "anniversary", label: "Anniversary" },
  { id: "celebration", label: "Celebration" },
  { id: "custom", label: "Custom-designed" },
  { id: "children", label: "Children's cakes" },
  { id: "corporate", label: "Corporate" },
  { id: "special", label: "Special occasion" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Cake = {
  slug: string;
  name: string;
  category: CategoryId;
  summary: string;
  description: string;
  image: string;
  alt: string;
  featured: boolean;
};

/** Illustrative sample catalogue. Not connected to a database. Prices are not published. */
export const cakes: Cake[] = [
  {
    slug: "rose-procession",
    name: "Rose Procession",
    category: "wedding",
    featured: true,
    image: "/media/rose-procession.jpg",
    alt: "Tall ivory wedding cake with blush and cream roses cascading down the tiers",
    summary: "A tall sample wedding design with ivory tiers and a cascade of blush and cream roses.",
    description:
      "An illustrative wedding design: stacked ivory tiers with roses in blush, cream and white. Use it as a starting point. Food Empire confirms the real design, size and price with you. This is a sample photograph, not a cake on display.",
  },
  {
    slug: "ivory-garden",
    name: "Ivory Garden",
    category: "wedding",
    featured: false,
    image: "/media/ivory-garden.jpg",
    alt: "Three-tier white wedding cake decorated with roses, daisies and green foliage",
    summary: "A classic white sample with pearls of piping, garden flowers and trailing greenery.",
    description:
      "A calm three-tier sample in white, with small piped dots, fresh-looking flowers and leaves. Share it if you want a garden wedding look. Flavour, servings and price are confirmed on WhatsApp.",
  },
  {
    slug: "starlight",
    name: "Starlight",
    category: "birthday",
    featured: true,
    image: "/media/starlight.jpg",
    alt: "Round birthday cake covered in colourful sprinkles, with a slice showing bright layers",
    summary: "A bright birthday sample covered in sprinkles, with colourful layers inside.",
    description:
      "A cheerful sample birthday cake: sprinkle-covered sides, star decorations and a cut slice that shows colourful layers. It shows a style, not a flavour currently in stock. Tell Food Empire the flavour you hope for when you enquire.",
  },
  {
    slug: "cone-party",
    name: "Cone Party",
    category: "children",
    featured: false,
    image: "/media/cone-party.jpg",
    alt: "Pink children's cake with sprinkles and an ice-cream cone on top",
    summary: "A playful children's sample in pink, finished with sprinkles and an ice-cream cone.",
    description:
      "A sample made for a children's celebration: smooth pink icing, sprinkles and a wafer cone on top. Food Empire can talk through a child-friendly design with you. Nothing here is a listed flavour or a fixed price.",
  },
  {
    slug: "berry-crown",
    name: "Berry Crown",
    category: "celebration",
    featured: true,
    image: "/media/berry-crown.jpg",
    alt: "Round cake with white frosting and a generous crown of mixed berries",
    summary: "A celebration sample with a wide crown of berries on smooth white frosting.",
    description:
      "An illustrative celebration cake seen from above, with white frosting and a generous arrangement of berries. It is a design idea for gatherings. Availability, flavour and price are confirmed by Food Empire.",
  },
  {
    slug: "studio-drip",
    name: "Studio Drip",
    category: "corporate",
    featured: false,
    image: "/media/studio-drip.jpg",
    alt: "Minimal ivory cake with a neat dark chocolate drip and chocolate shards",
    summary: "A minimal sample with an ivory side and a precise dark drip. Suited to a formal table.",
    description:
      "A quiet, tailored sample: ivory frosting, a controlled dark drip and a few chocolate shards. A useful reference for corporate tables and formal gatherings. The bakery confirms what it can make and what it costs.",
  },
  {
    slug: "fig-layer",
    name: "Fig Layer",
    category: "custom",
    featured: false,
    image: "/media/fig-layer.jpg",
    alt: "Layered cake with white frosting and a top of figs, grapes and leaves",
    summary: "A custom-style sample with visible layers and a top of fruit and leaves.",
    description:
      "A sample of a more personal design: naked-style layers, white frosting and a composed fruit top. Bring your own reference as well. Food Empire will say what is possible before anything is treated as an order.",
  },
  {
    slug: "cocoa-rosettes",
    name: "Cocoa Rosettes",
    category: "anniversary",
    featured: false,
    image: "/media/cocoa-rosettes.jpg",
    alt: "Chocolate cake with a dark drip, piped rosettes and chocolate sprinkles",
    summary: "A warm anniversary sample in cocoa tones, with piped rosettes and a dark drip.",
    description:
      "A sample in deep cocoa and soft brown, finished with piped rosettes and a drip. A direction for anniversaries and other milestone gatherings. The photograph is illustrative. Price is on request.",
  },
  {
    slug: "lilac-blackberry",
    name: "Lilac Blackberry",
    category: "special",
    featured: false,
    image: "/media/lilac-blackberry.jpg",
    alt: "White frosted cake topped with blackberries and lilac flowers on a pale green stand",
    summary: "A special-occasion sample in white frosting, with blackberries and lilac flowers.",
    description:
      "A gentle sample for a special occasion: textured white frosting, blackberries and lilac flowers. Tell Food Empire the occasion, the servings and the colours you prefer. This image is not a menu item with a set price.",
  },
];

export function categoryLabel(id: CategoryId) {
  return categories.find((item) => item.id === id)?.label ?? id;
}

export function isCategory(value: string): value is CategoryId {
  return categories.some((item) => item.id === value);
}

export function getCake(slug: string) {
  return cakes.find((cake) => cake.slug === slug);
}

export function featuredCakes() {
  return cakes.filter((cake) => cake.featured);
}

export const priceLabel = "Price on request";
