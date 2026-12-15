import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { BRIDAL_CONFIRMATION, bridalSchema } from "./bridal";

const FAILED = "We couldn't send your enquiry. Please try again, or email maisondeda@gmail.com.";

export const submitBridalEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => bridalSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: false, message: FAILED };
    const request = getRequest();
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).host !== new URL(request.url).host) {
      return { ok: false, message: "Please send your enquiry from the Maison DEDA website." };
    }
    const ip = request.headers.get("cf-connecting-ip") ?? "local";
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`bridal:${ip}`));
    const key =
      "bridal:" + Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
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
          "Too many enquiries in a short time. Please try again in an hour, or email maisondeda@gmail.com.",
      };
    const { error } = await supabaseAdmin.from("bridal_enquiries").insert({
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      wedding_date: data.dateMode === "date" ? data.weddingDate : null,
      wedding_period: data.dateMode === "period" ? data.weddingPeriod : null,
      date_not_confirmed: data.dateMode === "unconfirmed",
      wedding_location: data.location,
      looking_for: data.lookingFor,
      creation_idea: data.idea,
      budget: data.budget,
      heard_from: data.heardFrom,
      consent: data.consent,
    });
    if (error) return { ok: false, message: FAILED };
    return { ok: true, message: BRIDAL_CONFIRMATION };
  });
