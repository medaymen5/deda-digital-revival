import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { DraftNote, PreviewBanner } from "@/components/site/DraftNote";
import { PageIntro } from "@/components/site/PageIntro";
import { isTbc } from "@/content/catalogue";
import { getPolicy, isPolicyReady, SIZE_CHART } from "@/content/policies";
import { SITE } from "@/content/site";
import { CATALOGUE_LIVE, isCatalogueVisible, noindexMeta, validatePreviewSearch } from "@/lib/launch";
import { pageHead } from "@/lib/seo";

// Shipping & Delivery, Returns, Size Guide, Terms & Conditions — activated with the catalogue (brief, section 6).
export const Route = createFileRoute("/policies/$policy")({
  validateSearch: validatePreviewSearch,
  beforeLoad: ({ location }) => {
    if (!isCatalogueVisible(location.search)) throw redirect({ to: "/collections", statusCode: 302 });
  },
  loader: ({ params }) => {
    const policy = getPolicy(params.policy);
    if (!policy) throw notFound();
    if (CATALOGUE_LIVE && !isPolicyReady(policy.slug)) throw redirect({ to: "/collections" });
    return { policy };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const base = pageHead(loaderData.policy.title, loaderData.policy.description);
    return CATALOGUE_LIVE ? base : { meta: [...base.meta, noindexMeta] };
  },
  component: PolicyPage,
});

function Body({ text, label }: { text: string; label: string }) {
  if (!isTbc(text)) return <>{text.split("\n\n").map((p) => <p key={p.slice(0, 30)}>{p}</p>)}</>;
  return <p><DraftNote>{label}</DraftNote></p>;
}

function PolicyPage() {
  const { policy } = Route.useLoaderData();
  const sections = CATALOGUE_LIVE ? policy.sections.filter((s: { heading: string; body: string }) => !isTbc(s.body)) : policy.sections;
  const showChart = policy.slug === "size-guide";
  const chart = CATALOGUE_LIVE ? SIZE_CHART.filter((r) => ![r.bust, r.waist, r.hips].some(isTbc)) : SIZE_CHART;

  return (
    <>
      <PageIntro eyebrow="Client services" title={policy.title}>
        <p>{policy.intro}</p>
      </PageIntro>
      <section className="prose-deda mx-auto max-w-3xl px-5">
        {showChart && chart.length > 0 && (
          <div className="not-prose mb-16 overflow-x-auto">
            <table className="w-full border-collapse text-left font-serif">
              <caption className="eyebrow mb-4 text-left text-muted-foreground">Body measurements (cm)</caption>
              <thead>
                <tr className="border-b border-ink">
                  {["Size", "Bust", "Waist", "Hips"].map((h) => <th key={h} scope="col" className="eyebrow py-3 pr-4 font-normal">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {chart.map((r) => (
                  <tr key={r.size} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-normal">{r.size}</th>
                    {[r.bust, r.waist, r.hips].map((v, i) => <td key={i} className="py-3 pr-4">{isTbc(v) ? <DraftNote>cm</DraftNote> : v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {sections.map((s: { heading: string; body: string }) => (
          <div key={s.heading}>
            <h2 className="display mt-12 text-3xl">{s.heading}</h2>
            <Body text={s.body} label={`${policy.title}: ${s.heading}`} />
          </div>
        ))}
        <p className="mt-16 text-sm text-muted-foreground">
          Questions? Contact the Maison at <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a>.
        </p>
      </section>
      {!CATALOGUE_LIVE && <PreviewBanner />}
    </>
  );
}
