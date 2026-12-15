import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { contactSchema } from "./contact";

const FAILED = "We couldn't send your message. Please try again, or email maisondeda@gmail.com.";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: false, message: FAILED };
    const request = getRequest();
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).host !== new URL(request.url).host) {
      return { ok: false, message: "Please write to us from the Maison DEDA website." };
    }
    const ip = request.headers.get("cf-connecting-ip") ?? "local";
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`contact:${ip}`));
    const key =
      "contact:" +
      Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: allowed, error: limitError } = await supabaseAdmin.rpc(
      "claim_newsletter_request",
      { request_key: key },
    );
    if (limitError) return { ok: false, message: FAILED };
    if (!allowed)
      return {
        ok: false,
        message:
          "Too many messages in a short time. Please try again in an hour, or email maisondeda@gmail.com.",
      };
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      enquiry_type: data.enquiryType,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company,
      message: data.message,
      consent: data.consent,
    });
    if (error) return { ok: false, message: FAILED };
    return {
      ok: true,
      message:
        "Thank you for getting in touch with Maison DEDA. We have received your message and will review it before contacting you.",
    };
  });
