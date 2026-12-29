import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/data/products";

export const Route = createFileRoute("/search")({
  validateSearch: (search): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.trim()
      ? { q: q.trim().slice(0, 100) }
      : {};
  },
  head: () => ({
    meta: [
      { title: "Search — Naked Angels" },
      {
        name: "description",
        content: "Search the Naked Angels collection by piece or category.",
      },
      { property: "og:title", content: "Search — Naked Angels" },
      {
        property: "og:description",
        content: "Find a piece from the Naked Angels collection.",
      },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  return <SearchResults key={q} initialQuery={q ?? ""} />;
}

function SearchResults({ initialQuery }: { initialQuery: string }) {
  const [q, setQ] = useState(initialQuery);
  const results = products.filter((p) =>
    `${p.name} ${p.category}`.toLowerCase().includes(q.trim().toLowerCase()),
  );

  return (
    <div className="px-5 py-16 md:px-8">
      <h1 className="label mb-6">Search</h1>
      <input
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search pieces"
        aria-label="Search pieces"
        className="h-12 w-full border-b border-foreground bg-transparent font-editorial text-2xl outline-none placeholder:text-muted-foreground"
      />
      <p className="label mt-6 text-muted-foreground">
        {results.length} results
      </p>
      <div className="mt-10">
        <ProductGrid products={results} />
      </div>
    </div>
  );
}
