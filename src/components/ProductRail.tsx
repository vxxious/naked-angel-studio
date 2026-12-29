import { useRef, type KeyboardEvent } from "react";
import { ProductCard } from "@/components/ProductGrid";
import type { Product } from "@/data/products";
import { prefersReducedMotion } from "@/lib/gsap";

export function ProductRail({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  const listRef = useRef<HTMLUListElement>(null);

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const list = listRef.current;
    if (!list || event.target !== list) return;

    const behavior = prefersReducedMotion() ? "instant" : "smooth";
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      list.scrollBy({
        left: (event.key === "ArrowRight" ? 1 : -1) * list.clientWidth * 0.5,
        behavior,
      });
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      list.scrollTo({
        left: event.key === "Home" ? 0 : list.scrollWidth,
        behavior,
      });
    }
  }

  return (
    <section
      aria-labelledby="rail-title"
      className="mt-14 border-t border-border pt-9 md:mt-20"
    >
      <h2 id="rail-title" className="mb-6 font-editorial text-4xl md:text-5xl">
        {title}
      </h2>
      <ul
        ref={listRef}
        tabIndex={0}
        aria-label={`${title}. Use the left and right arrow keys to scroll.`}
        onKeyDown={onKeyDown}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:gap-6"
      >
        {products.map((product) => (
          <li
            key={product.slug}
            className="w-[62vw] max-w-72 shrink-0 snap-start sm:w-[34vw] lg:w-1/4"
          >
            <ProductCard product={product} heading="h3" />
          </li>
        ))}
      </ul>
    </section>
  );
}
