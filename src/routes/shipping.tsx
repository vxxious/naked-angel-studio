import { createFileRoute, Link } from "@tanstack/react-router";
import { studioPolicyUrl } from "@/data/studio";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "Shipping — Naked Angels" },
      {
        name: "description",
        content:
          "Dispatch from Abuja and delivery times for domestic and international orders.",
      },
      { property: "og:title", content: "Shipping — Naked Angels" },
      {
        property: "og:description",
        content:
          "Delivery times and shipping information from Naked Angel Studio.",
      },
    ],
  }),
  component: Shipping,
});

function Shipping() {
  return (
    <section className="editorial-wrap py-12 md:py-20">
      <div className="max-w-xl">
        <h1 className="font-editorial text-6xl leading-none md:text-7xl">
          Shipping
        </h1>
        <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
          <p>
            Orders dispatch from Abuja. Delivery charges depend on destination
            and parcel weight.
          </p>
          <p>
            Ready-to-ship orders usually process in 1–3 business days.
            Made-to-order and made-to-measure orders need additional production
            time.
          </p>
          <p>
            After dispatch, delivery typically takes 1–2 business days in Abuja,
            3–5 elsewhere in Nigeria and 4–7 internationally. International
            duties are the customer’s responsibility.
          </p>
          <p>
            <a
              href={studioPolicyUrl}
              className="font-medium text-foreground underline underline-offset-4"
            >
              Read the full delivery policy
            </a>
            {" or "}
            <Link
              to="/contact"
              className="font-medium text-foreground underline underline-offset-4"
            >
              contact the studio
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
