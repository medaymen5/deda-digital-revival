import { useId, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/content/site";
import { contactSchema, ENQUIRY_TYPES, type EnquiryType } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";

const field = "h-12 rounded-none bg-background";

export function ContactForm({
  enquiryType,
  onEnquiryTypeChange,
}: {
  enquiryType: EnquiryType;
  onEnquiryTypeChange: (t: EnquiryType) => void;
}) {
  const id = useId();
  const [error, setError] = useState("");
  const submit = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: submit });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const result = contactSchema.safeParse({
      enquiryType,
      name: f.get("name") ?? "",
      email: f.get("email") ?? "",
      phone: f.get("phone") ?? "",
      company: f.get("company") ?? "",
      message: f.get("message") ?? "",
      consent: f.get("consent") === "on",
      website: f.get("website") ?? "",
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    mutation.mutate({ data: result.data });
  }

  if (mutation.data?.ok) {
    return (
      <div role="status" className="border-y border-border py-10">
        <p className="display text-3xl">Thank you.</p>
        <p className="prose-deda mt-5">{mutation.data.message}</p>
      </div>
    );
  }

  const showCompany = enquiryType !== "general";
  const failure =
    error ||
    (mutation.isError
      ? `We couldn't send your message. Please try again, or email ${SITE.email}.`
      : mutation.data?.ok === false
        ? mutation.data.message
        : "");

  return (
    <form onSubmit={onSubmit} className="space-y-7" aria-label="Contact the Maison" noValidate>
      <fieldset>
        <legend className="eyebrow mb-4 block">Subject of your enquiry</legend>
        <div className="flex flex-wrap gap-3">
          {ENQUIRY_TYPES.map((t) => (
            <label
              key={t.value}
              className={`cursor-pointer border px-4 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${enquiryType === t.value ? "border-ink bg-ink text-paper" : "border-border hover:border-ink"}`}
            >
              <input
                type="radio"
                name="enquiryType"
                value={t.value}
                checked={enquiryType === t.value}
                onChange={() => onEnquiryTypeChange(t.value)}
                className="sr-only"
              />
              {t.label}
            </label>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          For a bridal creation, please{" "}
          <Link to="/bridal" hash="enquiry" className="underline underline-offset-4">
            start your bridal enquiry
          </Link>
          .
        </p>
      </fieldset>

      <div className="grid gap-7 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="eyebrow mb-3 block">
            Full name *
          </label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            maxLength={120}
            required
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="eyebrow mb-3 block">
            Email address *
          </label>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="eyebrow mb-3 block">
            Phone / WhatsApp (optional)
          </label>
          <Input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            placeholder="Include your country code"
            className={field}
          />
        </div>
        {showCompany && (
          <div>
            <label htmlFor={`${id}-company`} className="eyebrow mb-3 block">
              {enquiryType === "press"
                ? "Publication or organisation (optional)"
                : "Boutique or company (optional)"}
            </label>
            <Input
              id={`${id}-company`}
              name="company"
              autoComplete="organization"
              maxLength={160}
              className={field}
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="eyebrow mb-3 block">
          Your message *
        </label>
        <Textarea
          id={`${id}-message`}
          name="message"
          rows={6}
          maxLength={4000}
          required
          className="rounded-none bg-background"
        />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this blank</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
        <input
          className="mt-1 h-4 w-4 shrink-0 accent-ink"
          type="checkbox"
          name="consent"
          required
        />
        <span>
          I agree that Maison DEDA may use these details to reply to my enquiry. Read our{" "}
          <Link to="/privacy" className="underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {failure && (
        <p role="alert" className="text-sm text-destructive">
          {failure}
        </p>
      )}

      <Button type="submit" variant="ink" size="lg" disabled={mutation.isPending}>
        {mutation.isPending ? "Sending…" : "Send your message"}
      </Button>
    </form>
  );
}
