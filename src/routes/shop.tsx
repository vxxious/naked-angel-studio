import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { clothingItems } from "@/data/collections";
import { products } from "@/data/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Naked Angel Studio" },
      { name: "description", content: clothingItems.description },
      { property: "og:title", content: "Shop — Naked Angel Studio" },
      { property: "og:description", content: clothingItems.description },
    ],
  }),
  component: Shop,
});

function Shop() {
  return (
    <section className="editorial-wrap pb-16 md:pb-24">
      <header className="pt-9 pb-6 md:pt-[5.4vw] md:pb-10">
        <h1 className="text-balance font-editorial text-[clamp(2.75rem,6.1vw,5.5rem)] leading-none">
          Shop all dresses
        </h1>
        <p className="mt-4 max-w-[38ch] text-base text-muted-foreground">
          {clothingItems.description}
        </p>
      </header>
      <ProductGrid products={products} layout="edit" eagerCount={2} />
    </section>
  );
}
