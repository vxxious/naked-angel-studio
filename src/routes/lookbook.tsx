import { createFileRoute, Link } from "@tanstack/react-router";
import { CampaignFrame } from "@/components/CampaignFrame";
import { editorialImages } from "@/data/editorial-images";

export const Route = createFileRoute("/lookbook")({
  head: () => ({
    meta: [
      { title: "Lookbook — Naked Angel Studio" },
      {
        name: "description",
        content:
          "Campaign portraits and garment details from Naked Angel Studio.",
      },
      { property: "og:title", content: "Lookbook — Naked Angel Studio" },
      {
        property: "og:description",
        content:
          "Campaign portraits and garment details from Naked Angel Studio.",
      },
    ],
  }),
  component: Lookbook,
});

function Lookbook() {
  return (
    <div className="editorial-wrap pb-16 md:pb-24">
      <header className="pt-10 pb-7 md:pt-20 md:pb-10">
        <h1 className="text-balance font-editorial text-[clamp(2.75rem,6vw,5.5rem)] leading-none">
          Lookbook
        </h1>
        <p className="mt-4 max-w-prose text-base text-muted-foreground">
          Campaign portraits and garment details from the studio.
        </p>
      </header>

      <figure>
        <div className="aspect-[1.35] overflow-hidden bg-secondary md:aspect-[2.16]">
          <img
            src={editorialImages.petiteCover.src}
            alt={editorialImages.petiteCover.alt}
            width={1344}
            height={403}
            fetchPriority="high"
            className="size-full object-cover object-center"
          />
        </div>
        <figcaption className="mt-2.5 text-xs text-muted-foreground">
          Petite Lumière
        </figcaption>
      </figure>

      <article className="mt-14 grid items-center gap-6 md:mt-24 md:grid-cols-[minmax(0,1fr)_minmax(0,0.73fr)] md:gap-[7vw]">
        <figure>
          <CampaignFrame className="aspect-[1.14] md:aspect-[0.96]">
            <img
              src={editorialImages.blanche.src}
              alt={editorialImages.blanche.alt}
              width={810}
              height={1440}
              loading="lazy"
              className="size-full object-cover object-[50%_35%]"
            />
          </CampaignFrame>
          <figcaption className="mt-2.5 text-xs text-muted-foreground">
            Blanche
          </figcaption>
        </figure>
        <div className="max-w-sm">
          <h2 className="font-editorial text-5xl leading-none md:text-6xl">
            Blanche in chiffon
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Black Chantilly lace and a lace-up back frame the soft, semi-sheer
            white chiffon.
          </p>
          <Link
            to="/product/$slug"
            params={{ slug: "blanche-mini-dress" }}
            className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          >
            View Blanche
          </Link>
        </div>
      </article>
    </div>
  );
}
