import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { DraftNote, PreviewBanner } from "@/components/site/DraftNote";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { PageIntro } from "@/components/site/PageIntro";
import { ProductCard } from "@/components/site/ProductCard";
import { COLLECTION_INFO, filterCategories, getDetails, isTbc } from "@/content/catalogue";
import { products } from "@/content/products";
import { SITE } from "@/content/site";
import { img } from "@/lib/images";
import { CATALOGUE_LIVE, isCatalogueVisible, noindexMeta, validatePreviewSearch } from "@/lib/launch";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/collections")({
  validateSearch: validatePreviewSearch,
  head: ({ match }) => {
    const base = pageHead(
      "Collections — The Sefsari Collection",
      CATALOGUE_LIVE
        ? "Discover The Sefsari Collection by Maison DEDA: couture pieces handmade in our Tunisian atelier."
        : "Discover The Sefsari Collection, Maison DEDA’s first collection, planned for May 2027. Join the list for the first announcement.",
      "home-editorial",
    );
    const preview = !CATALOGUE_LIVE && isCatalogueVisible(match.search);
    return preview ? { meta: [...base.meta, noindexMeta] } : base;
  },
  component: Collections,
});

function Collections() {
  const search = Route.useSearch();
  return isCatalogueVisible(search) ? <Catalogue category={search.category} /> : <PreLaunch />;
}

/** Pre-launch (now to April 2027): First Collection introduction, no products (section 3.1). */
function PreLaunch() {
  return (
    <>
      <PageIntro eyebrow={`First collection · ${SITE.launch}`} title={SITE.collection}>
        <p>Our new collection is being handmade in our Tunisian atelier. Join the wait list to be the first to discover it.</p>
      </PageIntro>
      <section className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 md:grid-cols-2 md:gap-20 md:px-10">
        <img src={img("home-editorial")} alt="Maison DEDA couture, photographed in Tunisia" width={900} height={1125} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
        <div>
          <p className="eyebrow text-muted-foreground">The Sefsari Collection | May 2027</p>
          <h2 className="display mt-6 text-4xl md:text-5xl">Be the first to know.</h2>
          <p className="prose-deda mt-6 mb-10">Our first collection will be unveiled in May 2027. Subscribe to receive the first announcement and exclusive access to its release.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}

/** Launch (May 2027): collection catalogue with category filters (sections 3.1 and 7). */
function Catalogue({ category: fromMenu }: { category?: string | undefined }) {
  const collections = Array.from(new Set(products.map((p) => getDetails(p.slug).collection)));
  const [collection, setCollection] = useState(collections[0] ?? SITE.collection);
  const [category, setCategory] = useState<string>(fromMenu ?? "All");
  // Follow the menu's category links (Collections dropdown).
  useEffect(() => setCategory(fromMenu ?? "All"), [fromMenu]);

  const inCollection = products.filter((p) => getDetails(p.slug).collection === collection);
  // Only categories represented by actual products; no filters at all for a small collection.
  const categories = filterCategories(inCollection.map((p) => p.slug));
  const showFilters = categories.length > 0;
  const list = category === "All" ? inCollection : inCollection.filter((p) => getDetails(p.slug).category === category);
  const info = COLLECTION_INFO[collection];

  return (
    <>
      <PageIntro eyebrow={`Collections · ${info?.season ?? ""}`} title={collection}>
        {info && !isTbc(info.concept) ? <p>{info.concept}</p> : <DraftNote>Collection concept statement</DraftNote>}
      </PageIntro>

      <section className="mx-auto max-w-[1600px] px-5 md:px-10">
        {collections.length > 1 && (
          // Previous Collections: only once there is more than one collection to archive (section 3.1).
          <div className="mb-6 flex flex-wrap gap-x-8 gap-y-3" role="group" aria-label="Collections">
            {collections.map((c, i) => (
              <button key={c} onClick={() => { setCollection(c); setCategory("All"); }} aria-pressed={collection === c} className={cn("eyebrow cursor-pointer", collection === c ? "opacity-100" : "opacity-45 hover:opacity-80")}>
                {i === 0 ? c : `Previous · ${c}`}
              </button>
            ))}
          </div>
        )}
        {showFilters && (
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-y border-border py-5" role="group" aria-label="Filter by category">
            {["All", ...categories].map((c) => (
              <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={cn("eyebrow cursor-pointer transition-opacity", category === c ? "opacity-100" : "opacity-45 hover:opacity-80")}>
                {c}
              </button>
            ))}
          </div>
        )}
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      </section>
      <PreviewBanner />
    </>
  );
}
