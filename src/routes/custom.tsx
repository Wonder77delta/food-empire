import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Field, PageIntro, buttonClass, fieldClass } from "@/components/ui";
import { buildCustomMessage, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/custom")({
  head: () => ({
    meta: [
      { title: "Custom Cakes in Lagos | Food Empire" },
      {
        name: "description",
        content:
          "Request a custom cake from Food Empire in Lagos. Share the occasion, size, colours and date, then send the summary on WhatsApp.",
      },
    ],
  }),
  component: CustomPage,
});

const occasions = ["Birthday", "Wedding", "Anniversary", "Celebration", "Children's party", "Corporate", "Other"];

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  phone: z.string().trim().min(7, "Enter a phone number."),
  occasion: z.string().min(1, "Choose an occasion."),
  design: z.string().trim().min(3, "Describe the design you have in mind."),
  size: z.string().trim().min(1, "Tell us the size or number of servings."),
  flavour: z.string().trim().min(1, "Tell us the flavour you would like."),
  colours: z.string().trim().min(1, "Tell us the colours you prefer."),
  quantity: z.number().min(1).max(20),
  date: z.string().min(1, "Choose a date."),
  fulfilment: z.enum(["delivery", "pickup"]),
  address: z.string(),
  extra: z.string(),
});

type FormState = z.infer<typeof schema>;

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

const empty: FormState = {
  name: "",
  phone: "",
  occasion: "",
  design: "",
  size: "",
  flavour: "",
  colours: "",
  quantity: 1,
  date: "",
  fulfilment: "pickup",
  address: "",
  extra: "",
};

