import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { img } from "@/lib/images";
import { sendToDeda } from "@/lib/send-to-deda";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "SS27 Collection Wait List — Maison DEDA" },
      { name: "description", content: "Maison DEDA's SS27 collection is coming soon. Join the wait list to be the first to discover it." },
      { property: "og:title", content: "SS27 Wait List — Maison DEDA" },
      { property: "og:description", content: "Be the first to discover Maison DEDA's SS27 collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void sendToDeda(`Hello DEDA, please add me to the SS27 wait list.\nName: ${name}\nEmail: ${email}`, "Wait list request copied");
  };

  return (
    <>
      <PageIntro eyebrow="Coming soon" title="SS27 Collection">
        <p>Our new collection is being handmade in our Tunisian atelier. Join the wait list to be the first to discover it.</p>
      </PageIntro>
      <section className="mx-auto grid max-w-[1600px] items-center gap-16 px-5 md:grid-cols-2 md:px-10">
        <div className="img-zoom bg-secondary">
          <img src={img("home-editorial")} alt="Maison DEDA collection" className="aspect-[4/5] w-full object-cover" />
        </div>
        <form onSubmit={submit} className="flex flex-col gap-5">
          <p className="eyebrow text-muted-foreground">Subscribe to the wait list</p>
          <Input required placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} className="h-12 rounded-none" />
          <Input required type="email" placeholder="Your email" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 rounded-none" />
          <Button type="submit" variant="ink" size="xl">Join the SS27 wait list</Button>
        </form>
      </section>
    </>
  );
}
