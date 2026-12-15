import { useId, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/content/site";
import {
  BRIDAL_CONFIRMATION,
  BUDGET_PREFER_TO_DISCUSS,
  bridalSchema,
  DATE_MODES,
  HEARD_FROM,
  LOOKING_FOR,
} from "@/lib/bridal";
import { openEmail } from "@/lib/mailto";
import { cn } from "@/lib/utils";

const field = "h-12 rounded-none bg-background";
const label = "eyebrow mb-3 block";
const chip = (on: boolean) =>
  cn(
    "cursor-pointer border px-4 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
    on ? "border-ink bg-ink text-paper" : "border-border hover:border-ink",
  );

const DATE_LABELS: Record<(typeof DATE_MODES)[number], string> = {
  date: "I have a date",
  period: "Approximate period",
  unconfirmed: "Not confirmed yet",
};

/** DEDA Bridal Enquiry — the bride's first message to the Maison (brief, section 4). */
export function BridalEnquiryForm() {
  const id = useId();
  const [dateMode, setDateMode] = useState<(typeof DATE_MODES)[number]>("date");
  const [lookingFor, setLookingFor] = useState<string[]>([]);
  const [discussBudget, setDiscussBudget] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function toggle(v: string) {
    setLookingFor((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const result = bridalSchema.safeParse({
      fullName: f.get("fullName") ?? "",
      email: f.get("email") ?? "",
      phone: f.get("phone") ?? "",
      dateMode,
      weddingDate: f.get("weddingDate") ?? "",
      weddingPeriod: f.get("weddingPeriod") ?? "",
      location: f.get("location") ?? "",
      lookingFor,
      idea: f.get("idea") ?? "",
      budget: discussBudget ? BUDGET_PREFER_TO_DISCUSS : (f.get("budget") ?? ""),
      heardFrom: f.get("heardFrom") ?? "",
      consent: f.get("consent") === "on",
      website: f.get("website") ?? "",
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    const d = result.data;
    const when =
      d.dateMode === "date"
        ? d.weddingDate
        : d.dateMode === "period"
          ? d.weddingPeriod
          : "Not confirmed yet";
    openEmail("DEDA Bridal Enquiry", [
      "DEDA Bridal Enquiry",
      "",
      `Full name: ${d.fullName}`,
      `Email: ${d.email}`,
      d.phone && `Phone / WhatsApp: ${d.phone}`,
      `Wedding date or period: ${when}`,
      `Wedding location: ${d.location}`,
      `Looking for: ${d.lookingFor.join(", ")}`,
      d.idea &&
        `
What I would like DEDA to create:
${d.idea}
`,
      d.budget && `Budget: ${d.budget}`,
      d.heardFrom && `Heard about DEDA through: ${d.heardFrom}`,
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
          Your email app has opened with your enquiry. Please press Send to deliver it to{" "}
          {SITE.email}. If nothing opened, email us directly at{" "}
          <a
            href={`mailto:${SITE.email}?subject=DEDA%20Bridal%20Enquiry`}
            className="underline underline-offset-4"
          >
            {SITE.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="eyebrow link-underline mt-6 cursor-pointer"
        >
          Edit my enquiry
        </button>
      </div>
    );
  }

  const failure = error;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="DEDA Bridal Enquiry"
      className="space-y-10 border-t border-border pt-10"
    >
      <p className="eyebrow">DEDA Bridal Enquiry</p>

      {/* 1–3 Contact details */}
      <div className="grid gap-7 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Full name *
          </label>
          <Input
            id={`${id}-name`}
            name="fullName"
            autoComplete="name"
            maxLength={120}
            required
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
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
        <div className="md:col-span-2">
          <label htmlFor={`${id}-phone`} className={label}>
            Phone / WhatsApp number (optional)
          </label>
          <Input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            placeholder="Include your country code, e.g. +216 …"
            className={field}
          />
        </div>
      </div>

      {/* 4 Wedding date or approximate period */}
      <fieldset>
        <legend className={label}>Wedding date or approximate period *</legend>
        <div className="flex flex-wrap gap-3">
          {DATE_MODES.map((m) => (
            <label key={m} className={chip(dateMode === m)}>
              <input
                type="radio"
                name="dateMode"
                value={m}
                checked={dateMode === m}
                onChange={() => setDateMode(m)}
                className="sr-only"
              />
              {DATE_LABELS[m]}
            </label>
          ))}
        </div>
        {dateMode === "date" && (
          <div className="mt-5 max-w-xs">
            <label htmlFor={`${id}-date`} className="sr-only">
              Wedding date
            </label>
            <Input id={`${id}-date`} name="weddingDate" type="date" className={field} />
          </div>
        )}
        {dateMode === "period" && (
          <div className="mt-5 max-w-md">
            <label htmlFor={`${id}-period`} className="sr-only">
              Approximate period
            </label>
            <Input
              id={`${id}-period`}
              name="weddingPeriod"
              maxLength={120}
              placeholder="For example: Summer 2027"
              className={field}
            />
          </div>
        )}
      </fieldset>

      {/* 5 Wedding location */}
      <div>
        <label htmlFor={`${id}-location`} className={label}>
          Wedding location *
        </label>
        <Input
          id={`${id}-location`}
          name="location"
          maxLength={160}
          required
          placeholder="City and country"
          className={field}
        />
      </div>

      {/* 6 What are you looking for? */}
      <fieldset>
        <legend className={label}>What are you looking for? *</legend>
        <div className="flex flex-wrap gap-3">
          {LOOKING_FOR.map((v) => (
            <label key={v} className={chip(lookingFor.includes(v))}>
              <input
                type="checkbox"
                checked={lookingFor.includes(v)}
                onChange={() => toggle(v)}
                className="sr-only"
              />
              {v}
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Choose all that apply.</p>
      </fieldset>

      {/* 7 What would you like DEDA to create? */}
      <div>
        <label htmlFor={`${id}-idea`} className={label}>
          What would you like DEDA to create? (optional)
        </label>
        <Textarea
          id={`${id}-idea`}
          name="idea"
          rows={6}
          maxLength={4000}
          placeholder="A few words about your idea, your preferences or what inspires you."
          className="rounded-none bg-background"
        />
      </div>

      {/* 8 Budget range */}
      <div>
        <label htmlFor={`${id}-budget`} className={label}>
          Do you have a budget range in mind? (optional)
        </label>
        {!discussBudget && (
          <Input
            id={`${id}-budget`}
            name="budget"
            maxLength={120}
            placeholder="Your budget range and currency"
            className={cn(field, "max-w-md")}
          />
        )}
        <label className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={discussBudget}
            onChange={(e) => setDiscussBudget(e.target.checked)}
            className="h-4 w-4 accent-ink"
          />
          {BUDGET_PREFER_TO_DISCUSS}
        </label>
      </div>

      {/* 9 How did you hear about DEDA? */}
      <fieldset>
        <legend className={label}>How did you hear about DEDA? (optional)</legend>
        <div className="flex flex-wrap gap-3">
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
          <input
            className="mt-1 h-4 w-4 shrink-0 accent-ink"
            type="checkbox"
            name="consent"
            required
          />
          <span>
            I agree that Maison DEDA may use the information in this enquiry to understand my
            request and contact me about it. Read our{" "}
            <Link to="/privacy" className="underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <p className="text-xs text-muted-foreground">
          Sending an enquiry does not confirm a reservation. Please do not include sensitive
          information that is not needed for your enquiry.
        </p>
      </div>

      {failure && (
        <p role="alert" className="text-sm text-destructive">
          {failure}
        </p>
      )}

      <Button type="submit" variant="ink" size="xl">
        Send my bridal enquiry
      </Button>
      <p className="text-xs text-muted-foreground">
        Your enquiry opens in your email app, addressed to {SITE.email}, ready to send.
      </p>
    </form>
  );
}
