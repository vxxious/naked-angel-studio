import dinnerHero from "@/Assets/web/collections/december-2026-holiday-drop/dinner-at-6-wix-hero.webp";
import dinnerHeroSmall from "@/Assets/web/collections/december-2026-holiday-drop/dinner-at-6-wix-hero-768.webp";
import blancheMirror from "@/Assets/web/products/blanche-mini-dress/03-editorial-mirror.webp";
import petiteCover from "@/Assets/web/collections/december-2026-holiday-drop/petite-lumiere-wix-catalog-cover.webp";
import petitePortrait from "@/Assets/web/products/petite-lumiere-dress/04-editorial-seated.webp";
import dinnerPortrait from "@/Assets/web/products/dinner-at-6-mini-dress/07-editorial-seated.webp";

export const editorialImages = {
  hero: {
    src: dinnerHero,
    srcSet: `${dinnerHeroSmall} 768w, ${dinnerHero} 1440w`,
    alt: "Dinner at 6 worn in a seated portrait beside a gilded chair",
  },
  blanche: { src: blancheMirror, alt: "Blanche worn beside a gilded mirror" },
  petiteCover: {
    src: petiteCover,
    alt: "Wide portrait of Petite Lumière",
  },
  petite: {
    src: petitePortrait,
    alt: "Petite Lumière in a seated studio portrait",
  },
  dinner: {
    src: dinnerPortrait,
    alt: "Dinner at 6 in a seated studio portrait",
  },
};
