import { useState, useId, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterSchema } from "@/lib/newsletter";
import { joinNewsletter } from "@/lib/newsletter.functions";

export function NewsletterForm() {
  const id = useId();
  const [error, setError] = useState("");
  const submit = useServerFn(joinNewsletter);
  const mutation = useMutation({ mutationFn: submit });
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const result = newsletterSchema.safeParse({ email: form.get("email"), consent: form.get("consent") === "on", website: form.get("website") ?? "" });
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Please check your details."); return; }
    setError("");
    mutation.mutate({ data: result.data });
  }
  if (mutation.data?.ok) return <p role="status" className="display border-y border-border py-8 text-2xl">{mutation.data.message}</p>;
  return <form onSubmit={onSubmit} className="space-y-5" aria-label="Collection newsletter">
    <label htmlFor={`${id}-email`} className="eyebrow block">Email address</label>
    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
      <Input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={254} required placeholder="Your email address" className="h-12 rounded-none" />
      <Button type="submit" variant="ink" size="lg" disabled={mutation.isPending}>{mutation.isPending ? "Joining…" : "Join the list"}</Button>
    </div>
    <div className="sr-only" aria-hidden="true"><label htmlFor={`${id}-website`}>Leave this blank</label><input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" /></div>
    <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><input className="mt-1 h-4 w-4 shrink-0 accent-ink" type="checkbox" name="consent" required />I agree to receive collection announcements and early-access news from Maison DEDA.</label>
    <p className="text-sm text-muted-foreground">Read our <Link to="/privacy" className="underline underline-offset-4">Privacy Policy</Link>. Contact the Maison to withdraw your consent at any time.</p>
    {(error || mutation.isError || mutation.data?.ok === false) && <p role="alert" className="text-sm">{error || (mutation.isError ? "Registration is temporarily unavailable. Please try again." : mutation.data?.message)}</p>}
  </form>;
}
