import { createFileRoute, Link } from "@tanstack/react-router";
import { BridalEnquiryForm } from "@/components/site/BridalEnquiryForm";
import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/bridal")({ head: () => pageHead("Bridal Couture", "Begin your bridal enquiry with Maison DEDA. A one-of-a-kind creation, imagined with you and handmade by our artisans in Tunisia.", "hero-3"), component: Bridal });
function Bridal() {
  const formUrl: string = SITE.bridalFormUrl;
  return <><PageIntro eyebrow="Bespoke creations" title="Bridal Couture"><p>A one-of-a-kind piece for your most meaningful day, imagined with you and handmade by our artisans.</p></PageIntro>
    <section className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 md:grid-cols-2 md:gap-20 md:px-10"><img src={img("hero-3")} alt="A Maison DEDA couture creation" width={900} height={1125} fetchPriority="high" className="aspect-[4/5] w-full object-cover" /><div><p className="eyebrow text-muted-foreground">Imagined with you</p><h2 className="display mt-6 text-4xl leading-tight md:text-5xl">A creation for your most meaningful day.</h2><p className="prose-deda mt-8">Begin by telling the Maison about your plans and the creation you have in mind. You do not need to have every detail decided yet.</p><Button variant="ink" size="lg" className="mt-10" asChild><a href="#enquiry">Start your bridal enquiry</a></Button></div></section>
    <section className="mx-auto max-w-[1600px] px-5 pt-28 md:px-10 md:pt-36"><p className="eyebrow text-muted-foreground">The bespoke process</p><h2 className="display mt-6 text-4xl md:text-5xl">Every creation begins with a conversation.</h2><div className="mt-12 grid gap-10 md:grid-cols-3">{[
      ["01", "Initial enquiry", "Share your wedding date or approximate period, location, and the kind of bridal creation you are considering."],
      ["02", "Consultation", "A first conversation with the Maison about your ideas, your celebration and what you would like DEDA to create."],
      ["03", "Design direction", "Your creation takes shape, guided by your story and the Maison's design language."],
      ["04", "Materials & embroidery", "Fabrics, embroidery and handwork are chosen together and entrusted to our artisans."],
      ["05", "Fittings", "Your piece is fitted and adjusted by hand to achieve the right proportion, comfort and movement."],
      ["06", "Completion & delivery", "The finished creation is completed in our Tunisian atelier and prepared for your day."],
    ].map(([number, title, text]) => <div key={number} className="border-t border-border pt-6"><p className="eyebrow text-muted-foreground">{number}</p><h3 className="display mt-5 text-3xl">{title}</h3><p className="prose-deda mt-5">{text}</p></div>)}</div><p className="mt-10 max-w-2xl text-sm text-muted-foreground">Availability, appointments and timings are confirmed individually by the Maison. Sending an enquiry does not confirm a reservation.</p></section>
    <section id="enquiry" className="mx-auto max-w-4xl scroll-mt-36 px-5 pt-28 md:pt-36"><p className="eyebrow text-muted-foreground">Begin your bridal enquiry</p><h2 className="display mt-6 text-4xl md:text-5xl">Tell us about your plans.</h2><div className="prose-deda mt-8"><p>Every bridal creation begins with a conversation. Tell us a little about your plans, your ideas and what you have in mind. This first message will help us understand your needs before we get in touch to discuss the next steps.</p><p>Please share as much as you feel comfortable with. You do not need to have every detail decided yet.</p></div>
      {formUrl ? <div className="mt-10"><iframe src={formUrl} title="DEDA Bridal Enquiry" loading="lazy" className="min-h-[900px] w-full border-0" /><a href={formUrl} target="_blank" rel="noreferrer" className="eyebrow underline">Open the bridal enquiry form in a new tab</a></div> : <div className="mt-12"><BridalEnquiryForm /></div>}
      {formUrl && <p className="mt-6 text-sm text-muted-foreground">Your enquiry is used to understand your request and contact you. Please read our <Link to="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.</p>}<div className="mt-12 border-t border-border pt-8"><p className="eyebrow text-muted-foreground">Prefer a direct conversation?</p><a href={`mailto:${SITE.email}`} className="mt-5 block break-all font-serif text-xl">{SITE.email}</a><a href={SITE.instagram} target="_blank" rel="noreferrer" className="eyebrow link-underline mt-5 inline-block">Instagram {SITE.instagramHandle}</a></div>
    </section></>;
}
