import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Naked Angels" },
      {
        name: "description",
        content: "How Naked Angels collects and handles customer information.",
      },
      { property: "og:title", content: "Privacy — Naked Angels" },
      {
        property: "og:description",
        content: "How we handle customer information.",
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 md:px-8">
      <h1 className="label">Privacy</h1>
      <div className="mt-10 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          We collect only the information needed to process orders and, where
          you have opted in, to send collection updates.
        </p>
        <p>
          Payment details are handled by our payment provider and are never
          stored by us.
        </p>
        <p>
          To request deletion of your data,{" "}
          <Link
            to="/contact"
            className="text-foreground underline underline-offset-4"
          >
            contact the studio
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
