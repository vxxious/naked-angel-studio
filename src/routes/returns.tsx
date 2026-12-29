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
        <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
          <p>
            Made-to-measure orders are final sale. Cancellation eligibility
            depends on the order type and whether production or dispatch has
            begun.
          </p>
          <p>
            For questions about a return or exchange,{" "}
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
            {" for cancellation and delivery terms."}
          </p>
        </div>
      </div>
    </section>
  );
}
