import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Content as SheetPanel } from "@radix-ui/react-dialog";
import { ArrowRight, Mail, Menu, Search, User, X } from "lucide-react";
import studioMark from "@/Assets/web/editorial/official-wix-brand-mark.webp";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetClose,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const groups = [
  {
    id: "shop",
    label: "Shop",
    links: [
      { to: "/new-arrivals", label: "New Arrivals" },
      { to: "/shop", label: "Shop all dresses" },
      { to: "/collections", label: "Collections" },
    ],
  },
  {
    id: "studio",
    label: "The studio",
    links: [
      { to: "/lookbook", label: "Lookbook" },
      { to: "/about", label: "About the studio" },
    ],
  },
] as const;

const utilities = [
  { to: "/account", label: "Account", Icon: User },
  { to: "/contact", label: "Contact", Icon: Mail },
] as const;

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const searching = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    if (!q) return;
    searching.current = true;
    setOpen(false);
    void navigate({ to: "/search", search: { q } });
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="flex min-h-11 min-w-11 items-center justify-start lg:hidden"
        >
          <Menu size={22} strokeWidth={1.35} aria-hidden />
        </button>
      </SheetTrigger>
      <SheetPortal>
        <SheetOverlay className="bg-primary/50 duration-200" />
        <SheetPanel
          aria-describedby={undefined}
          className="studio-mobile-menu fixed inset-x-0 top-0 z-50 max-h-dvh overflow-y-auto overscroll-contain border-b border-border bg-background text-foreground"
          onCloseAutoFocus={(event) => {
            if (searching.current) event.preventDefault();
            searching.current = false;
          }}
        >
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <div className="border-b border-border">
            <div className="editorial-wrap grid min-h-15 grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center">
              <SheetClose asChild>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="flex size-11 items-center justify-start"
                >
                  <X size={22} strokeWidth={1.35} aria-hidden />
                </button>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/"
                  className="flex min-h-11 items-center justify-center gap-2"
                >
                  <img
                    src={studioMark}
                    alt=""
                    width={36}
                    height={36}
                    className="size-8 object-contain"
                  />
                  <span className="text-[0.625rem] font-semibold tracking-[0.14em] uppercase">
                    Naked Angel Studio
                  </span>
                </Link>
              </SheetClose>
            </div>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="editorial-wrap max-w-2xl pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pt-5"
          >
            <form
              role="search"
              aria-label="Search the collection"
              action="/search"
              method="get"
              onSubmit={submitSearch}
              className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] border border-muted-foreground/60 bg-secondary/45 focus-within:border-primary"
            >
              <input
                type="search"
                name="q"
                aria-label="Search pieces"
                placeholder="Search the collection"
                maxLength={100}
                required
                className="h-12 min-w-0 bg-transparent px-3.5 text-base placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex size-12 items-center justify-center hover:bg-secondary"
              >
                <Search size={18} strokeWidth={1.5} aria-hidden />
              </button>
            </form>

            <Accordion type="single" collapsible defaultValue="shop">
              {groups.map(({ id, label, links }) => (
                <AccordionItem key={id} value={id} className="border-border">
                  <AccordionTrigger className="min-h-13 px-2 py-2 font-studio-serif text-2xl text-primary transition-colors hover:bg-secondary/55 hover:no-underline focus-visible:bg-secondary">
                    {label}
                  </AccordionTrigger>
                  <AccordionContent data-menu-panel="" className="px-2 pb-2">
                    <ul className="border-l border-studio-gold pl-2">
                      {links.map(({ to, label }) => (
                        <li key={to}>
                          <SheetClose asChild>
                            <Link
                              to={to}
                              className="flex min-h-11 items-center justify-between gap-3 px-3 text-sm transition-colors hover:bg-secondary focus-visible:bg-secondary"
                              activeOptions={{ exact: true }}
                              activeProps={{ className: "font-semibold" }}
                            >
                              {label}
                              <ArrowRight
                                size={14}
                                strokeWidth={1.5}
                                aria-hidden
                              />
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <ul className="mt-4 grid grid-cols-2 divide-x divide-border bg-secondary/55">
              {utilities.map(({ to, label, Icon }) => (
                <li key={to}>
                  <SheetClose asChild>
                    <Link
                      to={to}
                      className="flex min-h-12 items-center justify-center gap-2 px-2 text-sm font-medium transition-colors hover:bg-secondary focus-visible:bg-secondary"
                    >
                      <Icon size={16} strokeWidth={1.5} aria-hidden />
                      {label}
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>
          </nav>
        </SheetPanel>
      </SheetPortal>
    </Sheet>
  );
}
