import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { SITE } from "@/content/site";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/collections")({
  head: () => pageHead("Collections — The Sefsari Collection", "Discover The Sefsari Collection, Maison DEDA’s first collection, planned for May 2027. Join the list for the first announcement.", "home-editorial"),
  component: Collections,
});
function Collections() {
  return <><PageIntro eyebrow={`First collection · ${SITE.launch}`} title={SITE.collection}><p>Our new collection is being handmade in our Tunisian atelier. Join the wait list to be the first to discover it.</p></PageIntro>
    <section className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 md:grid-cols-2 md:gap-20 md:px-10">
      <img src={img("home-editorial")} alt="Maison DEDA couture, photographed in Tunisia" width={900} height={1125} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
      <div><p className="eyebrow text-muted-foreground">The Sefsari Collection | May 2027</p><h2 className="display mt-6 text-4xl md:text-5xl">Be the first to know.</h2><p className="prose-deda mt-6 mb-10">Our first collection will be unveiled in May 2027. Subscribe to receive the first announcement and exclusive access to its release.</p><NewsletterForm /></div>
    </section></>;
}
