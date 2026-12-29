import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, ImagePlus, LayoutGrid, Package, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCatalog, type CatalogCollection, type CatalogProduct } from "@/lib/catalog";
import { formatPrice } from "@/data/products";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Studio — Naked Angels" },
      { name: "description", content: "Manage Naked Angels products, collections, and pricing." },
      { property: "og:title", content: "Studio — Naked Angels" },
      { property: "og:description", content: "Manage the Naked Angels store catalog." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboard,
});

type ProductForm = Omit<CatalogProduct, "price" | "sizes" | "isPublished"> & {
  price: string;
  sizes: string;
};
type CollectionForm = Omit<CatalogCollection, "isPublished">;

const blankProduct = (): ProductForm => ({
  slug: "",
  name: "",
  price: "",
  image: "",
  alt: "",
  category: "Dresses",
  description: "",
  sizes: "",
});

const blankCollection = (): CollectionForm => ({
  slug: "",
  number: "Collection",
  name: "",
  season: "",
  description: "",
  statement: "",
  hero: "",
  heroAlt: "",
  editorialImage: "",
  editorialAlt: "",
  closingImage: "",
  closingAlt: "",
  productSlugs: [],
});

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const editImageUrl = (url: string) =>
  url.startsWith("/") ? new URL(url, window.location.origin).href : url;

