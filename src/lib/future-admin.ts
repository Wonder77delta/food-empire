/**
 * Shape reserved for a future private bakery dashboard.
 * Nothing in this file is wired to a database, and no admin screen is exposed
 * to visitors. Personal enquiry details go to WhatsApp instead of being stored.
 */
export type FutureProduct = {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  summary: string;
  description: string;
  imagePaths: string[];
  available: boolean;
  /** Null until Food Empire supplies a verified price. Never invent one. */
  priceNaira: number | null;
};

export type FutureCategory = {
  id: string;
  label: string;
  sort: number;
};

export type FutureGalleryImage = {
  id: string;
  path: string;
  alt: string;
  caption: string;
};

export type FutureBusinessSettings = {
  phoneDisplay: string;
  whatsappE164: string;
  address: string;
  hoursSummary: string;
};
