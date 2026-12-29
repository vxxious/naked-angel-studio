import {
  createFileRoute,
  Link,
  notFound,
  redirect,
} from "@tanstack/react-router";
import { CampaignFrame } from "@/components/CampaignFrame";
import { ProductGrid } from "@/components/ProductGrid";
import { clothingItems, getCollection } from "@/data/collections";
import { products, type Product } from "@/data/products";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    if (params.slug === "the-holiday-edit") {
      throw redirect({
        to: "/collections/$slug",
        params: { slug: clothingItems.slug },
        statusCode: 301,
      });
    }
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Collection not found — Naked Angels" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { collection } = loaderData;
    return {
      meta: [
        { title: `${collection.name} — Naked Angels` },
        { name: "description", content: collection.description },
        { property: "og:title", content: `${collection.name} — Naked Angels` },
        { property: "og:description", content: collection.description },
      ],
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { collection } = Route.useLoaderData();
  const collectionProducts = collection.productSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => product !== undefined);

  return (
    <div className="editorial-wrap pb-16 md:pb-24">
      <section className="grid items-center gap-6 pt-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-[5.2vw] md:pt-12">
        <div>
          <h1 className="text-balance font-editorial text-[clamp(2.75rem,6.1vw,6rem)] leading-none">
            {collection.name}
          </h1>
          <p className="mt-4 max-w-[37ch] text-base leading-relaxed text-muted-foreground">
            {collection.description}
          </p>
        </div>
        <div className="aspect-[1.43] overflow-hidden bg-secondary">
          <img
            src={collection.hero}
            alt={collection.heroAlt}
            width={1440}
            height={1060}
            fetchPriority="high"
            className="size-full object-cover object-[51%_44%]"
          />
        </div>
      </section>

      <section className="mt-12 md:mt-20">
        <h2 className="mb-6 font-editorial text-4xl leading-none md:text-5xl">
          Shop the collection
        </h2>
        <ProductGrid products={collectionProducts} heading="h3" />
      </section>

      <section className="mt-14 grid items-center gap-6 md:mt-24 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:gap-[7vw]">
        <CampaignFrame className="aspect-[1.15]">
          <img
            src={collection.editorialImage}
            alt={collection.editorialAlt}
            width={810}
            height={1440}
            loading="lazy"
            className="size-full object-cover object-[50%_34%]"
          />
        </CampaignFrame>
        <div className="grid justify-items-start gap-4">
          <h2 className="max-w-[13ch] font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
            {collection.statement}
          </h2>
          <Link
            to="/lookbook"
            className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          >
            View the lookbook
          </Link>
        </div>
      </section>
    </div>
  );
}
