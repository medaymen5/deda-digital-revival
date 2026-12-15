import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ContactForm } from "@/components/site/ContactForm";
import { PageIntro } from "@/components/site/PageIntro";
import { SITE } from "@/content/site";
import type { EnquiryType } from "@/lib/contact";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Contact Maison DEDA for general enquiries, bridal and bespoke creations, press and collaborations, wholesale and stockists.",
    ),
  component: Contact,
});

// The four enquiry routes from the final brief (section 3.5).
const ROUTES: { title: string; text: string; type: EnquiryType | "bridal" }[] = [
  {
    title: "General enquiries",
    text: "Questions about the Maison and the first collection.",
    type: "general",
  },
  {
    title: "Bridal and bespoke enquiries",
    text: "Begin a conversation about a one-of-a-kind creation.",
    type: "bridal",
  },
  {
    title: "Press and collaborations",
    text: "Editorial enquiries, interviews and creative collaborations.",
    type: "press",
  },
  {
    title: "Wholesale and stockists",
    text: "Enquiries from boutiques and prospective retail partners.",
    type: "wholesale",
  },
];

function Contact() {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("general");

  function choose(type: EnquiryType) {
    setEnquiryType(type);
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <PageIntro eyebrow="A conversation with the Maison" title="Contact">
        <p>
          For enquiries, collaborations and conversations about our creations, contact Maison DEDA.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {ROUTES.map((r) => (
            <div key={r.title} className="border-t border-border pt-8">
              <h2 className="display text-3xl">{r.title}</h2>
              <p className="mt-5 text-muted-foreground">{r.text}</p>
              {r.type === "bridal" ? (
                <Link
                  to="/bridal"
                  hash="enquiry"
                  className="eyebrow link-underline mt-8 inline-block"
                >
                  Start your bridal enquiry
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => choose(r.type as EnquiryType)}
                  className="eyebrow link-underline mt-8 inline-block cursor-pointer"
                >
                  Write to the Maison
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-16 px-5 pt-28 md:grid-cols-12 md:px-10 md:pt-36">
        <div className="md:col-span-4">
          <p className="eyebrow text-muted-foreground">Write to us</p>
          <h2 className="display mt-6 text-4xl md:text-5xl">Send a message to the Maison.</h2>
          <p className="prose-deda mt-6">
            Tell us a little about your enquiry and we will get back to you.
          </p>
          <div className="mt-12 border-t border-border pt-8">
            <p className="eyebrow text-muted-foreground">Or contact us directly</p>
            <a href={`mailto:${SITE.email}`} className="mt-5 block break-all font-serif text-xl">
              {SITE.email}
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="eyebrow link-underline mt-5 inline-block"
            >
              Instagram {SITE.instagramHandle}
            </a>
          </div>
        </div>
        <div id="contact-form" className="scroll-mt-36 md:col-span-7 md:col-start-6">
          <ContactForm enquiryType={enquiryType} onEnquiryTypeChange={setEnquiryType} />
        </div>
      </section>
    </>
  );
}
