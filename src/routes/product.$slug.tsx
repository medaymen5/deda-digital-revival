import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import { DraftNote, PreviewBanner } from "@/components/site/DraftNote";
import { ProductCard } from "@/components/site/ProductCard";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getDetails, isTbc, PRICE_NOTE } from "@/content/catalogue";
import { isPolicyReady } from "@/content/policies";
import { getProduct, products } from "@/content/products";
import { SITE } from "@/content/site";
import { img } from "@/lib/images";
import { CATALOGUE_LIVE, isCatalogueVisible, noindexMeta, validatePreviewSearch, useCatalogue } from "@/lib/launch";
import { formatPrice, unitPrice } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  validateSearch: validatePreviewSearch,
  // Pre-launch: product pages stay hidden and redirect to Collections (brief, section 7).
  beforeLoad: ({ location }) => {
    if (!isCatalogueVisible(location.search)) throw redirect({ to: "/collections", statusCode: 302 });
  },
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Piece not found — Maison DEDA" }] };
    const d = getDetails(p.slug);
    const desc = `${p.name}, ${d.collection} by Maison DEDA. ${p.description[0] ?? ""}`.slice(0, 158);
    return {
      meta: [
        { title: `${p.name} — ${d.collection} — Maison DEDA` },
        { name: "description", content: desc },
        { property: "og:title", content: `${p.name} — Maison DEDA` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { property: "og:image", content: img(p.images[0]) },
        ...(d.purchase === "bag" ? [{ property: "product:price:amount", content: String(p.priceEUR) }, { property: "product:price:currency", content: "EUR" }] : []),
        ...(CATALOGUE_LIVE ? [] : [noindexMeta]),
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-5 pt-32 text-center">
      <h1 className="display text-5xl">This piece is no longer available</h1>
      <Button variant="line" size="lg" asChild>
        <Link to="/collections">Discover the collection</Link>
      </Button>
    </div>
  ),
});

/** A detail field: shows confirmed content, a draft marker in preview, or nothing after launch. */
function Field({ value, label }: { value: string; label: string }) {
  if (!isTbc(value)) return <p>{value}</p>;
  return CATALOGUE_LIVE ? null : <DraftNote>{label}</DraftNote>;
}

