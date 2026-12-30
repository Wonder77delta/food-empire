import { site } from "@/lib/site";

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export const generalEnquiry = [
  "Hello Food Empire,",
  "",
  "I would like to enquire about a cake.",
  "Please confirm what you can make, the price and the next step.",
  "This message is a request only. It is not a confirmed order.",
].join("\n");

export function buildSingleCakeMessage(input: {
  name: string;
  category: string;
  quantity: number;
  notes: string;
}) {
  return [
    "Hello Food Empire,",
    "",
    "I would like to enquire about a sample cake design.",
    "Please confirm availability and the price. This is not a confirmed order.",
    "",
    `Cake: ${input.name}`,
    `Category: ${input.category}`,
    `Quantity: ${input.quantity}`,
    "Price: on request",
    input.notes.trim() ? `Notes: ${input.notes.trim()}` : "",
    "",
    "I can share the date, preferred flavour and delivery or pickup details in this chat.",
    "The design on the website is an illustrative sample.",
  ]
    .filter(Boolean)
    .join("\n");
}

export type OrderLineInput = {
  name: string;
  quantity: number;
  notes: string;
};

export function buildOrderMessage(input: {
  lines: OrderLineInput[];
  name: string;
  phone: string;
  fulfilment: "delivery" | "pickup";
  date: string;
  address: string;
  extra: string;
}) {
  const items = input.lines
    .map((line, index) => {
      const notes = line.notes.trim() ? `\n   Notes: ${line.notes.trim()}` : "";
      return `${index + 1}. ${line.name} × ${line.quantity}${notes}`;
    })
    .join("\n");

  return [
    "Hello Food Empire,",
    "",
    "I would like to enquire about this cake order.",
    "Please confirm availability, the final price and payment.",
    "This message is a request only. It is not a confirmed order.",
    "",
    "Items:",
    items,
    "",
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Fulfilment: ${input.fulfilment === "delivery" ? "Home delivery" : "In-store pickup"}`,
    `Preferred date: ${input.date}`,
    input.fulfilment === "delivery" ? `Delivery address: ${input.address.trim()}` : "",
    input.extra.trim() ? `Additional instructions: ${input.extra.trim()}` : "",
    "",
    "Designs on the website are illustrative samples until you confirm them.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildCustomMessage(input: {
  name: string;
  phone: string;
  occasion: string;
  design: string;
  size: string;
  flavour: string;
  colours: string;
  quantity: number;
  date: string;
  fulfilment: "delivery" | "pickup";
  address: string;
  extra: string;
  imageName: string;
}) {
  return [
    "Hello Food Empire,",
    "",
    "I would like to request a custom cake.",
    "Please confirm whether you can make it, the price and payment.",
    "This message is a request only. It is not a confirmed order.",
    "",
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Occasion: ${input.occasion}`,
    `Preferred design: ${input.design}`,
    `Size or servings: ${input.size}`,
    `Preferred flavour: ${input.flavour}`,
    `Colours: ${input.colours}`,
    `Quantity: ${input.quantity}`,
    `Date: ${input.date}`,
    `Fulfilment: ${input.fulfilment === "delivery" ? "Home delivery" : "In-store pickup"}`,
    input.fulfilment === "delivery" ? `Delivery address: ${input.address.trim()}` : "",
    input.extra.trim() ? `Additional instructions: ${input.extra.trim()}` : "",
    input.imageName
      ? `Reference image selected on the website: ${input.imageName}. Please ask me to send the photo in this chat. It was not attached automatically.`
      : "Reference image: none selected.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildContactMessage(input: { name: string; phone: string; message: string }) {
  return [
    "Hello Food Empire,",
    "",
    "I have a question.",
    "",
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Message: ${input.message}`,
  ].join("\n");
}
