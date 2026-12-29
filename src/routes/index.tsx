import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CampaignFrame } from "@/components/CampaignFrame";
import { CampaignHero, campaignHeadline } from "@/components/CampaignHero";
import { ProductGrid } from "@/components/ProductGrid";
import { Newsletter } from "@/components/Newsletter";
import { clothingItems } from "@/data/collections";
import { editorialImages } from "@/data/editorial-images";
import { newArrivals } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Naked Angel Studio — ${campaignHeadline}` },
      { name: "description", content: clothingItems.description },
      {
        property: "og:title",
        content: `Naked Angel Studio — ${campaignHeadline}`,
      },
      { property: "og:description", content: clothingItems.description },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <CampaignHero />
      <div className="editorial-wrap">
        <section className="pt-8 md:pt-12" aria-labelledby="new-arrivals">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2
              id="new-arrivals"
              className="font-studio-serif text-[clamp(2rem,4.15vw,3.75rem)] leading-none text-primary"
            >
              New Arrivals
            </h2>
            <Link
              to="/new-arrivals"
              className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4"
            >
              View all arrivals <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
          <ProductGrid products={newArrivals} layout="arrivals" heading="h3" />
        </section>

        <section className="my-16 grid items-center gap-6 md:my-24 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-[7vw]">
          <CampaignFrame className="aspect-[1.35]">
            <img
              src={editorialImages.dinner.src}
              alt={editorialImages.dinner.alt}
              width={810}
              height={1440}
              loading="lazy"
              className="size-full object-cover object-[50%_66%]"
            />
          </CampaignFrame>
          <div className="grid justify-items-start gap-4">
            <h2 className="max-w-[16ch] text-balance font-studio-serif text-[clamp(2.25rem,4.8vw,4.25rem)] leading-none">
              Explore our collection
            </h2>
            <p className="max-w-[37ch] leading-relaxed text-muted-foreground">
              {clothingItems.description}
            </p>
            <Link
              to="/collections/$slug"
              params={{ slug: clothingItems.slug }}
              className="editorial-button gap-4"
            >
              View clothing items <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </section>
      </div>
      <Newsletter />
    </>
  );
}
