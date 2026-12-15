import { Link } from "@tanstack/react-router";
import { filterCategories, getDetails } from "@/content/catalogue";
import { isPolicyReady, POLICIES } from "@/content/policies";
import { products } from "@/content/products";
import { SITE } from "@/content/site";
import { CATALOGUE_LIVE, useCatalogue } from "@/lib/launch";

/**
 * COLLECTIONS dropdown (brief, section 2: dropdowns for subcategories, never extra top-level items).
 * Returns null while the catalogue is hidden: shown in the draft preview now, for everyone at launch.
 * Entries: the current collection, its category filters, then Size Guide, Shipping & Delivery, Returns.
 */
export function useCollectionsMenu(onNavigate?: () => void) {
  const { visible, search } = useCatalogue();
  if (!visible) return null;
  const current = products.filter((p) => getDetails(p.slug).collection === SITE.collection).map((p) => p.slug);

  const shop = [
    { key: "all", node: (cls: string) => <Link to="/collections" search={search} onClick={onNavigate} className={cls}>{SITE.collection}</Link> },
    ...filterCategories(current).map((c) => ({
      key: c,
      node: (cls: string) => <Link to="/collections" search={{ ...search, category: c }} onClick={onNavigate} className={cls}>{c}</Link>,
    })),
  ];
  const services = POLICIES.filter((p) => p.slug !== "terms" && (!CATALOGUE_LIVE || isPolicyReady(p.slug))).map((p) => ({
    key: p.slug,
    node: (cls: string) => <Link to="/policies/$policy" params={{ policy: p.slug }} search={search} onClick={onNavigate} className={cls}>{p.title}</Link>,
  }));
  return { shop, services: services };
}