function Section({ value, title, children }: { value: string; title: string; children: ReactNode }) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="eyebrow hover:no-underline">{title}</AccordionTrigger>
      <AccordionContent className="space-y-3 font-serif text-base leading-relaxed text-muted-foreground">{children}</AccordionContent>
    </AccordionItem>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const d = getDetails(product.slug);
  const { currency, add } = useStore();
  const { search } = useCatalogue();
  const oneSize = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(oneSize ? (product.sizes[0] ?? null) : null);
  const [active, setActive] = useState(0);
  const [showSizeHint, setShowSizeHint] = useState(false);
  const related = products.filter((p) => p.slug !== product.slug && getDetails(p.slug).collection === d.collection).slice(0, 4);
  const ready = (slug: Parameters<typeof isPolicyReady>[0]) => !CATALOGUE_LIVE || isPolicyReady(slug);
  const enquirySubject = encodeURIComponent(`Enquiry — ${product.name}`);

  const onAdd = () => {
    if (!size) return setShowSizeHint(true);
    add({ slug: product.slug, size, qty: 1 });
  };

  return (
    <>
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 pt-28 md:grid-cols-12 md:px-10 md:pt-40">
        {/* Photographs: full view, back, details and close-ups (section 8) */}
        <div className="md:col-span-7">
          <div className="hidden grid-cols-2 gap-3 md:grid">
            {product.images.map((key, i) => (
              <img key={key} src={img(key)} alt={`${product.name} — view ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} className={cn("w-full bg-secondary object-cover", i === 0 ? "col-span-2 aspect-[4/5]" : "aspect-[3/4]")} />
            ))}
          </div>
          <div className="md:hidden">
            <img src={img(product.images[active])} alt={`${product.name} — view ${active + 1}`} className="aspect-[3/4] w-full bg-secondary object-cover" />
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {product.images.map((key, i) => (
                <button key={key} onClick={() => setActive(i)} aria-label={`Show view ${i + 1}`} className={cn("w-16 shrink-0 cursor-pointer border", i === active ? "border-ink" : "border-transparent")}>
                  <img src={img(key)} alt="" className="aspect-[3/4] w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <div className="md:sticky md:top-36">
            <nav className="eyebrow text-muted-foreground" aria-label="Breadcrumb">
              <Link to="/collections" search={search} className="link-underline">Collections</Link> / <span>{d.category}</span>
            </nav>
            {/* Product name and collection name */}
            <p className="eyebrow mt-8 text-muted-foreground">{d.collection}</p>
            <h1 className="display mt-4 text-5xl leading-[1.05] md:text-6xl">{product.name}</h1>

            {/* Price, currency and tax treatment */}
            {d.purchase === "bag" ? (
              <div className="mt-6">
                <p className="font-serif text-2xl">{formatPrice(unitPrice(product, currency), currency)}</p>
                <div className="mt-2 text-sm text-muted-foreground"><Field value={PRICE_NOTE} label="Tax treatment for each market" /></div>
              </div>
            ) : (
              <p className="eyebrow mt-6 text-muted-foreground">Price on enquiry</p>
            )}

            {/* Sizes and size guide */}
            {d.purchase === "bag" && (
              <div className="mt-10">
                <div className="flex items-baseline justify-between">
                  <p className="eyebrow">Size</p>
                  {ready("size-guide") && <Link to="/policies/$policy" params={{ policy: "size-guide" }} search={search} className="eyebrow link-underline text-muted-foreground">Size guide</Link>}
                </div>
                <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
                  {product.sizes.map((s) => (
                    <button key={s} role="radio" aria-checked={size === s} onClick={() => { setSize(s); setShowSizeHint(false); }} className={cn("eyebrow h-11 min-w-14 cursor-pointer border px-4 transition-colors", size === s ? "border-ink bg-ink text-paper" : "border-border hover:border-ink")}>
                      {s}
                    </button>
                  ))}
                </div>
                {showSizeHint && !size && <p role="alert" className="eyebrow mt-3 text-destructive">Please choose a size</p>}
              </div>
            )}

            {/* Add to Bag or private enquiry route */}
            {d.purchase === "bag" ? (
              <Button variant="ink" size="xl" className="mt-8 w-full" onClick={onAdd}>Add to bag</Button>
            ) : (
              <Button variant="ink" size="xl" className="mt-8 w-full" asChild>
                <a href={`mailto:${SITE.email}?subject=${enquirySubject}`}>Enquire about this piece</a>
              </Button>
            )}

            {/* Production or dispatch timeframe */}
            <div className="mt-4 text-sm text-muted-foreground"><Field value={d.dispatch} label="Production / dispatch timeframe" /></div>

            {/* Design description and inspiration */}
            <div className="prose-deda mt-12">
              {product.description.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
              <Field value={d.inspiration} label="Design inspiration" />
            </div>

            <Accordion type="multiple" className="mt-10 border-t border-border">
              <Section value="composition" title="Composition & care">
                <Field value={d.composition} label="Fabric composition" />
                <Field value={d.care} label="Care instructions" />
              </Section>
              <Section value="craft" title="Craftsmanship">
                <p>Handmade in our Tunisian atelier by our artisans.</p>
                <Field value={d.craftsmanship} label="Technique and craftsmanship details" />
              </Section>
              {d.purchase === "bag" && (
                <Section value="fit" title="Size & fit">
                  <p>Available sizes: {product.sizes.join(", ")}.</p>
                  <Field value={d.fit} label="Fit notes" />
                  {ready("size-guide") && <Link to="/policies/$policy" params={{ policy: "size-guide" }} search={search} className="underline underline-offset-4">View the size guide</Link>}
                </Section>
              )}
              <Section value="shipping" title="Shipping, duties & returns">
                <p>Ships from {SITE.shipsFrom}.</p>
                {ready("shipping") && <p><Link to="/policies/$policy" params={{ policy: "shipping" }} search={search} className="underline underline-offset-4">Shipping & Delivery</Link></p>}
                {ready("returns") && <p><Link to="/policies/$policy" params={{ policy: "returns" }} search={search} className="underline underline-offset-4">Returns</Link></p>}
                <p>For delivery to your country, duties and returns, please <a href={`mailto:${SITE.email}?subject=${enquirySubject}`} className="underline underline-offset-4">contact the Maison</a>.</p>
              </Section>
            </Accordion>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto mt-32 max-w-[1600px] px-5 md:px-10">
          <div className="border-t border-border pt-10"><h2 className="display text-4xl md:text-5xl">From the same collection</h2></div>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-4 md:gap-x-6">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
      {!CATALOGUE_LIVE && <PreviewBanner />}
    </>
  );
}
