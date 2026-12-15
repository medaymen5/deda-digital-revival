import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { JournalCard } from "@/components/site/JournalCard";
import { PageIntro } from "@/components/site/PageIntro";
import { articles } from "@/content/journal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal — Maison DEDA" },
      { name: "description", content: "Articles from Maison DEDA: artisan portraits, collaborations and the ethics behind every handmade piece." },
      { property: "og:title", content: "Journal — Maison DEDA" },
      { property: "og:description", content: "Artisan portraits, collaborations and ethics from DEDA's Tunisian atelier." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Journal,
});

const categories = Array.from(new Set(articles.map((p) => p.category)));
const FILTERS = ["All", ...categories] as const;

function Journal() {
  const [filter, setFilter] = useState<string>("All");
  const list = filter === "All" ? articles : articles.filter((p) => p.category === filter);
  const [featured, ...rest] = list;

  return (
    <>
      <PageIntro eyebrow="Articles" title="Journal">
        <p>Stories from the atelier: the artisans, collaborations and values behind Maison DEDA.</p>
      </PageIntro>
      <section className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex gap-8 border-y border-border py-5" role="group" aria-label="Filter articles">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn("eyebrow cursor-pointer transition-opacity", filter === f ? "opacity-100" : "opacity-45 hover:opacity-80")}
            >
              {f}
            </button>
          ))}
        </div>
        {featured && (
          <div className="mt-16">
            <JournalCard post={featured} />
          </div>
        )}
        {rest.length > 0 && (
          <div className="mt-24 grid gap-16 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
            {rest.map((post) => (
              <JournalCard key={post.slug} post={post} tall />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
