import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { newsletterSchema } from "./newsletter";

export const joinNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input) => newsletterSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: false, message: "We couldn't save your registration. Please try again." };
    const request = getRequest();
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).host !== new URL(request.url).host) {
      return { ok: false, message: "Please register from the Maison DEDA website." };
    }
    const ip = request.headers.get("cf-connecting-ip") ?? "local";
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
    const key = Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: allowed, error: limitError } = await supabaseAdmin.rpc("claim_newsletter_request", { request_key: key });
    if (limitError) return { ok: false, message: "Registration is temporarily unavailable. Please try again later." };
    if (!allowed) return { ok: false, message: "Too many attempts. Please try again in an hour." };
    const { error } = await supabaseAdmin.from("newsletter_signups").upsert({ email: data.email, consent: data.consent }, { onConflict: "email", ignoreDuplicates: true });
    if (error) return { ok: false, message: "We couldn't save your registration. Please try again later." };
    return { ok: true, message: "Thank you. You’re on the list to discover Maison DEDA’s first collection." };
  });
