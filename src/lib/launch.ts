import { useRouterState } from "@tanstack/react-router";

/**
 * LAUNCH SWITCH (brief, section 7).
 * false = pre-launch: Collections shows the First Collection introduction, product and policy pages are hidden.
 * true  = May 2027 launch: the catalogue, product pages, bag and policy pages go live for everyone.
 */
export const CATALOGUE_LIVE = true; // switched on 15 Dec 2026 at the client's request

/**
 * Private draft preview while CATALOGUE_LIVE is false: add ?preview=sefsari to /collections,
 * e.g. https://deda-digital-revival.lovable.app/collections?preview=sefsari
 * Preview pages are marked noindex. Change this word if the link is shared too widely.
 */
export const PREVIEW_KEY = "sefsari";

export function isCatalogueVisible(search: unknown): boolean {
  if (CATALOGUE_LIVE) return true;
  return typeof search === "object" && search !== null && (search as Record<string, unknown>)["preview"] === PREVIEW_KEY;
}

export type PreviewSearch = { preview?: string; category?: string };

/** validateSearch for routes reachable from the draft preview. */
export function validatePreviewSearch(s: Record<string, unknown>): PreviewSearch {
  const out: PreviewSearch = {};
  if (typeof s["preview"] === "string") out.preview = s["preview"];
  if (typeof s["category"] === "string") out.category = s["category"];
  return out;
}

/** Search params to carry on internal links so a reviewer stays inside the draft preview. */
export function previewSearch(visible: boolean): PreviewSearch {
  return !CATALOGUE_LIVE && visible ? { preview: PREVIEW_KEY } : {};
}

export function useCatalogue() {
  const search = useRouterState({ select: (s) => s.location.search });
  const visible = isCatalogueVisible(search);
  return { visible, isPreview: visible && !CATALOGUE_LIVE, search: previewSearch(visible) };
}

/** Meta tag that keeps draft preview pages out of search engines. */
export const noindexMeta = { name: "robots", content: "noindex, nofollow" };
