import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { formatPrice, products, type Product } from "@/data/products";
import { ProductRail } from "@/components/ProductRail";
import { useCart } from "@/components/cart";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = products.find((entry) => entry.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Not found — Naked Angels" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.name} — Naked Angels` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.name} — Naked Angels` },
        { property: "og:description", content: product.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  return <ProductDetail key={product.slug} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const { add } = useCart();
  const gallery =
    product.gallery ??
    [
      { src: product.image, alt: product.name },
      { src: product.alt, alt: `Alternate view of ${product.name}` },
    ].filter((image) => image.src);
  const featured = gallery[active];
  const companion = gallery[active === 1 ? 0 : 1];
  const related = products.filter((entry) => entry.slug !== product.slug);
  const price = formatPrice(product.price);

  return (
    <div className="editorial-wrap pb-16 md:pb-24">
      <nav
        aria-label="Breadcrumb"
        className="flex items-baseline gap-2 py-4 text-xs text-muted-foreground md:py-6"
      >
        <Link to="/shop" className="underline underline-offset-4">
          Shop
        </Link>
        <span aria-hidden>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1.53fr)_minmax(16rem,1fr)] md:gap-[5.4vw]">
        <section aria-label="Product gallery" className="min-w-0">
          <div
            className={`grid items-end gap-2 ${companion ? "md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)]" : ""}`}
          >
            <div className="aspect-[4/5] overflow-hidden bg-secondary md:aspect-[0.77]">
              {featured && (
                <img
                  src={featured.src}
                  alt={featured.alt}
                  fetchPriority="high"
                  className="size-full object-contain md:object-cover md:object-[50%_27%]"
                />
              )}
            </div>
            {companion && (
              <div className="hidden aspect-[0.68] overflow-hidden bg-secondary md:block">
                <img
                  src={companion.src}
                  alt={companion.alt}
                  loading="lazy"
                  className="size-full object-cover object-[50%_24%]"
                />
              </div>
            )}
          </div>
          {gallery.length > 1 && (
            <div
              role="group"
              aria-label="Choose a product photo"
              className="mt-3 flex flex-wrap gap-1.5 md:gap-2"
            >
              {gallery.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={image.alt}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                  className="h-12 w-11 overflow-hidden border border-border bg-secondary aria-pressed:border-foreground sm:h-15 sm:w-13"
                >
                  <img
                    src={image.src}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover object-[50%_28%]"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="min-w-0 md:pt-[3.6vw]">
          <h1 className="max-w-[15ch] text-balance font-editorial text-[clamp(2.25rem,5.15vw,5rem)] leading-[1.04]">
            {product.name}
          </h1>
          <p className="mt-3 text-base tabular-nums">{price}</p>
          <p className="mt-5 max-w-[42ch] leading-relaxed text-muted-foreground md:mt-6">
            {product.description}
          </p>

          <button
            type="button"
            onClick={() => add(product)}
            className="editorial-button mt-6 hidden min-w-44 md:inline-flex"
          >
            Add to bag
          </button>

          <div className="mt-6 divide-y divide-border border-y border-border">
            <details id="size-and-fit" className="scroll-mt-36">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-sm marker:content-none">
                Size and fit <span aria-hidden>+</span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-muted-foreground">
                Ask the studio for measurements and availability in your size.{" "}
                <Link
                  to="/contact"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Contact the studio
                </Link>
              </p>
            </details>
            {product.details && (
              <details>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-sm marker:content-none">
                  Fabric and details <span aria-hidden>+</span>
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {product.details}
                </p>
              </details>
            )}
            <details>
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-sm marker:content-none">
                Delivery <span aria-hidden>+</span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-muted-foreground">
                Orders dispatch from Abuja. Delivery charges depend on
                destination and parcel weight.{" "}
                <Link
                  to="/shipping"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Read the delivery policy
                </Link>
              </p>
            </details>
          </div>
        </section>
      </div>

      {related.length > 0 && (
        <ProductRail title="More from the studio" products={related} />
      )}

      <aside
        aria-label={`Sizing information for ${product.name}`}
        data-purchase-bar
        className="editorial-wrap fixed inset-x-0 bottom-0 z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border bg-background pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="min-w-0">
          <p className="text-xs leading-snug font-medium wrap-anywhere">
            {product.name}
          </p>
          <p className="mt-0.5 text-sm tabular-nums">{price}</p>
        </div>
        <button
          type="button"
          onClick={() => add(product)}
          className="editorial-button px-3 whitespace-nowrap"
        >
          Add to bag
        </button>
      </aside>
    </div>
  );
}
