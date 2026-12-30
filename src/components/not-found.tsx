import { Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/ui";

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center gap-4 px-4 py-16">
      <p className="text-xs font-medium tracking-widest text-forest uppercase">Food Empire</p>
      <h1 className="text-4xl text-deep">That page is not on the menu.</h1>
      <p className="text-base leading-relaxed text-deep/80">
        The link may be out of date. You can browse the sample cakes or send a note on WhatsApp.
      </p>
      <Link to="/" className={buttonClass("primary")}>
        Back to the homepage
      </Link>
    </main>
  );
}
