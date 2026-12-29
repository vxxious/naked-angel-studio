import { createFileRoute, Link } from "@tanstack/react-router";
import { studioPolicyUrl } from "@/data/studio";

const dispatchTimes = [
  ["Ready to ship", "1–3 business days after payment is confirmed"],
  ["Pre-order", "Estimated dispatch is confirmed for each piece"],
  ["Made to order", "7–14 business days before dispatch"],
  [
    "Made to measure",
    "10–21 business days before dispatch, once we receive your measurements",
  ],
] as const;

const deliveryTimes = [
  ["Abuja", "1–2 business days"],
  ["Elsewhere in Nigeria", "3–5 business days"],
  ["International", "4–7 business days"],
] as const;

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
        <div className="mt-6 space-y-7 leading-relaxed text-muted-foreground">
          <p>
            Orders ship from Abuja. We confirm your delivery charge based on the
            destination and parcel weight before you pay.
          </p>
          <section>
            <h2 className="font-medium text-foreground">Before dispatch</h2>
            <dl className="mt-3 divide-y divide-border border-y border-border">
              {dispatchTimes.map(([type, time]) => (
                <div
                  key={type}
                  className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr] sm:gap-4"
                >
                  <dt className="font-medium text-foreground">{type}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3">
              Send custom measurements within 48 hours of placing your order. If
              your order includes a pre-order piece, it ships together once that
              piece is ready unless you arrange and pay for separate delivery.
            </p>
          </section>
          <section>
            <h2 className="font-medium text-foreground">After dispatch</h2>
            <dl className="mt-3 divide-y divide-border border-y border-border">
              {deliveryTimes.map(([destination, time]) => (
                <div
                  key={destination}
                  className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr] sm:gap-4"
                >
                  <dt className="font-medium text-foreground">{destination}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3">
              These are estimates. Customers cover any international import
              duties, taxes or customs fees. Ask about express delivery before
              ordering. An express courier service shortens transit time only.
            </p>
          </section>
          <p>
            Need to change your address? Contact us with your order number
            before the parcel is handed to the courier. We share tracking once
            the parcel ships.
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
