import { z } from "zod";

// DEDA Bridal Enquiry — the 9 fields of the final brief, section 4.2 (Recommended Fillout fields).

// 6. What are you looking for? — multiple choice (one answer).
export const LOOKING_FOR = ["Wedding dress", "Reception / evening dress", "Multiple bridal looks", "Other / not sure yet"] as const;

// 8. Budget — multiple choice with ranges to be confirmed by DEDA (brief 4.4).
// DEDA TO CONFIRM: add the approved ranges here, e.g. ["Under 3,000 TND", "3,000 – 6,000 TND", …].
// While this list is empty, the form offers "I have a range in mind" with a short answer instead.
export const BUDGET_RANGES: string[] = [];
export const BUDGET_PREFER_TO_DISCUSS = "I would prefer to discuss this";
export const BUDGET_OWN_RANGE = "I have a range in mind";

// 9. How did you hear about DEDA?
export const HEARD_FROM = ["Instagram", "Referral", "Website", "Press", "Other"] as const;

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
    fullName: z.string().trim().min(1, "Please enter your full name.").max(120, "Please shorten your name."),
    email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(254),
    phone: optional(40, "Please shorten your phone number."),
    weddingDate: z.string().trim().max(10).default(""),
    dateNotConfirmed: z.boolean(),
    location: z.string().trim().min(2, "Please enter the city and country of your wedding.").max(160, "Please shorten the location."),
    lookingFor: z.enum(LOOKING_FOR, { errorMap: () => ({ message: "Please tell us what you are looking for." }) }),
    idea: optional(4000, "Please keep your description under 4,000 characters."),
    budgetChoice: z.string().max(120).default(""),
    budgetOwn: z.string().trim().max(120, "Please shorten your budget answer.").default(""),
    heardFrom: z.union([z.enum(HEARD_FROM), z.literal("")]).transform((v) => (v === "" ? null : v)),
    consent: z.literal(true, { errorMap: () => ({ message: "Please agree to Maison DEDA using your details to respond to your enquiry." }) }),
  })
  .superRefine((v, ctx) => {
    if (!v.dateNotConfirmed && !/^\d{4}-\d{2}-\d{2}$/.test(v.weddingDate))
      ctx.addIssue({ code: "custom", path: ["weddingDate"], message: "Please choose your wedding date, or select “Not confirmed yet”." });
  })
  .transform((v) => ({
    ...v,
    budget: v.budgetChoice === BUDGET_OWN_RANGE ? v.budgetOwn || null : v.budgetChoice === "" ? null : v.budgetChoice,
  }));

export type BridalInput = z.input<typeof bridalSchema>;
