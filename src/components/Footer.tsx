import { Link } from "@tanstack/react-router";

const shop = [
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/collections", label: "Collections" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/shop", label: "Shop All" },
  { to: "/account", label: "Account" },
] as const;

const info = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/shipping", label: "Shipping" },
  { to: "/returns", label: "Returns" },
  { to: "/privacy", label: "Privacy" },
] as const;

const navigation = [
  { heading: "Shop", links: shop },
  { heading: "Information", links: info },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="editorial-wrap py-6 md:py-8">
        <div className="grid gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] md:gap-x-9">
          <Link
            to="/"
            className="wordmark inline-flex min-h-11 items-center justify-self-start self-start text-[0.8125rem]"
          >
            Naked Angel Studio
          </Link>

          <nav
            aria-label="Footer"
            className="grid max-w-md grid-cols-2 gap-x-5 md:max-w-none md:pt-3"
          >
            {navigation.map(({ heading, links }) => (
              <div key={heading}>
                <h2 className="label mb-1 text-muted-foreground">{heading}</h2>
                <ul>
                  {links.map(({ to, label }) => (
                    <li key={to}>
                      <Link
                        to={to}
                        className="inline-flex min-h-9 items-center text-sm underline-offset-4 hover:underline"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-4 border-t border-border pt-4 text-xs text-muted-foreground">
          © 2026 Naked Angel Studio
        </p>
      </div>
    </footer>
  );
}
