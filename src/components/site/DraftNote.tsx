import { CATALOGUE_LIVE } from "@/lib/launch";

/** Marks content DEDA still has to write. Visible only in the draft preview; never rendered after launch. */
export function DraftNote({ children = "To be confirmed by DEDA" }: { children?: React.ReactNode }) {
  if (CATALOGUE_LIVE) return null;
  return (
    <span className="inline-block border border-dashed border-amber-600/70 bg-amber-50 px-2 py-1 font-sans text-xs tracking-wide text-amber-900">
      Draft · {children}
    </span>
  );
}

/** Banner at the top of draft preview pages. */
export function PreviewBanner() {
  if (CATALOGUE_LIVE) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-amber-100 px-5 py-3 text-center font-sans text-xs tracking-wide text-amber-950 shadow">
      Draft preview of the May 2027 catalogue — not visible to the public. Items marked “Draft” still need DEDA’s content.
    </div>
  );
}
