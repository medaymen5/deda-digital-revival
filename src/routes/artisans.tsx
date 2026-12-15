import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { VideoEmbed } from "@/components/site/VideoEmbed";
import { getPost } from "@/content/journal";
import { PROCESS_INTRO, PROCESS_STEPS } from "@/content/process";
import { SITE } from "@/content/site";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/artisans")({
  head: () =>
    pageHead(
      "Artisans & Savoir-faire",
      "Meet the Tunisian artisans behind Maison DEDA, embroiderer Fatma Hergli and couturière Nabila Hamhoum, and discover how every DEDA piece is made by hand.",
      "journal-nabila-hamhoum-cover",
    ),
  component: Artisans,
});

const PORTRAITS = [
  {
    slug: "fatma-hergli",
    name: "Fatma Hergli",
    role: "Embroidery Artisan",
    quote: "With time, my hands learned to be patient and precise.",
  },
  {
    slug: "nabila-hamhoum",
    name: "Nabila Hamhoum",
    role: "Sewing and Couture Artisan",
    quote: "Sewing is more than a job, it is something that gives dignity, confidence, and independence.",
  },
];

function Artisans() {
  const ecole = getPost("reclaiming-craft-ecole-elegance");

  return (
    <>
      <PageIntro eyebrow="The Maison · The hands behind DEDA" title="Artisans & Savoir-faire">
        <p>
          Our artisans are the heart of every creation. Their decades of expertise and devotion shape the Maison's
          identity.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-[1600px] space-y-28 px-5 md:space-y-40 md:px-10">
        {PORTRAITS.map((a, i) => {
          const post = getPost(a.slug);
          if (!post) return null;
          return (
            <div key={a.slug} className="grid items-center gap-10 md:grid-cols-12">
              <div className={`md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
                <div className="img-zoom bg-secondary">
                  <img src={img(post.cover)} alt={`${a.name}, ${a.role}`} loading="lazy" className="aspect-square w-full object-cover" />
                </div>
              </div>
              <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : "md:col-start-8"}`}>
                <p className="eyebrow text-muted-foreground">{a.role}</p>
                <h2 className="display mt-4 text-5xl md:text-6xl">{a.name}</h2>
                <p className="display mt-10 text-2xl italic leading-snug md:text-3xl">“{a.quote}”</p>
                <div className="prose-deda mt-8">
                  {post.blocks
                    .filter((b) => b.type === "paragraph")
                    .slice(0, 2)
                    .map((b, k) => (
                      <p key={k}>{"text" in b ? b.text : ""}</p>
                    ))}
                </div>
                <Link to="/journal/$slug" params={{ slug: a.slug }} className="eyebrow link-underline mt-8 inline-block">
                  Read her story
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      {ecole && (
        <section className="mt-32 bg-ink text-paper md:mt-44">
          <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
            <div className="md:col-span-5">
              <p className="eyebrow text-paper/60">Partnership · Kélibia</p>
              <h2 className="display mt-6 text-4xl leading-tight md:text-6xl">École Élégance</h2>
              <p className="mt-8 font-serif text-lg leading-relaxed text-paper/75">
                A shared mission to revive the artisan spirit. DEDA is sponsoring the training of a young woman at
                École Élégance to specialize in embroidery, completing her apprenticeship within DEDA.
              </p>
              <p className="display mt-10 text-2xl italic text-paper/90">
                “We share one common concern: the withdrawal of artisanship in the face of industrialization.”
              </p>
              <p className="eyebrow mt-4 text-paper/60">Madame Afifa Bouafif, founder</p>
              <Button variant="veil-outline" size="lg" className="mt-10" asChild>
                <Link to="/journal/$slug" params={{ slug: ecole.slug }}>
                  Read the article
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 md:col-span-6 md:col-start-7">
              <img src={img("journal-ecole-elegance-3")} alt="Fitting on a dress form at École Élégance" loading="lazy" className="aspect-[2/3] w-full object-cover" />
              <img src={img("journal-ecole-elegance-4")} alt="A student at work in the École Élégance atelier" loading="lazy" className="mt-16 aspect-[2/3] w-full object-cover" />
            </div>
          </div>
        </section>
      )}

      <section id="savoir-faire" aria-label="Savoir-faire" className="mx-auto max-w-[1600px] scroll-mt-36 px-5 pt-28 md:px-10 md:pt-40">
        <div className="max-w-3xl">
          <p className="eyebrow text-muted-foreground">Savoir-faire</p>
          <h2 className="display mt-6 text-5xl md:text-7xl">The making of a DEDA piece</h2>
          <p className="prose-deda mt-8 text-lg">{PROCESS_INTRO}</p>
        </div>
        <ol className="mt-16">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title} className="grid gap-8 border-t border-border py-16 md:grid-cols-12 md:py-24">
              <div className="md:col-span-1">
                <span className="display text-5xl text-muted-foreground">0{i + 1}</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="display text-4xl leading-tight md:text-5xl">{step.title}</h3>
                <p className="prose-deda mt-6">{step.text}</p>
              </div>
              {step.image ? (
                <div className="img-zoom bg-secondary md:col-span-6 md:col-start-7">
                  <img src={img(step.image)} alt={step.title} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                </div>
              ) : (
                <div className="flex items-center md:col-span-6 md:col-start-7">
                  <p className="display text-3xl italic leading-snug text-muted-foreground md:text-4xl">
                    The harmony between modernity and tradition.
                  </p>
                </div>
              )}
            </li>
          ))}
        </ol>
        {SITE.savoirFaireVideoUrl && (
          <div className="border-t border-border pt-16">
            <p className="eyebrow text-muted-foreground">Film</p>
            <h3 className="display mt-6 mb-10 text-4xl md:text-5xl">Savoir-faire, in motion</h3>
            <VideoEmbed url={SITE.savoirFaireVideoUrl} title="Maison DEDA savoir-faire film" />
          </div>
        )}
        <div className="flex justify-center pt-10">
          <Button variant="ink" size="lg" asChild>
            <Link to="/collections">Discover the First Collection</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
