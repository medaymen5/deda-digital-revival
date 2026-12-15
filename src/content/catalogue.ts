// LAUNCH CATALOGUE DETAILS (brief, sections 7 and 8).
// Every product page shows these fields once confirmed. Anything still set to TBC is shown as a
// "to be confirmed" note in the draft preview and hidden from the public site after launch.
// The basic product data (name, price, photos, sizes, description) lives in products.ts.

export const TBC = "TBC";
export const isTbc = (v: string | undefined | null) => !v || v.trim() === "" || v.trim() === TBC;

// Product categories are filters inside a collection, never menu items (section 3.1).
// Only categories that have at least one product are shown.
export const CATEGORIES = ["Dresses", "Tops & Shirts", "Skirts & Trousers", "Sets", "Accessories"] as const;
export type Category = (typeof CATEGORIES)[number];

export const COLLECTION_INFO: Record<string, { season: string; concept: string }> = {
  "The Sefsari Collection": {
    season: "May 2027",
    // DEDA TO WRITE / APPROVE: final collection concept statement.
    concept: TBC,
  },
};

// Shown under every price. DEDA TO CONFIRM: tax treatment for each market served.
export const PRICE_NOTE = TBC; // e.g. "Prices include Tunisian VAT. Import duties and taxes may apply on delivery."

export type ProductDetails = {
  collection: string;
  category: Category;
  /** "bag" = Add to Bag; "enquiry" = private enquiry route (for bespoke or one-of-a-kind pieces). */
  purchase: "bag" | "enquiry";
  inspiration: string; // design and its inspiration
  composition: string; // fabric composition
  care: string; // care instructions
  craftsmanship: string; // technique, where known
  fit: string; // fit notes, model size
  dispatch: string; // production or dispatch timeframe, especially made-to-order
};

const draft = (collection: string, category: Category, purchase: ProductDetails["purchase"] = "bag"): ProductDetails => ({
  collection,
  category,
  purchase,
  inspiration: TBC,
  composition: TBC,
  care: TBC,
  craftsmanship: TBC,
  fit: TBC,
  dispatch: TBC,
});

const SEFSARI = "The Sefsari Collection";

// DRAFT: these are the pieces from the previous deda.tn shop, used so the layout can be reviewed.
// Replace them with the actual Sefsari pieces (in products.ts and here) before switching CATALOGUE_LIVE on.
export const PRODUCT_DETAILS: Record<string, ProductDetails> = {
  "the-sleeveless-veste": { ...draft(SEFSARI, "Tops & Shirts"), composition: "Linen, fully lined" },
  "the-sage-blazer": { ...draft(SEFSARI, "Tops & Shirts"), composition: "Natural linen, fully lined" },
  "the-brown-linen-motif-pants": { ...draft(SEFSARI, "Skirts & Trousers"), composition: "Linen", craftsmanship: "Hand embroidery" },
  "the-col-jacket": { ...draft(SEFSARI, "Tops & Shirts"), composition: "Natural cotton, taffeta lining" },
  "the-cuffs-top": { ...draft(SEFSARI, "Tops & Shirts"), composition: "Silk" },
  "the-shell-dress": { ...draft(SEFSARI, "Dresses"), composition: "Fluid satin" },
  "the-motif-shirt": { ...draft(SEFSARI, "Tops & Shirts"), composition: "Natural cotton satin", craftsmanship: "Hand embroidery" },
  "the-cavaliere-belt": { ...draft(SEFSARI, "Accessories"), composition: "Black cotton satin" },
  "the-signature-veste": { ...draft(SEFSARI, "Tops & Shirts", "enquiry"), composition: "Pure black cotton satin" },
};

export const getDetails = (slug: string): ProductDetails =>
  PRODUCT_DETAILS[slug] ?? draft(SEFSARI, "Tops & Shirts");

/**
 * Categories worth offering as filters for a collection: only those with products,
 * and none at all for a small collection (brief, section 3.1). Used by the page and the menu.
 */
export function filterCategories(slugs: string[]): Category[] {
  const cats = CATEGORIES.filter((c) => slugs.some((s) => getDetails(s).category === c));
  return cats.length > 1 && slugs.length > 6 ? cats : [];
}
