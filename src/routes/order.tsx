import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Photo } from "@/components/photo";
import { Field, PageIntro, SampleBanner, buttonClass, fieldClass } from "@/components/ui";
import { useOrder, useOrderReady } from "@/lib/order-store";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Your Order | Food Empire" },
      {
        name: "description",
        content:
          "Review your Food Empire cake enquiry and send it on WhatsApp. The bakery confirms availability, price and payment.",
      },
    ],
  }),
  component: OrderPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  phone: z.string().trim().min(7, "Enter a phone number."),
  date: z.string().min(1, "Choose a date."),
  fulfilment: z.enum(["delivery", "pickup"]),
  address: z.string(),
  extra: z.string(),
});

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function isSunday(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return false;
  return new Date(year, month - 1, day).getDay() === 0;
}

function OrderPage() {
  const ready = useOrderReady();
  const lines = useOrder((state) => state.lines);
  const setQuantity = useOrder((state) => state.setQuantity);
  const setNotes = useOrder((state) => state.setNotes);
  const removeLine = useOrder((state) => state.removeLine);
  const clear = useOrder((state) => state.clear);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [fulfilment, setFulfilment] = useState<"delivery" | "pickup">("pickup");
  const [address, setAddress] = useState("");
  const [extra, setExtra] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [href, setHref] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse({ name, phone, date, fulfilment, address, extra });
    const next: Record<string, string> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
    }
    if (date && date < todayISO()) next.date = "Choose today or a future date.";
    if (fulfilment === "delivery" && address.trim().length < 5) next.address = "Enter the delivery address.";
    if (lines.length === 0) next.form = "Add a cake before sending.";
    setErrors(next);
    if (Object.keys(next).length > 0 || !parsed.success) {
      setHref(null);
      return;
    }
    setHref(
      whatsappUrl(
        buildOrderMessage({
          lines: lines.map((line) => ({ name: line.name, quantity: line.quantity, notes: line.notes })),
          name: parsed.data.name,
          phone: parsed.data.phone,
          date: parsed.data.date,
          fulfilment: parsed.data.fulfilment,
          address: parsed.data.address,
          extra: parsed.data.extra,
        }),
      ),
    );
    setOpened(false);
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 pb-24">
      <PageIntro
        eyebrow="Order summary"
        title="Review, then continue on WhatsApp"
        lede="This is your enquiry, not a checkout. Food Empire confirms availability, the final price and how to pay. Nothing is charged on this website."
      />
      <div className="mt-6">
        <SampleBanner />
      </div>
      {!ready ? <p className="mt-6 text-sm">Loading your order summary…</p> : null}
      {ready && lines.length === 0 ? (
        <div className="mt-8 rounded-lg bg-paper p-5">
          <p>Your summary is empty.</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link to="/cakes" className={buttonClass("primary")}>
              Explore cakes
            </Link>
            <Link to="/custom" className={buttonClass("secondary")}>
              Request a custom cake
            </Link>
          </div>
        </div>
      ) : null}
      {ready && lines.length > 0 ? (
        <div className="mt-8 grid gap-8">
          <ul className="grid gap-4">
            {lines.map((line) => (
              <li key={line.lineId} className="grid grid-cols-[5.5rem_1fr] gap-3 rounded-lg bg-paper p-3">
                <Photo src={line.image} alt={line.name} className="aspect-square w-full rounded-md object-cover" />
                <div>
                  <h2 className="text-xl text-deep">{line.name}</h2>
                  <p className="text-sm text-forest">Price on request</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button type="button" className={buttonClass("secondary", "px-3")} aria-label={`Decrease ${line.name}`} onClick={() => setQuantity(line.lineId, line.quantity - 1)}>
                      −
                    </button>
                    <span className="tabular-nums">{line.quantity}</span>
                    <button type="button" className={buttonClass("secondary", "px-3")} aria-label={`Increase ${line.name}`} onClick={() => setQuantity(line.lineId, line.quantity + 1)}>
                      +
                    </button>
                    <button type="button" className="ml-auto text-sm underline-offset-4 hover:underline" onClick={() => removeLine(line.lineId)}>
                      Remove
                    </button>
                  </div>
                  <label className="mt-3 block text-sm">
                    Notes
                    <textarea
                      className={`${fieldClass} mt-1`}
                      rows={2}
                      value={line.notes}
                      onChange={(event) => setNotes(line.lineId, event.target.value.slice(0, 400))}
                    />
                  </label>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="justify-self-start text-sm underline-offset-4 hover:underline" onClick={() => clear()}>
            Clear summary
          </button>
          <form className="grid gap-4" onSubmit={submit} noValidate>
            <h2 className="text-2xl text-deep">Your details</h2>
            {errors.form ? (
              <p role="alert" className="text-sm">
                {errors.form}
              </p>
            ) : null}
            <Field label="Name" error={errors.name}>
              <input className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </Field>
            <Field label="Phone number" error={errors.phone}>
              <input className={fieldClass} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
            </Field>
            <Field label="Preferred date" error={errors.date}>
              <input className={fieldClass} type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            {date && isSunday(date) ? (
              <p className="text-sm">Sunday is a closed day. Food Empire can suggest another day when they reply.</p>
            ) : null}
            <fieldset>
              <legend className="text-sm font-medium">Fulfilment</legend>
              <label className="mt-2 flex min-h-11 items-center gap-2">
                <input type="radio" name="fulfilment" checked={fulfilment === "pickup"} onChange={() => setFulfilment("pickup")} />
                In-store pickup
              </label>
              <label className="flex min-h-11 items-center gap-2">
                <input type="radio" name="fulfilment" checked={fulfilment === "delivery"} onChange={() => setFulfilment("delivery")} />
                Home delivery
              </label>
              <p className="mt-1 text-sm text-deep/70">Any delivery fee and the area covered are confirmed by the bakery.</p>
            </fieldset>
            {fulfilment === "delivery" ? (
              <Field label="Delivery address" error={errors.address}>
                <textarea className={fieldClass} rows={3} value={address} onChange={(e) => setAddress(e.target.value)} />
              </Field>
            ) : null}
            <Field label="Additional instructions" hint="Optional.">
              <textarea className={fieldClass} rows={3} value={extra} onChange={(e) => setExtra(e.target.value)} />
            </Field>
            <button type="submit" className={buttonClass("secondary")}>
              Prepare WhatsApp order
            </button>
          </form>
          {href ? (
            <div className="rounded-lg border border-forest/15 bg-paper p-5">
              <h2 className="text-2xl text-deep">Ready to send</h2>
              <p className="mt-2 text-sm leading-relaxed text-deep/80">
                WhatsApp will open with your cakes, quantity, date and contact details. That does not confirm
                the order. Wait for Food Empire to confirm availability, price and payment.
              </p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("primary", "mt-4")}
                onClick={() => setOpened(true)}
              >
                Order via WhatsApp
              </a>
              {opened ? (
                <p className="mt-3 text-sm" role="status">
                  If WhatsApp did not open, tap the button again. Your order is still unconfirmed.
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </main>
  );
}
