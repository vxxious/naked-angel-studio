import { createFileRoute, Link } from "@tanstack/react-router";
import { clothingItems, collections } from "@/data/collections";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections — Naked Angel Studio" },
      { name: "description", content: clothingItems.description },
      { property: "og:title", content: "Collections — Naked Angel Studio" },
      { property: "og:description", content: clothingItems.description },
    ],
  }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <div className="editorial-wrap py-12 md:py-20">
      <h1 className="mb-8 font-editorial text-[clamp(3.25rem,6vw,5.5rem)] leading-none">
        Collections
      </h1>
      <div className="grid gap-12">
        {collections.map((collection) => (
          <article
            key={collection.slug}
            className="grid items-center gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-[7vw]"
          >
            <Link
              to="/collections/$slug"
              params={{ slug: collection.slug }}
              aria-label={`View ${collection.name}`}
              className="group block aspect-[1.43] overflow-hidden bg-secondary"
            >
              <img
                src={collection.hero}
                alt={collection.heroAlt}
                width={1440}
                height={1060}
                className="size-full object-cover object-[51%_44%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
              />
            </Link>
            <div className="grid justify-items-start gap-4">
              <h2 className="font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
                {collection.name}
              </h2>
              <p className="max-w-[38ch] leading-relaxed text-muted-foreground">
                {collection.description}
              </p>
              <Link
                to="/collections/$slug"
                params={{ slug: collection.slug }}
                className="editorial-button"
              >
                View collection
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
