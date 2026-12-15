import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { SITE } from "@/content/site";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/contact")({ head: () => pageHead("Contact", "Contact Maison DEDA for general enquiries, bridal and bespoke creations, press and collaborations, wholesale and stockists."), component: Contact });
function Contact() {
  return <><PageIntro eyebrow="A conversation with the Maison" title="Contact"><p>For enquiries, collaborations and conversations about our creations, contact Maison DEDA.</p></PageIntro><section className="mx-auto max-w-[1600px] px-5 md:px-10"><div className="mb-16 flex flex-col gap-5"><a href={`mailto:${SITE.email}`} className="display break-all text-2xl underline decoration-border underline-offset-8 md:text-4xl">{SITE.email}</a><a href={SITE.instagram} target="_blank" rel="noreferrer" className="eyebrow link-underline w-fit">Instagram {SITE.instagramHandle}</a></div><div className="grid gap-10 md:grid-cols-2">{[
    ["General enquiries", "Questions about the Maison and the first collection.", "General enquiry"],
    ["Bridal and bespoke enquiries", "Begin a conversation about a one-of-a-kind creation.", "Bridal enquiry"],
    ["Press and collaborations", "Editorial enquiries, interviews and creative collaborations.", "Press and collaborations"],
    ["Wholesale and stockists", "Enquiries from boutiques and prospective retail partners.", "Wholesale and stockists"],
  ].map(([title, text, subject]) => <div key={title} className="border-t border-border pt-8"><h2 className="display text-3xl">{title}</h2><p className="mt-5 text-muted-foreground">{text}</p>{subject === "Bridal enquiry" ? <Link to="/bridal" hash="enquiry" className="eyebrow link-underline mt-8 inline-block">Start your bridal enquiry</Link> : <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(subject ?? "Enquiry")}`} className="eyebrow link-underline mt-8 inline-block">Email the Maison</a>}</div>)}</div></section></>;
}
