import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  collections as starterCollections,
  type Collection,
} from "@/data/collections";
import { products as starterProducts, type Product } from "@/data/products";

const LEGACY_STORAGE_KEY = "naked-angels-catalog-preview";
const STORAGE_KEY = "naked-angels-catalog-preview-v2";

export type CatalogProduct = Product & {
  sizes?: string[];
  isPublished?: boolean;
};

export type CatalogCollection = Collection & {
  isPublished?: boolean;
};

type CatalogState = {
  products: CatalogProduct[];
  collections: CatalogCollection[];
};

type CatalogValue = CatalogState & {
  hydrated: boolean;
  saveProduct: (product: CatalogProduct, originalSlug?: string) => void;
  removeProduct: (slug: string) => void;
  saveCollection: (
    collection: CatalogCollection,
    originalSlug?: string,
  ) => void;
  removeCollection: (slug: string) => void;
  resetCatalog: () => void;
};

const CatalogContext = createContext<CatalogValue | null>(null);

const starterState: CatalogState = {
  products: starterProducts.map((product) => ({
    ...product,
    isPublished: true,
  })),
  collections: starterCollections.map((collection) => ({
    ...collection,
    isPublished: true,
  })),
};

function migratePreview<T extends { slug: string; isPublished?: boolean }>(
  starters: T[],
  previous: T[],
): T[] {
  // The previous editor marked all saved records as published. Its sample records were unmarked.
  const edits = previous.filter((entry) => entry.isPublished === true);
  const editedSlugs = new Set(edits.map((entry) => entry.slug));
  return [
    ...starters.filter((entry) => !editedSlugs.has(entry.slug)),
    ...edits,
  ];
}

function readCatalog(): CatalogState {
  if (typeof window === "undefined") return starterState;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const input = stored ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!input) return starterState;
    const parsed = JSON.parse(input) as Partial<CatalogState>;
    const products = Array.isArray(parsed.products)
      ? parsed.products
      : starterState.products;
    const collections = Array.isArray(parsed.collections)
      ? parsed.collections
      : starterState.collections;
    if (stored !== null) return { products, collections };
    return {
      products: migratePreview(starterState.products, products),
      collections: migratePreview(starterState.collections, collections),
    };
  } catch {
    return starterState;
  }
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CatalogState>(starterState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readCatalog());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // The preview still works for the current tab when storage is unavailable.
    }
  }, [hydrated, state]);

  const value = useMemo<CatalogValue>(
    () => ({
      ...state,
      hydrated,
      saveProduct: (product, originalSlug) => {
        setState((current) => {
          const products = originalSlug
            ? current.products.map((item) =>
                item.slug === originalSlug ? product : item,
              )
            : [...current.products, product];
          const collections = originalSlug
            ? current.collections.map((collection) => ({
                ...collection,
                productSlugs: collection.productSlugs.map((slug) =>
                  slug === originalSlug ? product.slug : slug,
                ),
              }))
            : current.collections;
          return { products, collections };
        });
      },
      removeProduct: (slug) => {
        setState((current) => ({
          products: current.products.filter((item) => item.slug !== slug),
          collections: current.collections.map((collection) => ({
            ...collection,
            productSlugs: collection.productSlugs.filter(
              (itemSlug) => itemSlug !== slug,
            ),
          })),
        }));
      },
      saveCollection: (collection, originalSlug) => {
        setState((current) => ({
          products: current.products,
          collections: originalSlug
            ? current.collections.map((item) =>
                item.slug === originalSlug ? collection : item,
              )
            : [...current.collections, collection],
        }));
      },
      removeCollection: (slug) => {
        setState((current) => ({
          products: current.products,
          collections: current.collections.filter((item) => item.slug !== slug),
        }));
      },
      resetCatalog: () => setState(starterState),
    }),
    [hydrated, state],
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context)
    throw new Error("useCatalog must be used within CatalogProvider");
  return context;
}
