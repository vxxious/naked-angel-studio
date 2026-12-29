import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/components/cart";
import { formatPrice } from "@/data/products";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Review your order — Naked Angel Studio" },
      {
        property: "og:description",
        content: "Complete your Naked Angels order.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { lines, subtotal, remove } = useCart();

  return (
    <section className="editorial-wrap py-10 md:py-16">
      <div className="max-w-2xl">
        <h1 className="font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
          Review your order
        </h1>
        {lines.length === 0 ? (
          <>
            <p className="mt-5 text-muted-foreground">Your bag is empty.</p>
            <Link to="/shop" className="editorial-button mt-5">
              Shop all dresses
            </Link>
          </>
        ) : (
          <>
            <ul
              aria-label="Bag items"
              className="mt-6 divide-y divide-border border-y border-border"
            >
              {lines.map(({ product, qty }) => (
                <li
                  key={product.slug}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-3 text-sm"
                >
                  <div>
                    <Link
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      className="font-medium underline-offset-4 hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-muted-foreground">Quantity {qty}</p>
                    <button
                      type="button"
                      onClick={() => remove(product.slug)}
                      aria-label={`Remove ${product.name}`}
                      className="min-h-8 text-xs text-muted-foreground underline underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                  <span className="whitespace-nowrap tabular-nums">
                    {formatPrice(product.price * qty)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex justify-between gap-4 font-medium">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </p>
            <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
              Send the studio your order request. The studio will confirm
              sizing, availability, delivery, and payment with you.
            </p>
            <Link
              to="/contact"
              search={{ order: true }}
              className="editorial-button mt-5 gap-3"
            >
              Continue to order request <ArrowRight size={16} aria-hidden />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
