import { createFileRoute, Link } from "@tanstack/react-router";
import { studioPolicyUrl } from "@/data/studio";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Returns — Naked Angels" },
      {
        name: "description",
        content: "Return and cancellation information from Naked Angel Studio.",
      },
      { property: "og:title", content: "Returns — Naked Angels" },
      {
        property: "og:description",
        content: "Contact the studio about return eligibility.",
      },
    ],
  }),
  component: Returns,
});

function Returns() {
  return (
    <section className="editorial-wrap py-12 md:py-20">
      <div className="max-w-xl">
        <h1 className="font-editorial text-6xl leading-none md:text-7xl">
          Returns
        </h1>
        <div className="mt-6 space-y-6 leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-medium text-foreground">Cancelling an order</h2>
            <p className="mt-2">
              Request cancellation within 24 hours of purchase. Ready-to-ship
              orders can only be cancelled before courier handover. Pre-orders,
              made-to-order and made-to-measure orders can only be cancelled
              before cutting or production starts.
            </p>
          </section>
          <section>
            <h2 className="font-medium text-foreground">Custom orders</h2>
            <p className="mt-2">
              Made-to-measure pieces are final sale for changes of mind. Contact
              us if there is a problem with your piece.
            </p>
          </section>
          <section>
            <h2 className="font-medium text-foreground">
              Lost or damaged parcels
            </h2>
            <p className="mt-2">
              If a parcel arrives visibly damaged, photograph the packaging and
              the item and contact us within 24 hours. If tracking stops or a
              parcel is marked lost, get in touch so we can raise it with the
              courier.
            </p>
          </section>
          <p>
            For a return, exchange or delivery issue,{" "}
            <Link
              to="/contact"
              className="font-medium text-foreground underline underline-offset-4"
            >
              contact the studio
            </Link>
            {" with your order number. See the "}
            <a
              href={studioPolicyUrl}
              className="font-medium text-foreground underline underline-offset-4"
            >
              published order policy
            </a>
            {" for further delivery and cancellation terms."}
          </p>
        </div>
      </div>
    </section>
  );
}
