import { createFileRoute, Link } from "@tanstack/react-router";
import { editorialImages } from "@/data/editorial-images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Naked Angels" },
      {
        name: "description",
        content: "Romantic womenswear from Naked Angel Studio in Abuja.",
      },
      { property: "og:title", content: "About — Naked Angels" },
      {
        property: "og:description",
        content: "Romantic womenswear from Naked Angel Studio in Abuja.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <section className="editorial-wrap grid items-center gap-8 py-10 md:grid-cols-2 md:gap-[7vw] md:py-20">
      <div className="order-2 aspect-[1.2] overflow-hidden bg-secondary md:order-1">
        <img
          src={editorialImages.dinner.src}
          alt={editorialImages.dinner.alt}
          width={810}
          height={1440}
          className="size-full object-cover object-[50%_30%]"
        />
      </div>
      <div className="order-1 max-w-lg md:order-2">
        <h1 className="font-editorial text-[clamp(3rem,6vw,5.5rem)] leading-none">
          About the studio
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          Naked Angel Studio designs romantic, timeless clothing for women, for
          everyday moments and the occasions that matter most.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Based in Abuja, the studio makes pieces in small batches and offers
          made-to-order options.
        </p>
        <Link
          to="/contact"
          className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
        >
          Contact the studio
        </Link>
      </div>
    </section>
  );
}
