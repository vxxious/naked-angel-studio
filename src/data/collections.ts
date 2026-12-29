import { editorialImages } from "@/data/editorial-images";
import { products } from "@/data/products";

export type Collection = {
  slug: string;
  number: string;
  name: string;
  season: string;
  description: string;
  statement: string;
  hero: string;
  heroAlt: string;
  editorialImage: string;
  editorialAlt: string;
  closingImage: string;
  closingAlt: string;
  productSlugs: string[];
};

export const clothingItems: Collection = {
  slug: "clothing-items",
  number: "",
  name: "Clothing Items",
  season: "",
  description:
    "Explore the studio’s full dress collection, from Blanche’s white chiffon to the crystal-trimmed Petite Lumière.",
  statement: "Corsetry, soft chiffon and crystal-trimmed lace.",
  hero: editorialImages.hero.src,
  heroAlt: editorialImages.hero.alt,
  editorialImage: editorialImages.blanche.src,
  editorialAlt: editorialImages.blanche.alt,
  closingImage: editorialImages.petiteCover.src,
  closingAlt: editorialImages.petiteCover.alt,
  productSlugs: products.map(({ slug }) => slug),
};

export const collections = [clothingItems];

export const getCollection = (slug: string) =>
  collections.find((collection) => collection.slug === slug);
