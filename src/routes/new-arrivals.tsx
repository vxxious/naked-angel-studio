import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { newArrivals } from "@/data/products";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({ meta: [{ title: "New Arrivals — Naked Angel Studio" }] }),
  component: NewArrivals,
});

function NewArrivals() {
  return (
    <section className="editorial-wrap py-12 md:py-18">
      <h1 className="mb-7 font-editorial text-[clamp(2.75rem,6vw,5.5rem)] leading-none">
        New Arrivals
      </h1>
      <ProductGrid products={newArrivals} layout="arrivals" eagerCount={2} />
    </section>
  );
}
