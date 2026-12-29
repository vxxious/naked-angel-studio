import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { formatPrice, products, type Product } from "@/data/products";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type CartLine = { product: Product; qty: number };

type CartValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (p: Product, qty?: number) => void;
  remove: (slug: string) => void;
};

const CartContext = createContext<CartValue | null>(null);

const bagStorageKey = "naked-angel-studio.bag";

function readBag(): CartLine[] {
  try {
    const stored: unknown = JSON.parse(
      sessionStorage.getItem(bagStorageKey) ?? "null",
    );
    if (!stored || typeof stored !== "object" || Array.isArray(stored))
      return [];
    return Object.entries(stored).flatMap(([slug, qty]: [string, unknown]) => {
      const product = products.find((item) => item.slug === slug);
      if (
        !product ||
        typeof qty !== "number" ||
        !Number.isSafeInteger(qty) ||
        qty < 1
      )
        return [];
      return [{ product, qty }];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    setLines(readBag());
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      const quantities = Object.fromEntries(
        lines.map(({ product, qty }) => [product.slug, qty]),
      );
      sessionStorage.setItem(bagStorageKey, JSON.stringify(quantities));
    } catch {
      // The bag stays usable when storage is blocked.
    }
  }, [lines, restored]);

  const value = useMemo<CartValue>(() => {
    const add = (product: Product, qty = 1) => {
      setLines((prev) => {
        const found = prev.find((l) => l.product.slug === product.slug);
        return found
          ? prev.map((l) =>
              l.product.slug === product.slug ? { ...l, qty: l.qty + qty } : l,
            )
          : [...prev, { product, qty }];
      });
      setOpen(true);
    };
    const remove = (slug: string) =>
      setLines((prev) => prev.filter((l) => l.product.slug !== slug));
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      open,
      setOpen,
      add,
      remove,
    };
  }, [lines, open]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

function CartDrawer() {
  const { lines, open, setOpen, subtotal, remove } = useCart();
  const drawerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const drawer = drawerRef.current;
    const overlay = overlayRef.current;
    if (!drawer || !overlay) return;

    const duration = prefersReducedMotion() ? 0 : 0.48;
    gsap.killTweensOf([drawer, overlay]);

    if (open) {
      if (
        document.activeElement instanceof HTMLElement &&
        document.activeElement !== document.body
      ) {
        openerRef.current = document.activeElement;
      }
      document.body.dataset["cartOpen"] = "true";
      gsap.set(drawer, { xPercent: 100, autoAlpha: 1, pointerEvents: "auto" });
      gsap.set(overlay, { autoAlpha: 0, pointerEvents: "auto" });
      gsap
        .timeline({ defaults: { duration, ease: "power3.out" } })
        .to(overlay, { autoAlpha: 1 }, 0)
        .to(drawer, { xPercent: 0 }, 0.04);
      wasOpenRef.current = true;

      requestAnimationFrame(() => {
        const firstFocusable = drawer.querySelector<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        firstFocusable?.focus();
      });
      return;
    }

    delete document.body.dataset["cartOpen"];
    if (!wasOpenRef.current) {
      gsap.set(drawer, { xPercent: 100, autoAlpha: 0 });
      gsap.set(drawer, { pointerEvents: "none" });
      gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
      return;
    }
    gsap
      .timeline({
        defaults: { duration, ease: "power3.inOut" },
        onComplete: () => {
          gsap.set(drawer, { autoAlpha: 0 });
          gsap.set(drawer, { pointerEvents: "none" });
          gsap.set(overlay, { pointerEvents: "none" });
          openerRef.current?.focus();
          wasOpenRef.current = false;
        },
      })
      .to(overlay, { autoAlpha: 0 }, 0)
      .to(drawer, { xPercent: 100 }, 0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    if (!drawer) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        drawer.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, setOpen]);

  return (
    <>
      <div
        ref={overlayRef}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className="pointer-events-none fixed inset-0 z-40 bg-foreground/20 opacity-0"
      />
      <aside
        ref={drawerRef}
        aria-label="Bag"
        aria-labelledby="bag-title"
        aria-modal="true"
        aria-hidden={!open}
        role="dialog"
        tabIndex={-1}
        className="pointer-events-none fixed right-0 top-0 z-50 flex h-full w-full max-w-[24rem] flex-col border-l border-border bg-background opacity-0"
      >
        <header className="flex items-center justify-between border-b border-border px-6 py-5">
          <span id="bag-title" className="label">
            Bag ({lines.reduce((total, line) => total + line.qty, 0)})
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close bag"
            className="flex size-11 items-center justify-center"
          >
            <X className="size-4" strokeWidth={1.25} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <p className="py-10 text-sm text-muted-foreground">
              Your bag is empty.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {lines.map((l) => (
                <li key={l.product.slug} className="flex gap-4 py-5">
                  {l.product.image ? (
                    <img
                      src={l.product.image}
                      alt={l.product.name}
                      loading="lazy"
                      className="h-28 w-20 object-cover"
                    />
                  ) : (
                    <div aria-hidden className="h-28 w-20 bg-secondary" />
                  )}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm">{l.product.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatPrice(l.product.price)} × {l.qty}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(l.product.slug)}
                      className="min-h-11 self-start py-2 text-left text-[11px] uppercase tracking-[0.18em] text-muted-foreground underline underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-border px-6 py-6">
          <div className="mb-4 flex justify-between text-sm">
            <span className="label">Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          {lines.length > 0 ? (
            <Link
              to="/checkout"
              onClick={() => setOpen(false)}
              className="editorial-button w-full"
            >
              Review order
            </Link>
          ) : (
            <Link
              to="/shop"
              onClick={() => setOpen(false)}
              className="editorial-button w-full"
            >
              Shop all dresses
            </Link>
          )}
        </footer>
      </aside>
    </>
  );
}
