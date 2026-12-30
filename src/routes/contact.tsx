import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Field, PageIntro, buttonClass, fieldClass } from "@/components/ui";
import { site } from "@/lib/site";
import { buildContactMessage, generalEnquiry, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Food Empire | Isaga Tedo, Lagos" },
      {
        name: "description",
        content:
          "Contact Food Empire at 50 Ire-Akari Estate Rd, Isaga Tedo, Lagos. Call 08033493525 or send a WhatsApp message. Open Monday to Saturday, 8am to 8pm.",
      },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  phone: z.string().trim().min(7, "Enter a phone number."),
  message: z.string().trim().min(5, "Write a short message."),
});

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [href, setHref] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(false);
  const maps = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`;
  const mapsLink = `https://maps.google.com/?q=${encodeURIComponent(site.mapsQuery)}`;

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse({ name, phone, message });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setHref(null);
      return;
    }
    setErrors({});
    setHref(whatsappUrl(buildContactMessage(parsed.data)));
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 pb-24">
      <PageIntro
        eyebrow="Contact"
        title="Talk to Food Empire"
        lede="Call, visit, or send a note on WhatsApp. The bakery replies during opening hours."
      />
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <section className="space-y-4 text-sm leading-relaxed">
          <h2 className="text-2xl text-deep">Bakery</h2>
          {site.addressLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>
            Phone and WhatsApp:{" "}
            <a className="font-medium underline-offset-4 hover:underline" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
          </p>
          <ul>
            {site.hours.map((row) => (
              <li key={row.days}>
                {row.days}: {row.time}
              </li>
            ))}
          </ul>
          <a href={whatsappUrl(generalEnquiry)} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
            WhatsApp the bakery
          </a>
          <div className="overflow-hidden rounded-lg border border-forest/15 bg-paper">
            {showMap ? (
              <iframe title="Map showing Food Empire in Isaga Tedo, Lagos" src={maps} className="h-80 w-full border-0" loading="lazy" />
            ) : (
              <div className="flex h-80 flex-col items-start justify-center gap-3 p-6">
                <p>See the bakery on Google Maps.</p>
                <button type="button" className={buttonClass("secondary")} onClick={() => setShowMap(true)}>
                  Show map
                </button>
                <a className="text-sm font-medium text-forest underline-offset-4 hover:underline" href={mapsLink} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps
                </a>
              </div>
            )}
          </div>
        </section>
        <section>
          <h2 className="text-2xl text-deep">Send an enquiry</h2>
          <p className="mt-2 text-sm leading-relaxed text-deep/75">
            This form does not store your message. It prepares a WhatsApp note for you to send.
          </p>
          <form className="mt-5 grid gap-4" onSubmit={submit} noValidate>
            <Field label="Name" error={errors.name}>
              <input className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </Field>
            <Field label="Phone number" error={errors.phone}>
              <input className={fieldClass} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
            </Field>
            <Field label="Message" error={errors.message}>
              <textarea className={fieldClass} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
            </Field>
            <button type="submit" className={buttonClass("primary")}>
              Prepare WhatsApp message
            </button>
          </form>
          {href ? (
            <div className="mt-4 rounded-lg bg-paper p-4">
              <p className="text-sm leading-relaxed">Your note is ready. Sending it does not confirm an order.</p>
              <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "mt-3")}>
                Open WhatsApp
              </a>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
