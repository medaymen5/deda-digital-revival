import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useCollectionsMenu } from "@/components/site/CollectionsMenu";
import { NAV, MAISON_NAV, SITE } from "@/content/site";
import { useCatalogue } from "@/lib/launch";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); const onScroll = () => setScrolled(window.scrollY > 40); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  useEffect(() => setMenuOpen(false), [pathname]);
  const transparent = pathname === "/" && !scrolled;
  const { visible: shopOpen, search } = useCatalogue();
  const { count, setBagOpen } = useStore();
  const collectionsMenu = useCollectionsMenu(() => setMenuOpen(false));
  return <header className={cn("fixed inset-x-0 top-0 z-40 transition-colors duration-500", transparent ? "bg-transparent text-paper" : "border-b border-border bg-background/95 text-foreground backdrop-blur-md")}>
    <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 py-5 md:px-10">
      <div><Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger className="-ml-2 p-2 lg:hidden" aria-label="Open menu" disabled={!hydrated}><Menu className="h-5 w-5" strokeWidth={1.25} /></SheetTrigger>
        <SheetContent side="left" className="flex w-[90vw] flex-col overflow-y-auto bg-background px-6 pt-12">
          <SheetTitle className="logo-mark text-2xl">DEDA</SheetTitle>
          <nav className="mt-8 flex flex-col gap-6" aria-label="Mobile">
            {NAV.map((item) => <div key={item.to}>
              <Link to={item.to} search={(item.to === "/collections" ? search : {}) as never /* keeps the draft preview on Collections */} onClick={() => setMenuOpen(false)} className="eyebrow text-base">{item.label}</Link>
              {item.to === "/collections" && collectionsMenu && <div className="mt-4 flex flex-col gap-3 border-l border-border pl-4">{collectionsMenu.shop.map((e) => <span key={e.key} className="contents">{e.node("font-serif text-lg text-muted-foreground")}</span>)}{collectionsMenu.services.length > 0 && <span aria-hidden className="my-1 h-px w-10 bg-border" />}{collectionsMenu.services.map((e) => <span key={e.key} className="contents">{e.node("font-serif text-base text-muted-foreground")}</span>)}</div>}
              {item.to === "/maison" && <div className="mt-4 flex flex-col gap-3 border-l border-border pl-4">{MAISON_NAV.map((sub) => <Link key={sub.to} to={sub.to} onClick={() => setMenuOpen(false)} className="font-serif text-lg text-muted-foreground">{sub.label}</Link>)}</div>}
            </div>)}
          </nav>
          <a href={`mailto:${SITE.email}`} className="mt-8 break-all font-serif">{SITE.email}</a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="eyebrow mb-8">{SITE.instagramHandle}</a>
        </SheetContent>
      </Sheet></div>
      <Link to="/" aria-label="DEDA — home" className="logo-mark text-[1.9rem] leading-none md:text-[2.6rem]">DEDA</Link>
      <div className="flex items-center justify-end gap-4"><span className="eyebrow hidden text-right text-[10px] sm:block">Couture · Tunisia</span>{shopOpen && <button type="button" onClick={() => setBagOpen(true)} aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`} className="relative -mr-2 cursor-pointer p-2"><ShoppingBag className="h-5 w-5" strokeWidth={1.25} />{count > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] text-paper">{count}</span>}</button>}</div>
    </div>
    <nav aria-label="Main" className="hidden items-center justify-center gap-10 pb-5 lg:flex">
      {NAV.map((item) => item.to === "/collections" && collectionsMenu ? <div key={item.to} className="flex items-center gap-1">
        <Link to="/collections" search={search} className="eyebrow link-underline">{item.label}</Link>
        <DropdownMenu><DropdownMenuTrigger aria-label="Explore the collections" disabled={!hydrated} className="p-1"><ChevronDown className="h-3 w-3" /></DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-64 rounded-none bg-background p-3">
            {collectionsMenu.shop.map((e) => <DropdownMenuItem key={e.key} asChild className="rounded-none px-3 py-3 font-serif text-base">{e.node("")}</DropdownMenuItem>)}
            {collectionsMenu.services.length > 0 && <DropdownMenuSeparator />}
            {collectionsMenu.services.map((e) => <DropdownMenuItem key={e.key} asChild className="rounded-none px-3 py-2 font-serif text-sm text-muted-foreground">{e.node("")}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </DropdownMenu>
      </div> : item.to === "/maison" ? <div key={item.to} className="flex items-center gap-1">
        <Link to={item.to} className="eyebrow link-underline">{item.label}</Link>
        <DropdownMenu><DropdownMenuTrigger aria-label="Explore the Maison" disabled={!hydrated} className="p-1"><ChevronDown className="h-3 w-3" /></DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-64 rounded-none bg-background p-3">{MAISON_NAV.map((sub) => <DropdownMenuItem key={sub.to} asChild className="rounded-none px-3 py-3 font-serif text-base"><Link to={sub.to}>{sub.label}</Link></DropdownMenuItem>)}</DropdownMenuContent>
        </DropdownMenu>
      </div> : <Link key={item.to} to={item.to} search={(item.to === "/collections" ? search : {}) as never /* keeps the draft preview on Collections */} className="eyebrow link-underline">{item.label}</Link>)}
    </nav>
  </header>;
}
