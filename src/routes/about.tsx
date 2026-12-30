import { Link, createFileRoute } from "@tanstack/react-router";
import { PageIntro, buttonClass } from "@/components/ui";
import { reasons, site } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Food Empire | Cake Bakery in Lagos" },
      {
        name: "description",
        content:
          "Food Empire is a cake bakery in Isaga Tedo, Lagos, focused on affordable cakes, beautiful designs and quality ingredients.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 pb-24">
      <PageIntro
        eyebrow="About"
        title="A Lagos bakery for celebration cakes"
        lede="Food Empire makes cakes. Not pastries. The bakery is at Isaga Tedo, and orders are arranged on WhatsApp or by phone."
      />
      <div className="mt-8 space-y-4 text-base leading-relaxed text-deep/85">
        <p>
          People come to Food Empire for birthday cakes, wedding cakes, anniversary cakes, children's cakes,
          corporate cakes and other special-occasion cakes, including designs made to a brief.
        </p>
        <p>
          The bakery's promise is straightforward: affordable cakes, beautiful designs and quality ingredients.
          Home delivery and in-store pickup are both available. Coverage, timing and any delivery fee are
          confirmed when you order. They are not published as a fixed charge on this site.
        </p>
        <p>
          The photographs here are illustrative samples so you can see styles. They are not a claim about what
          is on the counter today, and they are not customer reviews. Food Empire has not published a price
          list on this site yet. Ask, and the bakery will price the cake you actually want.
        </p>
      </div>
      <ul className="mt-10 grid gap-4">
        {reasons.map((reason) => (
          <li key={reason.title} className="rounded-lg bg-paper p-5">
            <h2 className="text-2xl text-deep">{reason.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-deep/80">{reason.text}</p>
          </li>
        ))}
      </ul>
      <section className="mt-10">
        <h2 className="text-2xl text-deep">Visit</h2>
        <p className="mt-2 text-sm leading-relaxed text-deep/80">{site.addressOneLine}</p>
        <p className="mt-2 text-sm text-deep/80">Monday–Saturday, 8:00 AM–8:00 PM. Sunday closed.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className={buttonClass("primary")}>
            Contact
          </Link>
          <Link to="/cakes" className={buttonClass("secondary")}>
            Explore cakes
          </Link>
        </div>
      </section>
    </main>
  );
}