function CustomPage() {
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState<FormState | null>(null);
  const [imageName, setImageName] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState("");
  const [opened, setOpened] = useState(false);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onFile(file: File | null) {
    if (preview) URL.revokeObjectURL(preview);
    setFileError("");
    if (!file) {
      setImageName("");
      setPreview(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setFileError("Please choose an image file.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setFileError("Please choose an image under 4 MB.");
      return;
    }
    setImageName(file.name);
    setPreview(URL.createObjectURL(file));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse({ ...values, quantity: Number(values.quantity) });
    const next: Record<string, string> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
    }
    const data = parsed.success ? parsed.data : values;
    if (data.date && data.date < todayISO()) next.date = "Choose today or a future date.";
    if (data.fulfilment === "delivery" && data.address.trim().length < 5) {
      next.address = "Enter the delivery address.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0 || !parsed.success) return;
    setReady(parsed.data);
    setOpened(false);
  }

  const message = ready
    ? buildCustomMessage({ ...ready, imageName })
    : "";

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 pb-24">
      <PageIntro
        eyebrow="Custom order"
        title="Request a cake made for your occasion"
        lede="Share what you need. You will see a summary before anything is sent to WhatsApp. Food Empire confirms the design, the price and payment afterwards."
      />
      {!ready ? (
        <form className="mt-8 grid gap-5" onSubmit={submit} noValidate>
          <Field label="Name" error={errors.name}>
            <input className={fieldClass} value={values.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
          </Field>
          <Field label="Phone number" error={errors.phone}>
            <input className={fieldClass} value={values.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" inputMode="tel" />
          </Field>
          <Field label="Occasion" error={errors.occasion}>
            <select className={fieldClass} value={values.occasion} onChange={(e) => set("occasion", e.target.value)}>
              <option value="">Choose an occasion</option>
              {occasions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Preferred cake design" error={errors.design} hint="Describe the look, or say you will send a photo.">
            <textarea className={fieldClass} rows={4} value={values.design} onChange={(e) => set("design", e.target.value)} />
          </Field>
          <Field label="Cake size or number of servings" error={errors.size}>
            <input className={fieldClass} value={values.size} onChange={(e) => set("size", e.target.value)} placeholder="For example, 20 people" />
          </Field>
          <Field label="Preferred flavour" error={errors.flavour} hint="This is a wish, not a list of flavours in stock. Food Empire will say what they can make.">
            <input className={fieldClass} value={values.flavour} onChange={(e) => set("flavour", e.target.value)} />
          </Field>
          <Field label="Colour preferences" error={errors.colours}>
            <input className={fieldClass} value={values.colours} onChange={(e) => set("colours", e.target.value)} />
          </Field>
          <Field label="Quantity" error={errors.quantity}>
            <input
              className={fieldClass}
              type="number"
              min={1}
              max={20}
              value={values.quantity}
              onChange={(e) => set("quantity", Number(e.target.value))}
            />
          </Field>
          <Field label="Delivery or collection date" error={errors.date}>
            <input className={fieldClass} type="date" min={todayISO()} value={values.date} onChange={(e) => set("date", e.target.value)} />
          </Field>
          {values.date && isSunday(values.date) ? (
            <p className="text-sm leading-relaxed text-deep">
              Food Empire is closed on Sundays. You can still send the date and they will suggest the nearest opening day.
            </p>
          ) : null}
          <fieldset>
            <legend className="text-sm font-medium">Delivery or store pickup</legend>
            <div className="mt-2 flex flex-col gap-2">
              <label className="flex min-h-11 items-center gap-2">
                <input type="radio" name="fulfilment" checked={values.fulfilment === "pickup"} onChange={() => set("fulfilment", "pickup")} />
                In-store pickup
              </label>
              <label className="flex min-h-11 items-center gap-2">
                <input type="radio" name="fulfilment" checked={values.fulfilment === "delivery"} onChange={() => set("fulfilment", "delivery")} />
                Home delivery
              </label>
            </div>
            <p className="mt-2 text-sm text-deep/70">Delivery coverage and any delivery fee are confirmed by Food Empire. They are not listed here.</p>
          </fieldset>
          {values.fulfilment === "delivery" ? (
            <Field label="Delivery address" error={errors.address}>
              <textarea className={fieldClass} rows={3} value={values.address} onChange={(e) => set("address", e.target.value)} />
            </Field>
          ) : null}
          <Field label="Additional instructions" hint="Optional.">
            <textarea className={fieldClass} rows={3} value={values.extra} onChange={(e) => set("extra", e.target.value)} />
          </Field>
          <Field label="Reference image" hint="Optional. The photo stays on this device. WhatsApp cannot receive it through the link, so you send it in the chat." error={fileError}>
            <input
              className="block w-full text-sm"
              type="file"
              accept="image/*"
              onChange={(event) => onFile(event.target.files?.[0] ?? null)}
            />
          </Field>
          {preview ? <img src={preview} alt="Your reference" className="max-h-64 rounded-lg object-contain" /> : null}
          <button type="submit" className={buttonClass("primary")}>
            Review request
          </button>
        </form>
      ) : (
        <section className="mt-8 rounded-lg border border-forest/15 bg-paper p-5">
          <h2 className="text-2xl text-deep">Check this before WhatsApp</h2>
          <dl className="mt-4 grid gap-3 text-sm">
            <Row term="Name" value={ready.name} />
            <Row term="Phone" value={ready.phone} />
            <Row term="Occasion" value={ready.occasion} />
            <Row term="Design" value={ready.design} />
            <Row term="Size or servings" value={ready.size} />
            <Row term="Preferred flavour" value={ready.flavour} />
            <Row term="Colours" value={ready.colours} />
            <Row term="Quantity" value={String(ready.quantity)} />
            <Row term="Date" value={ready.date} />
            <Row term="Fulfilment" value={ready.fulfilment === "delivery" ? "Home delivery" : "In-store pickup"} />
            {ready.fulfilment === "delivery" ? <Row term="Address" value={ready.address} /> : null}
            {ready.extra.trim() ? <Row term="Instructions" value={ready.extra} /> : null}
            <Row term="Reference image" value={imageName || "None"} />
          </dl>
          {preview ? <img src={preview} alt="Your reference" className="mt-4 max-h-48 rounded-lg object-contain" /> : null}
          <p className="mt-4 text-sm leading-relaxed text-deep/80">
            Opening WhatsApp does not confirm the order. Food Empire will reply about availability, the final
            price and payment. {imageName ? "Send the reference photo in the chat after it opens." : ""}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("primary")}
              onClick={() => setOpened(true)}
            >
              Continue on WhatsApp
            </a>
            <button type="button" className={buttonClass("secondary")} onClick={() => setReady(null)}>
              Edit request
            </button>
          </div>
          {opened ? (
            <p className="mt-4 text-sm leading-relaxed" role="status">
              WhatsApp should be open with your request. If it did not open, use the button again. Your cake is
              not confirmed until Food Empire says so.
            </p>
          ) : null}
        </section>
      )}
    </main>
  );
}

function Row({ term, value }: { term: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-3">
      <dt className="font-medium text-deep">{term}</dt>
      <dd className="whitespace-pre-wrap text-deep/80 sm:col-span-2">{value}</dd>
    </div>
  );
}
