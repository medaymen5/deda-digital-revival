import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { MAISON_NAV } from "@/content/site";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/maison")({ head: () => pageHead("The Maison", "Discover Maison DEDA: our story, Tunisian heritage, artisans and savoir-faire, and commitments to thoughtful couture.", "home-deda-silhouette"), component: Maison });
function Maison() { return <><PageIntro eyebrow="Couture · Tunisia" title="The Maison"><p>Maison DEDA brings together the richness of Tunisian cultural heritage, traditional craftsmanship and a contemporary vision of couture.</p></PageIntro><section className="mx-auto grid max-w-[1600px] gap-x-10 gap-y-20 px-5 md:grid-cols-2 md:px-10">{MAISON_NAV.map((item) => <Link key={item.to} to={item.to} className="group"><div className="img-zoom aspect-[4/3] bg-secondary"><img src={img(item.image)} alt={item.label} loading="lazy" className="h-full w-full object-cover" /></div><h2 className="display mt-6 text-4xl">{item.label}</h2><p className="mt-4 text-muted-foreground">{item.text}</p><span className="eyebrow link-underline mt-6 inline-block">Discover</span></Link>)}</section></>; }
