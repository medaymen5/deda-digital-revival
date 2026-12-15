import { z } from "zod";

// DEDA Bridal Enquiry — fields from the final brief, section 4.2.
export const LOOKING_FOR = [
  "Wedding dress",
  "Reception / evening dress",
  "Multiple bridal looks",
  "Other / not sure yet",
] as const;
export const HEARD_FROM = ["Instagram", "Referral", "Website", "Press", "Other"] as const;
export const DATE_MODES = ["date", "period", "unconfirmed"] as const;

// Brief 4.4: DEDA to confirm budget ranges. Until then the question stays open-ended,
// with the brief's "I would prefer to discuss this" option.
export const BUDGET_PREFER_TO_DISCUSS = "I would prefer to discuss this";

// Brief 4.3: exact confirmation shown after submission.
export const BRIDAL_CONFIRMATION =
  "Thank you for getting in touch with Maison DEDA. We have received your bridal enquiry and will review the details before contacting you. We look forward to learning more about your plans.";

const optional = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .transform((v) => (v === "" ? null : v));

export const bridalSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, "Please enter your full name.")
      .max(120, "Please shorten your name."),
    email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(254),
    phone: optional(40, "Please shorten your phone number."),
    dateMode: z.enum(DATE_MODES, {
      errorMap: () => ({ message: "Please tell us your wedding date or approximate period." }),
    }),
    weddingDate: z.string().trim().max(10).default(""),
    weddingPeriod: z.string().trim().max(120, "Please shorten the period.").default(""),
    location: z
      .string()
      .trim()
      .min(2, "Please enter the city and country of your wedding.")
      .max(160, "Please shorten the location."),
    lookingFor: z
      .array(z.enum(LOOKING_FOR))
      .min(1, "Please tell us what you are looking for.")
      .max(4),
    idea: optional(4000, "Please keep your description under 4,000 characters."),
    budget: optional(120, "Please shorten your budget answer."),
    heardFrom: z.union([z.enum(HEARD_FROM), z.literal("")]).transform((v) => (v === "" ? null : v)),
    consent: z.literal(true, {
      errorMap: () => ({
        message: "Please agree to Maison DEDA using your details to respond to your enquiry.",
      }),
    }),
    website: z.string().max(200).default(""),
  })
  .superRefine((v, ctx) => {
    if (v.dateMode === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(v.weddingDate))
      ctx.addIssue({
        code: "custom",
        path: ["weddingDate"],
        message: "Please choose your wedding date.",
      });
    if (v.dateMode === "period" && v.weddingPeriod.length < 2)
      ctx.addIssue({
        code: "custom",
        path: ["weddingPeriod"],
        message: "Please tell us the approximate period, for example “Summer 2027”.",
      });
  });

export type BridalInput = z.input<typeof bridalSchema>;
