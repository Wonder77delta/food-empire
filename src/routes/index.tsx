import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Food Empire",
  description:
    "Cake bakery in Isaga Tedo, Lagos. Birthday, wedding, anniversary, celebration, children's, corporate and custom cakes.",
  telephone: "+2348033493525",
  address: {
    "@type": "PostalAddress",
    streetAddress: "50 Ire-Akari Estate Rd, Isaga Tedo",
    addressLocality: "Lagos",
    postalCode: "100001",
    addressCountry: "NG",
  },
  openingHours: "Mo-Sa 08:00-20:00",
  servesCuisine: "Cakes",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cake Bakery in Lagos | Food Empire" },
      {
        name: "description",
        content:
          "Food Empire makes cakes in Lagos for birthdays, weddings, anniversaries and custom celebrations. Affordable designs, quality ingredients. Order on WhatsApp.",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: HomePage,
});

