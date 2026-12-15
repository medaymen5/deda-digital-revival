import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { JournalCard } from "@/components/site/JournalCard";
import { PageIntro } from "@/components/site/PageIntro";
import { articles, JOURNAL_CATEGORIES } from "@/content/journal";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/journal/")({
  head: () =>
    pageHead(
      "Journal",
      "Stories from Maison DEDA: people and artisans, Tunisian heritage and culture, and life behind the Maison.",
      "journal-ecole-elegance-1",
    ),
  component: Journal,
});

// Brief order; a category appears only once it has at least one article.
const categories = JOURNAL_CATEGORIES.filter((c) => articles.some((p) => p.category === c));
const FILTERS = ["All", ...categories] as const;

function Journal() {
  const [filter, setFilter] = useState<string>("All");
  const list = filter === "All" ? articles : articles.filter((p) => p.category === filter);
  const [featured, ...rest] = list;

  return (
    <>
      <PageIntro eyebrow="Articles" title="Journal">
        <p>People and artisans, heritage and culture, and stories from behind the Maison.</p>
      </PageIntro>
      <section className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-wrap gap-x-8 gap-y-3 border-y border-border py-5" role="group" aria-label="Filter articles">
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
