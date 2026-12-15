// Commercial policy pages (brief, section 6): activated with the catalogue at launch.
// DEDA TO WRITE every section marked TBC before CATALOGUE_LIVE is switched on.
import { TBC } from "./catalogue";

export type Policy = {
  slug: "shipping" | "returns" | "size-guide" | "terms";
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const POLICIES: Policy[] = [
  {
    slug: "shipping",
    title: "Shipping & Delivery",
    description: "Shipping, delivery times, duties and taxes for Maison DEDA orders.",
    intro: "Every DEDA piece ships from our atelier in Kelibia, Tunisia.",
    sections: [
      { heading: "Destinations", body: TBC },
      { heading: "Production and dispatch times", body: TBC },
      { heading: "Delivery times and costs", body: TBC },
      { heading: "Duties and taxes", body: TBC },
      { heading: "Tracking your order", body: TBC },
    ],
  },
  {
    slug: "returns",
    title: "Returns",
    description: "How to return or exchange a Maison DEDA piece.",
    intro: "Each DEDA piece is made by hand. Please read our returns conditions before ordering.",
    sections: [
      { heading: "Returns period", body: TBC },
      { heading: "Condition of returned pieces", body: TBC },
      { heading: "Made-to-order and personalised pieces", body: TBC },
      { heading: "How to start a return", body: TBC },
      { heading: "Refunds", body: TBC },
    ],
  },
  {
    slug: "size-guide",
    title: "Size Guide",
    description: "Body measurements for Maison DEDA sizes.",
    intro: "Measurements are body measurements in centimetres. If you are between sizes, contact the Maison for advice.",
    sections: [{ heading: "How to measure", body: TBC }],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    description: "Terms and conditions of sale for Maison DEDA.",
    intro: "These terms apply to orders placed with Maison DEDA.",
    sections: [
      { heading: "Orders and acceptance", body: TBC },
      { heading: "Prices and payment", body: TBC },
      { heading: "Delivery", body: TBC },
      { heading: "Returns and refunds", body: TBC },
      { heading: "Liability", body: TBC },
      { heading: "Contact", body: TBC },
    ],
  },
];

// DEDA TO CONFIRM: the measurements for each size (cm). Rows with TBC values show as drafts.
export const SIZE_CHART: { size: string; bust: string; waist: string; hips: string }[] = [
  { size: "XS", bust: TBC, waist: TBC, hips: TBC },
  { size: "S", bust: TBC, waist: TBC, hips: TBC },
  { size: "M", bust: TBC, waist: TBC, hips: TBC },
  { size: "L", bust: TBC, waist: TBC, hips: TBC },
  { size: "XL", bust: TBC, waist: TBC, hips: TBC },
];

export const getPolicy = (slug: string) => POLICIES.find((p) => p.slug === slug);

const filled = (v: string) => v.trim() !== "" && v.trim() !== TBC;

/** A policy is ready to publish once DEDA has written at least one section (or, for the size guide, one full size row). */
export function isPolicyReady(slug: Policy["slug"]): boolean {
  if (slug === "size-guide") return SIZE_CHART.some((r) => [r.bust, r.waist, r.hips].every(filled));
  return (getPolicy(slug)?.sections ?? []).some((s) => filled(s.body));
}
