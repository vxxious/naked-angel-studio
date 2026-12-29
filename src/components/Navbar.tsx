import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Search, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/components/cart";
import { MobileNavigation } from "@/components/MobileNavigation";
import studioMark from "@/Assets/web/editorial/official-wix-brand-mark.webp";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/lookbook", label: "Lookbook" },
] as const;

export function Navbar() {
  const { count, setOpen } = useCart();
  const isHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });
  const [scrolled, setScrolled] = useState(false);
  const overCampaign = isHome && !scrolled;

  useEffect(() => {
    if (!isHome) return;
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  return (
    <>
      <p className="flex min-h-9 items-center justify-center bg-secondary px-4 py-2 text-center text-xs text-foreground">
        For women who make romance their own.
      </p>

      <header
        data-campaign-header={overCampaign ? "" : undefined}
        className={`sticky top-0 z-30 border-b transition-colors duration-200 ${overCampaign ? "border-transparent bg-transparent text-primary-foreground" : "border-border bg-background text-foreground"}`}
      >
        <nav
          aria-label="Main navigation"
          className="editorial-wrap grid min-h-[var(--studio-nav-height)] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center"
        >
          <MobileNavigation />

          <ul className="hidden items-center gap-7 lg:flex">
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline"
                  activeProps={{ className: "underline" }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/"
            className="flex min-h-11 items-center gap-2 justify-self-center whitespace-nowrap"
          >
            <img
              src={studioMark}
              alt=""
              width={36}
              height={36}
              className="size-8 object-contain sm:size-9"
            />
            <span className="text-[0.625rem] font-semibold tracking-[0.14em] uppercase sm:text-xs">
              Naked Angel Studio
            </span>
          </Link>

          <div className="flex items-center justify-self-end">
            <Link
              to="/search"
              aria-label="Search"
              className="hidden size-11 items-center justify-center sm:flex"
            >
              <Search size={17} strokeWidth={1.35} aria-hidden />
            </Link>
            <Link
              to="/account"
              aria-label="Account"
              className="hidden size-11 items-center justify-center lg:flex"
            >
              <User size={17} strokeWidth={1.35} aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex min-h-11 min-w-11 items-center justify-end gap-1 px-0.5 text-xs tabular-nums sm:ml-2"
              aria-label={`Open bag, ${count} items`}
            >
              <ShoppingBag size={19} strokeWidth={1.35} aria-hidden />
              <span aria-hidden>{count}</span>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
