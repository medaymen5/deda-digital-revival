import { z } from "zod";

// Contact page enquiry routes (final brief, section 3.5). Bridal enquiries go to the Bridal Couture page.
export const ENQUIRY_TYPES = [
  { value: "general", label: "General enquiries" },
  { value: "press", label: "Press and collaborations" },
  { value: "wholesale", label: "Wholesale and stockists" },
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];

const optional = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .transform((v) => (v === "" ? null : v));

export const contactSchema = z.object({
  enquiryType: z.enum(["general", "press", "wholesale"], {
    errorMap: () => ({ message: "Please choose the subject of your enquiry." }),
  }),
  name: z.string().trim().min(1, "Please enter your name.").max(120, "Please shorten your name."),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(254),
  phone: optional(40, "Please shorten your phone number."),
  company: optional(160, "Please shorten the organisation name."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a few words about your enquiry.")
    .max(4000, "Please keep your message under 4,000 characters."),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please agree to Maison DEDA using your details to reply to you.",
    }),
  }),
  website: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
