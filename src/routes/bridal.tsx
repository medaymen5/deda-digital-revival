import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { img } from "@/lib/images";
import { sendToDeda } from "@/lib/send-to-deda";

export const Route = createFileRoute("/bridal")({
  head: () => ({
    meta: [
      { title: "Bridal Couture — Private Reservations — Maison DEDA" },
      { name: "description", content: "Reserve a private Bridal or Couture appointment with Maison DEDA. A unique piece handmade in our Tunisian atelier." },
      { property: "og:title", content: "Bridal Couture — Maison DEDA" },
      { property: "og:description", content: "Private Bridal and Couture reservations at Maison DEDA's Tunisian atelier." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Bridal,
});

const BUDGETS = ["Under 3,000 TND", "3,000 – 6,000 TND", "6,000 – 10,000 TND", "Over 10,000 TND"];

function Bridal() {
  const [form, setForm] = useState({ name: "", address: "", occasion: "", date: "", budget: "" });
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const summary = [
      "Hello DEDA, I would like a private Couture/Bridal reservation:",
      `Name: ${form.name}`,
      `Address: ${form.address}`,
      `Occasion: ${form.occasion}`,
      `Date: ${form.date}`,
      `Budget range: ${form.budget}`,
    ].join("\n");
    void sendToDeda(summary, "Reservation details copied");
  };

  return (
    <>
      <PageIntro eyebrow="Private reservations" title="Bridal Couture">
        <p>
          A one-of-a-kind piece for your most meaningful day, imagined with you and handmade by our artisans. Share a
          few details and we will contact you to arrange your private appointment.
        </p>
      </PageIntro>
      <section className="mx-auto grid max-w-[1600px] gap-16 px-5 md:grid-cols-2 md:px-10">
        <div className="img-zoom bg-secondary">
          <img src={img("hero-3")} alt="DEDA couture gown" className="aspect-[4/5] w-full object-cover" />
        </div>
        <form onSubmit={submit} className="flex flex-col gap-7">
          <Field id="name" label="Full name" value={form.name} onChange={set("name")} />
          <Field id="address" label="Address" value={form.address} onChange={set("address")} />
          <Field id="occasion" label="Occasion (wedding, engagement, henna…)" value={form.occasion} onChange={set("occasion")} />
          <Field id="date" label="Date of the occasion" type="date" value={form.date} onChange={set("date")} />
          <div className="flex flex-col gap-3">
            <Label htmlFor="budget" className="eyebrow font-normal">Budget range</Label>
            <select
              id="budget"
              required
              value={form.budget}
              onChange={(e) => set("budget")(e.target.value)}
              className="h-11 border border-input bg-background px-3 text-base"
            >
              <option value="" disabled>Select a range</option>
              {BUDGETS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <Button type="submit" variant="ink" size="xl" className="mt-4">
            Request my reservation
          </Button>
          <p className="text-sm text-muted-foreground">Your details are copied and sent to DEDA via Instagram.</p>
        </form>
      </section>
    </>
  );
}

function Field({ id, label, value, onChange, type = "text" }: { id: string; label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor={id} className="eyebrow font-normal">{label}</Label>
      <Input id={id} type={type} required value={value} onChange={(e) => onChange(e.target.value)} className="h-11 rounded-none" />
    </div>
  );
}