function AdminDashboard() {
  const { products, collections, saveProduct, removeProduct, saveCollection, removeCollection, resetCatalog } = useCatalog();
  const [productForm, setProductForm] = useState<ProductForm>(blankProduct);
  const [collectionForm, setCollectionForm] = useState<CollectionForm>(blankCollection);
  const [editingProduct, setEditingProduct] = useState<string | undefined>();
  const [editingCollection, setEditingCollection] = useState<string | undefined>();
  const [notice, setNotice] = useState("");

  const publishedProducts = products.filter((product) => product.isPublished).length;
  const publishedCollections = collections.filter((collection) => collection.isPublished).length;

  const statusText = useMemo(
    () => `${publishedProducts} products and ${publishedCollections} collections are live in this browser preview.`,
    [publishedCollections, publishedProducts],
  );

  const setProductField = <K extends keyof ProductForm>(field: K, value: ProductForm[K]) => {
    setProductForm((current) => ({ ...current, [field]: value }));
  };

  const setCollectionField = <K extends keyof CollectionForm>(field: K, value: CollectionForm[K]) => {
    setCollectionForm((current) => ({ ...current, [field]: value }));
  };

  const editProduct = (product: CatalogProduct) => {
    setEditingProduct(product.slug);
    setProductForm({
      ...product,
      image: editImageUrl(product.image),
      alt: editImageUrl(product.alt),
      price: String(product.price),
      sizes: product.sizes?.join(", ") ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const editCollection = (collection: CatalogCollection) => {
    setEditingCollection(collection.slug);
    setCollectionForm({
      ...collection,
      hero: editImageUrl(collection.hero),
      editorialImage: editImageUrl(collection.editorialImage),
      closingImage: editImageUrl(collection.closingImage),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const slug = productForm.slug || slugify(productForm.name);
    if (!slug || !productForm.name || !productForm.image || !productForm.price) return;
    saveProduct(
      {
        ...productForm,
        slug,
        price: Number(productForm.price.replace(/[^0-9]/g, "")),
        sizes: productForm.sizes
          .split(",")
          .map((size) => size.trim())
          .filter(Boolean),
        isPublished: true,
      },
      editingProduct,
    );
    setProductForm(blankProduct());
    setEditingProduct(undefined);
    setNotice("Product saved to this browser preview.");
  };

  const submitCollection = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const slug = collectionForm.slug || slugify(collectionForm.name);
    if (!slug || !collectionForm.name || !collectionForm.hero) return;
    saveCollection({ ...collectionForm, slug, isPublished: true }, editingCollection);
    setCollectionForm(blankCollection());
    setEditingCollection(undefined);
    setNotice("Collection saved to this browser preview.");
  };

  return (
    <div className="min-h-screen bg-secondary/40">
      <div className="mx-auto max-w-[1500px] px-5 py-8 md:px-8 md:py-12">
        <header className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-muted-foreground">Naked Angels / Studio</p>
            <h1 className="mt-4 font-editorial text-4xl md:text-6xl">Catalog control.</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Add pieces, set prices, shape collections, and choose what appears in the store.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <a href="/" target="_blank" rel="noreferrer">
                View store <ArrowUpRight />
              </a>
            </Button>
            <Button variant="ghost" type="button" onClick={() => { resetCatalog(); setNotice("Starter catalog restored."); }}>
              <RotateCcw /> Restore starter data
            </Button>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2"><Check className="size-3" /> Preview mode</span>
          <span>{statusText}</span>
        </div>

        {notice ? <p className="mt-5 border-l-2 border-foreground px-4 py-2 text-sm" role="status">{notice}</p> : null}

        <Tabs defaultValue="products" className="mt-10">
          <TabsList className="h-11 rounded-none border border-border bg-background p-1">
            <TabsTrigger value="products" className="h-9 rounded-none px-5"><Package /> Products <span className="text-muted-foreground">{products.length}</span></TabsTrigger>
            <TabsTrigger value="collections" className="h-9 rounded-none px-5"><LayoutGrid /> Collections <span className="text-muted-foreground">{collections.length}</span></TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="mt-8">
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_390px]">
              <section className="border border-border bg-background">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div><p className="label">Product catalog</p><p className="mt-1 text-sm text-muted-foreground">{products.length} total pieces</p></div>
                  <Button variant="outline" size="sm" type="button" onClick={() => { setEditingProduct(undefined); setProductForm(blankProduct()); }}><Plus /> New product</Button>
                </div>
                <div className="divide-y divide-border">
                  {products.map((product) => (
                    <div key={product.slug} className="grid gap-4 px-5 py-4 sm:grid-cols-[56px_1fr_auto] sm:items-center">
                      {product.image ? (
                        <img src={product.image} alt="" className="size-14 object-cover" />
                      ) : (
                        <div aria-hidden className="size-14 bg-secondary" />
                      )}
                      <div className="min-w-0"><p className="truncate text-sm">{product.name}</p><p className="mt-1 text-xs text-muted-foreground">{product.category} · {formatPrice(product.price)}</p></div>
                      <div className="flex items-center gap-2 sm:justify-end">
                        <span className={`label ${product.isPublished ? "text-foreground" : "text-muted-foreground"}`}>{product.isPublished ? "Live" : "Draft"}</span>
                        <Button variant="ghost" size="icon" type="button" aria-label={`Edit ${product.name}`} onClick={() => editProduct(product)}><Pencil /></Button>
                        <Button variant="ghost" size="icon" type="button" aria-label={`Delete ${product.name}`} onClick={() => removeProduct(product.slug)}><Trash2 /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <ProductEditor form={productForm} editing={Boolean(editingProduct)} setField={setProductField} onSubmit={submitProduct} onCancel={() => { setEditingProduct(undefined); setProductForm(blankProduct()); }} />
            </div>
          </TabsContent>

          <TabsContent value="collections" className="mt-8">
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_390px]">
              <section className="border border-border bg-background">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div><p className="label">Collection catalog</p><p className="mt-1 text-sm text-muted-foreground">{collections.length} total collections</p></div>
                  <Button variant="outline" size="sm" type="button" onClick={() => { setEditingCollection(undefined); setCollectionForm(blankCollection()); }}><Plus /> New collection</Button>
                </div>
                <div className="divide-y divide-border">
                  {collections.map((collection) => (
                    <div key={collection.slug} className="grid gap-4 px-5 py-4 sm:grid-cols-[96px_1fr_auto] sm:items-center">
                      {collection.hero ? (
                        <img src={collection.hero} alt="" className="aspect-[4/3] w-24 object-cover" />
                      ) : (
                        <div aria-hidden className="aspect-[4/3] w-24 bg-secondary" />
                      )}
                      <div className="min-w-0"><p className="truncate text-sm">{collection.name}</p><p className="mt-1 text-xs text-muted-foreground">{collection.season} · {collection.productSlugs.length} pieces</p></div>
                      <div className="flex items-center gap-2 sm:justify-end"><span className={`label ${collection.isPublished ? "text-foreground" : "text-muted-foreground"}`}>{collection.isPublished ? "Live" : "Draft"}</span><Button variant="ghost" size="icon" type="button" aria-label={`Edit ${collection.name}`} onClick={() => editCollection(collection)}><Pencil /></Button><Button variant="ghost" size="icon" type="button" aria-label={`Delete ${collection.name}`} onClick={() => removeCollection(collection.slug)}><Trash2 /></Button></div>
                    </div>
                  ))}
                </div>
              </section>

              <CollectionEditor form={collectionForm} editing={Boolean(editingCollection)} products={products} setField={setCollectionField} onSubmit={submitCollection} onCancel={() => { setEditingCollection(undefined); setCollectionForm(blankCollection()); }} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-2"><Label className="label text-muted-foreground">{label}</Label>{children}</div>;
}

function ProductEditor({ form, editing, setField, onSubmit, onCancel }: { form: ProductForm; editing: boolean; setField: <K extends keyof ProductForm>(field: K, value: ProductForm[K]) => void; onSubmit: (event: React.FormEvent<HTMLFormElement>) => void; onCancel: () => void }) {
  return <form onSubmit={onSubmit} className="border border-border bg-background p-5 md:p-6"><div className="flex items-start justify-between gap-4"><div><p className="label">{editing ? "Edit product" : "Add product"}</p><p className="mt-2 text-sm text-muted-foreground">Required fields are marked by the form.</p></div><ImagePlus className="size-5 text-muted-foreground" /></div><div className="mt-6 space-y-5"><Field label="Name"><Input value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="Dress name" required /></Field><div className="grid gap-5 sm:grid-cols-2"><Field label="Slug"><Input value={form.slug} onChange={(e) => setField("slug", e.target.value)} placeholder="dress-name" /></Field><Field label="Price / NGN"><Input inputMode="numeric" value={form.price} onChange={(e) => setField("price", e.target.value)} placeholder="50000" required /></Field></div><div className="grid gap-5 sm:grid-cols-2"><Field label="Category"><Input value={form.category} onChange={(e) => setField("category", e.target.value)} placeholder="Dresses" /></Field><Field label="Sizes"><Input value={form.sizes} onChange={(e) => setField("sizes", e.target.value)} placeholder="Enter confirmed sizes" /></Field></div><Field label="Primary image URL"><Input type="url" value={form.image} onChange={(e) => setField("image", e.target.value)} placeholder="https://..." required /></Field><Field label="Alternate image URL"><Input type="url" value={form.alt} onChange={(e) => setField("alt", e.target.value)} placeholder="https://..." /></Field><Field label="Description"><Textarea value={form.description} onChange={(e) => setField("description", e.target.value)} placeholder="A considered description of the piece." rows={4} /></Field></div><div className="mt-6 flex gap-2"><Button type="submit" className="flex-1">{editing ? "Update product" : "Add product"} <ArrowUpRight /></Button>{editing ? <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button> : null}</div></form>;
}

function CollectionEditor({ form, editing, products, setField, onSubmit, onCancel }: { form: CollectionForm; editing: boolean; products: CatalogProduct[]; setField: <K extends keyof CollectionForm>(field: K, value: CollectionForm[K]) => void; onSubmit: (event: React.FormEvent<HTMLFormElement>) => void; onCancel: () => void }) {
  return <form onSubmit={onSubmit} className="border border-border bg-background p-5 md:p-6"><div><p className="label">{editing ? "Edit collection" : "Add collection"}</p><p className="mt-2 text-sm text-muted-foreground">Build an editorial landing page from your catalog.</p></div><div className="mt-6 space-y-5"><div className="grid gap-5 sm:grid-cols-2"><Field label="Name"><Input value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="Collection name" required /></Field><Field label="Season"><Input value={form.season} onChange={(e) => setField("season", e.target.value)} placeholder="December 2026" /></Field></div><div className="grid gap-5 sm:grid-cols-2"><Field label="Slug"><Input value={form.slug} onChange={(e) => setField("slug", e.target.value)} placeholder="collection-name" /></Field><Field label="Collection number"><Input value={form.number} onChange={(e) => setField("number", e.target.value)} placeholder="Collection 01" /></Field></div><Field label="Hero image URL"><Input type="url" value={form.hero} onChange={(e) => setField("hero", e.target.value)} placeholder="https://..." required /></Field><Field label="Description"><Textarea value={form.description} onChange={(e) => setField("description", e.target.value)} rows={3} placeholder="Describe the collection." /></Field><Field label="Statement"><Input value={form.statement} onChange={(e) => setField("statement", e.target.value)} placeholder="Collection statement" /></Field><Field label="Editorial image URL"><Input type="url" value={form.editorialImage} onChange={(e) => setField("editorialImage", e.target.value)} placeholder="https://..." /></Field><Field label="Closing image URL"><Input type="url" value={form.closingImage} onChange={(e) => setField("closingImage", e.target.value)} placeholder="https://..." /></Field><div className="space-y-3"><Label className="label text-muted-foreground">Pieces in collection</Label><div className="grid gap-2 border border-border p-3">{products.map((product) => <label key={product.slug} className="flex cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={form.productSlugs.includes(product.slug)} onChange={(event) => setField("productSlugs", event.target.checked ? [...form.productSlugs, product.slug] : form.productSlugs.filter((slug) => slug !== product.slug))} />{product.name}</label>)}</div></div></div><div className="mt-6 flex gap-2"><Button type="submit" className="flex-1">{editing ? "Update collection" : "Add collection"} <ArrowUpRight /></Button>{editing ? <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button> : null}</div></form>;
}
