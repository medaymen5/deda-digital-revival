import { createFileRoute } from "@tanstack/react-router";

import { JournalCard } from "@/components/site/JournalCard";
import { PageIntro } from "@/components/site/PageIntro";
import { heritagePosts } from "@/content/journal";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/heritage")({
  head: () => ({
    meta: [
      { title: "Heritage — Book Review & Film — Maison DEDA" },
      { name: "description", content: "Tunisian heritage at Maison DEDA: our review of Les Costumes Traditionnels Féminins de Tunisie and the DEDA heritage film." },
      { property: "og:title", content: "Heritage — Maison DEDA" },
      { property: "og:description", content: "A book review and film celebrating Tunisian women's traditional dress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Heritage,
});

// Paste the film's YouTube embed URL here (e.g. https://www.youtube.com/embed/ID).
const VIDEO_URL = "";

function Heritage() {
  return (
    <>
      <PageIntro eyebrow="Book review & film" title="Heritage">
        <p>
          Our mission is to introduce the richness of Tunisian cultural heritage to the world, building bridges,
          initiating dialogue, and celebrating a culture whose depth and craftsmanship remain largely undiscovered.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-[1600px] px-5 md:px-10">
        <p className="eyebrow border-t border-border pt-6 text-muted-foreground">Book review</p>
        <div className="mt-10 space-y-16">
          {heritagePosts.map((post) => (
            <JournalCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 pt-28 md:px-10">
        <p className="eyebrow border-t border-border pt-6 text-muted-foreground">Film</p>
        <div className="mt-10 aspect-video w-full bg-ink text-paper">
          {VIDEO_URL ? (
            <iframe
              src={VIDEO_URL}
              title="Maison DEDA heritage film"
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <p className="display text-3xl md:text-5xl">The heritage film</p>
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="eyebrow link-underline text-paper/80">
                Watch on Instagram {SITE.instagramHandle}
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
