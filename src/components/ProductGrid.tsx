import { Link } from "@tanstack/react-router";
import { formatPrice, type Product } from "@/data/products";

const gridLayouts = {
  grid: "grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-4 md:gap-x-6",
  edit: "grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-7 md:gap-y-9",
  arrivals: "grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 md:gap-x-6",
};

type ProductLayout = keyof typeof gridLayouts;

export function ProductCard({
  product,
  layout = "grid",
  heading: Heading = "h2",
  eager = false,
}: {
  product: Product;
  layout?: ProductLayout;
  heading?: "h2" | "h3";
  eager?: boolean;
}) {
  const frame =
    layout === "edit" ? "aspect-[4/5] md:aspect-[1.18]" : "aspect-[4/5]";

  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      className="product-card flex min-w-0 flex-col"
    >
      <div className={`relative overflow-hidden bg-secondary ${frame}`}>
        {product.image && (
          <img
            src={product.image}
            alt={product.gallery?.[0]?.alt ?? product.name}
            loading={eager ? "eager" : "lazy"}
            className="product-card-image h-full w-full object-cover object-[50%_24%]"
          />
        )}
      </div>
      <div className="mt-2.5 flex flex-1 flex-col gap-1">
        <Heading
          className={
            layout === "edit"
              ? "product-card-title text-sm leading-snug font-medium wrap-anywhere md:font-editorial md:text-lg"
              : "product-card-title text-sm leading-snug font-medium wrap-anywhere"
          }
        >
          {product.name}
        </Heading>
        <p className="mt-auto text-sm leading-snug whitespace-nowrap text-muted-foreground tabular-nums">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

export function ProductGrid({
  products,
  layout = "grid",
  heading = "h2",
  eagerCount = 0,
}: {
  products: Product[];
  layout?: ProductLayout;
  heading?: "h2" | "h3";
  eagerCount?: number;
}) {
  return (
    <div className={gridLayouts[layout]}>
      {products.map((product, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          layout={layout}
          heading={heading}
          eager={index < eagerCount}
        />
      ))}
    </div>
  );
}
