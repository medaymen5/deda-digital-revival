import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/content/site";
import {
  BRIDAL_CONFIRMATION,
  BUDGET_OWN_RANGE,
  BUDGET_PREFER_TO_DISCUSS,
  BUDGET_RANGES,
  bridalSchema,
  HEARD_FROM,
  LOOKING_FOR,
} from "@/lib/bridal";
import { openEmail } from "@/lib/mailto";
import { cn } from "@/lib/utils";

const field = "h-12 rounded-none bg-background";
const labelCls = "eyebrow mb-3 block";
const chip = (on: boolean) =>
  cn(
    "cursor-pointer border px-4 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
    on ? "border-ink bg-ink text-paper" : "border-border hover:border-ink",
  );

function Num({ n, children }: { n: number; children: ReactNode }) {
  return (
    <>
      <span className="mr-2 text-muted-foreground">{n}.</span>
      {children}
    </>
  );
}

// 8. Budget choices: DEDA's confirmed ranges, or an own-range answer until they are confirmed.
const BUDGET_CHOICES = [...(BUDGET_RANGES.length ? BUDGET_RANGES : [BUDGET_OWN_RANGE]), BUDGET_PREFER_TO_DISCUSS];

/** DEDA Bridal Enquiry — the bride's first message to the Maison (brief, section 4.2). */
export function BridalEnquiryForm() {
  const id = useId();
  const [notConfirmed, setNotConfirmed] = useState(false);
  const [lookingFor, setLookingFor] = useState("");
  const [budgetChoice, setBudgetChoice] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const result = bridalSchema.safeParse({
      fullName: f.get("fullName") ?? "",
      email: f.get("email") ?? "",
      phone: f.get("phone") ?? "",
      weddingDate: f.get("weddingDate") ?? "",
      dateNotConfirmed: notConfirmed,
      location: f.get("location") ?? "",
      lookingFor,
      idea: f.get("idea") ?? "",
      budgetChoice,
      budgetOwn: f.get("budgetOwn") ?? "",
      heardFrom: f.get("heardFrom") ?? "",
      consent: f.get("consent") === "on",
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    const d = result.data;
    openEmail("DEDA Bridal Enquiry", [
      "DEDA Bridal Enquiry",
      "",
      `1. Full name: ${d.fullName}`,
      `2. Email address: ${d.email}`,
      d.phone && `3. Phone / WhatsApp: ${d.phone}`,
      `4. Wedding date: ${d.dateNotConfirmed ? "Not confirmed yet" : d.weddingDate}`,
      `5. Wedding location: ${d.location}`,
      `6. Looking for: ${d.lookingFor}`,
      d.idea && `7. What I would like DEDA to create:\n${d.idea}`,
      d.budget && `8. Budget range: ${d.budget}`,
      d.heardFrom && `9. Heard about DEDA through: ${d.heardFrom}`,
      "",
      "I agree that Maison DEDA may use the information in this enquiry to contact me about it.",
    ]);
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="border-y border-border py-12">
        <p className="eyebrow text-muted-foreground">DEDA Bridal Enquiry</p>
        <p className="display mt-6 text-3xl leading-snug md:text-4xl">{BRIDAL_CONFIRMATION}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          Your email app has opened with your enquiry. Please press Send to deliver it to {SITE.email}. If nothing opened, email us directly at{" "}
          <a href={`mailto:${SITE.email}?subject=DEDA%20Bridal%20Enquiry`} className="underline underline-offset-4">
            {SITE.email}
          </a>
          .
        </p>
        <button type="button" onClick={() => setSent(false)} className="eyebrow link-underline mt-6 cursor-pointer">
          Edit my enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="DEDA Bridal Enquiry" className="space-y-10 border-t border-border pt-10">
      <p className="eyebrow">DEDA Bridal Enquiry</p>

      <div className="grid gap-7 md:grid-cols-2">
        {/* 1. Full name — required, short text */}
        <div>
          <label htmlFor={`${id}-name`} className={labelCls}>
            <Num n={1}>Full name *</Num>
          </label>
          <Input id={`${id}-name`} name="fullName" autoComplete="name" maxLength={120} required className={field} />
        </div>
        {/* 2. Email address — required */}
        <div>
          <label htmlFor={`${id}-email`} className={labelCls}>
            <Num n={2}>Email address *</Num>
          </label>
          <Input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={254} required className={field} />
        </div>
        {/* 3. Phone / WhatsApp — optional, include country code */}
        <div>
          <label htmlFor={`${id}-phone`} className={labelCls}>
            <Num n={3}>Phone / WhatsApp number (optional)</Num>
          </label>
          <Input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Include your country code, e.g. +216 …" className={field} />
        </div>
      </div>

      {/* 4. Wedding date or approximate period — required, date picker with "Not confirmed yet" */}
      <fieldset>
        <legend className={labelCls}>
          <Num n={4}>Wedding date or approximate period *</Num>
        </legend>
        <div className="flex flex-wrap items-center gap-4">
          <label htmlFor={`${id}-date`} className="sr-only">
            Wedding date
          </label>
          <Input id={`${id}-date`} name="weddingDate" type="date" disabled={notConfirmed} className={cn(field, "w-full max-w-xs disabled:opacity-40")} />
          <label className={chip(notConfirmed)}>
            <input type="checkbox" checked={notConfirmed} onChange={(e) => setNotConfirmed(e.target.checked)} className="sr-only" />
            Not confirmed yet
          </label>
        </div>
      </fieldset>

      {/* 5. Wedding location — required, city and country */}
      <div>
        <label htmlFor={`${id}-location`} className={labelCls}>
          <Num n={5}>Wedding location *</Num>
        </label>
        <Input id={`${id}-location`} name="location" maxLength={160} required placeholder="City and country" className={cn(field, "max-w-xl")} />
      </div>

      {/* 6. What are you looking for? — required, multiple choice */}
      <fieldset>
        <legend className={labelCls}>
          <Num n={6}>What are you looking for? *</Num>
        </legend>
        <div className="flex flex-wrap gap-3">
          {LOOKING_FOR.map((v) => (
            <label key={v} className={chip(lookingFor === v)}>
              <input type="radio" name="lookingFor" value={v} checked={lookingFor === v} onChange={() => setLookingFor(v)} className="sr-only" />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      {/* 7. What would you like DEDA to create? — optional, long text */}
      <div>
        <label htmlFor={`${id}-idea`} className={labelCls}>
          <Num n={7}>What would you like DEDA to create? (optional)</Num>
        </label>
        <Textarea
          id={`${id}-idea`}
          name="idea"
          rows={6}
          maxLength={4000}
          placeholder="Tell us a little about your idea, your preferences or what inspires you."
          className="rounded-none bg-background"
        />
      </div>

      {/* 8. Do you have a budget range in mind? — optional but recommended, multiple choice */}
      <fieldset>
        <legend className={labelCls}>
          <Num n={8}>Do you have a budget range in mind? (optional, but recommended)</Num>
        </legend>
        <div className="flex flex-wrap gap-3">
          {BUDGET_CHOICES.map((v) => (
            <label key={v} className={chip(budgetChoice === v)}>
              <input type="radio" name="budgetChoice" value={v} checked={budgetChoice === v} onChange={() => setBudgetChoice(v)} className="sr-only" />
              {v}
            </label>
          ))}
        </div>
        {budgetChoice === BUDGET_OWN_RANGE && (
          <div className="mt-5 max-w-md">
            <label htmlFor={`${id}-budget`} className="sr-only">
              Your budget range
            </label>
            <Input id={`${id}-budget`} name="budgetOwn" maxLength={120} placeholder="Your budget range and currency" className={field} />
          </div>
        )}
      </fieldset>

      {/* 9. How did you hear about DEDA? — optional */}
      <fieldset>
        <legend className={labelCls}>
          <Num n={9}>How did you hear about DEDA? (optional)</Num>
        </legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {HEARD_FROM.map((v) => (
            <label key={v} className="flex cursor-pointer items-center gap-2 text-sm">
              <input type="radio" name="heardFrom" value={v} className="h-4 w-4 accent-ink" />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Privacy notice and consent near the submit button (brief 4.3) */}
      <div className="space-y-4 border-t border-border pt-8">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input className="mt-1 h-4 w-4 shrink-0 accent-ink" type="checkbox" name="consent" required />
          <span>
            I agree that Maison DEDA may use the information in this enquiry to understand my request and contact me about it. Read our{" "}
            <Link to="/privacy" className="underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <p className="text-xs text-muted-foreground">
          Sending an enquiry does not confirm a reservation. Please do not include sensitive information that is not needed for your enquiry.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" variant="ink" size="xl">
        Send my bridal enquiry
      </Button>
      <p className="text-xs text-muted-foreground">Your enquiry opens in your email app, addressed to {SITE.email}, ready to send.</p>
    </form>
  );
}
