import { Link } from "@tanstack/react-router";
import { isPolicyReady, POLICIES } from "@/content/policies";
import { NAV, SITE } from "@/content/site";
import { CATALOGUE_LIVE, useCatalogue } from "@/lib/launch";
export function SiteFooter() {
  const { visible: shopOpen, search } = useCatalogue();
  return <footer className="mt-32 bg-ink text-paper">
    <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 md:grid-cols-12 md:px-10">
      <div className="md:col-span-5"><Link to="/" aria-label="DEDA — home" className="logo-mark text-5xl md:text-7xl">DEDA</Link><p className="mt-8 max-w-sm font-serif leading-relaxed text-paper/70">A living archive of emotions, heritage, and rebirth — handmade in our Tunisian atelier.</p></div>
      <div className="md:col-span-4"><p className="eyebrow text-paper/50">Contact the Maison</p><a href={`mailto:${SITE.email}`} className="mt-5 block break-all font-serif text-lg">{SITE.email}</a><a href={SITE.instagram} target="_blank" rel="noreferrer" className="eyebrow link-underline mt-5 inline-block">Instagram {SITE.instagramHandle}</a><p className="eyebrow mt-8 text-paper/50">Tunisia · First collection May 2027</p></div>
      <nav className="md:col-span-3" aria-label="Footer"><p className="eyebrow text-paper/50">Explore</p><ul className="mt-5 space-y-3">{NAV.map((item) => <li key={item.to}><Link to={item.to} className="link-underline font-serif text-paper/85">{item.label}</Link></li>)}{/* Commercial policies appear with the catalogue at launch (brief, section 6) */}{shopOpen && POLICIES.filter((p) => !CATALOGUE_LIVE || isPolicyReady(p.slug)).map((p) => <li key={p.slug}><Link to="/policies/$policy" params={{ policy: p.slug }} search={search} className="link-underline font-serif text-paper/85">{p.title}</Link></li>)}<li><Link to="/privacy" className="link-underline font-serif text-paper/85">Privacy Policy</Link></li></ul></nav>
    </div>
    <div className="border-t border-paper/15"><div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-3 px-5 py-6 text-paper/50 md:flex-row md:px-10"><p className="eyebrow">© {new Date().getFullYear()} Maison DEDA</p><p className="eyebrow">Handmade in Tunisia</p></div></div>
  </footer>;
}
