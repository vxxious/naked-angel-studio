import blancheFront from "@/Assets/web/products/blanche-mini-dress/01-scarf-styling.webp";
import blancheBack from "@/Assets/web/products/blanche-mini-dress/02-lace-up-back.webp";
import blancheMirror from "@/Assets/web/products/blanche-mini-dress/03-editorial-mirror.webp";
import blancheDetail from "@/Assets/web/products/blanche-mini-dress/04-editorial-close-up.webp";
import dinnerFront from "@/Assets/web/products/dinner-at-6-mini-dress/01-front.webp";
import dinnerAlternate from "@/Assets/web/products/dinner-at-6-mini-dress/02-front-alternate.webp";
import dinnerThreeQuarter from "@/Assets/web/products/dinner-at-6-mini-dress/03-three-quarter.webp";
import dinnerSide from "@/Assets/web/products/dinner-at-6-mini-dress/04-full-length-side.webp";
import dinnerComposite from "@/Assets/web/products/dinner-at-6-mini-dress/05-studio-composite.webp";
import dinnerBack from "@/Assets/web/products/dinner-at-6-mini-dress/06-lace-up-back.webp";
import dinnerEditorial from "@/Assets/web/products/dinner-at-6-mini-dress/07-editorial-seated.webp";
import petiteFront from "@/Assets/web/products/petite-lumiere-dress/01-front.webp";
import petiteAlternate from "@/Assets/web/products/petite-lumiere-dress/02-front-alternate.webp";
import petiteDetail from "@/Assets/web/products/petite-lumiere-dress/03-lace-and-crystal-detail.webp";
import petiteEditorial from "@/Assets/web/products/petite-lumiere-dress/04-editorial-seated.webp";
import rosesFront from "@/Assets/web/products/roses-and-lace-asymmetrical-dress/01-front.webp";
import rosesDetail from "@/Assets/web/products/roses-and-lace-asymmetrical-dress/02-corset-detail.webp";
import rosesBack from "@/Assets/web/products/roses-and-lace-asymmetrical-dress/03-back.webp";

export type ProductPhoto = { src: string; alt: string };

export type Product = {
  slug: string;
  name: string;
  price: number;
  image: string;
  alt: string;
  category: string;
  description: string;
  details?: string;
  gallery?: ProductPhoto[];
};

export const products: Product[] = [
  {
    slug: "blanche-mini-dress",
    name: "Blanche mini dress",
    price: 50000,
    image: blancheFront,
    alt: blancheBack,
    category: "Dresses",
    description:
      "A white chiffon babydoll mini that nips in at the waist and falls into a soft A-line skirt. Black Chantilly lace frames the waist on both sides.",
    details:
      "The chiffon is semi-sheer. Style the scarf beneath the bust as you like. A thin black ribbon laces across the open back.",
    gallery: [
      {
        src: blancheFront,
        alt: "Blanche mini dress with its white chiffon scarf held out",
      },
      {
        src: blancheBack,
        alt: "Blanche from behind, showing the black ribbon lacing",
      },
      { src: blancheMirror, alt: "Blanche worn beside a gilded mirror" },
      {
        src: blancheDetail,
        alt: "Close view of the scarf and black Chantilly waist lace",
      },
    ],
  },
  {
    slug: "dinner-at-6-mini-dress",
    name: "Dinner at 6 mini dress",
    price: 50000,
    image: dinnerFront,
    alt: dinnerBack,
    category: "Dresses",
    description:
      "A close-fitting mini with a deep sweetheart neckline, layered cap sleeves and ribbon detailing. The sheer tie-front mesh falls to the upper thigh.",
    details: "A duchess-fabric slip is layered under the sheer mesh top.",
    gallery: [
      {
        src: dinnerFront,
        alt: "Dinner at 6 with a dark slip and blush-toned mesh",
      },
      {
        src: dinnerBack,
        alt: "Back view of Dinner at 6, showing ribbon lacing",
      },
      {
        src: dinnerAlternate,
        alt: "Alternate front studio view of Dinner at 6",
      },
      { src: dinnerThreeQuarter, alt: "Three-quarter view of Dinner at 6" },
      { src: dinnerSide, alt: "Full-length side view of Dinner at 6" },
      { src: dinnerComposite, alt: "Three studio views of Dinner at 6" },
      { src: dinnerEditorial, alt: "Dinner at 6 in a seated studio portrait" },
    ],
  },
  {
    slug: "petite-lumiere-dress",
    name: "Petite Lumière dress",
    price: 95000,
    image: petiteFront,
    alt: petiteDetail,
    category: "Dresses",
    description:
      "A fitted ivory mini in floral stretch lace, finished with scattered pear-shaped crystals and larger teardrops at the hem.",
    details:
      "A warm-toned lining sits beneath the floral lace. Pear-shaped crystals dot the lower skirt, with larger teardrops hanging from the hem.",
    gallery: [
      { src: petiteFront, alt: "Front view of Petite Lumière in ivory lace" },
      {
        src: petiteDetail,
        alt: "Close view of the floral lace and crystal hem",
      },
      {
        src: petiteAlternate,
        alt: "Alternate front studio view of Petite Lumière",
      },
      {
        src: petiteEditorial,
        alt: "Petite Lumière in a seated studio portrait",
      },
    ],
  },
  {
    slug: "roses-and-lace-asymmetrical-dress",
    name: "Roses and Lace asymmetrical dress",
    price: 85000,
    image: rosesFront,
    alt: rosesDetail,
    category: "Dresses",
    description:
      "A vintage-inspired corset mini with a fitted, structured bodice and soft pleats that begin at the hips.",
    details:
      "The chiffon is lightweight and semi-sheer in rose pink, with a black lace band at the waist.",
    gallery: [
      {
        src: rosesFront,
        alt: "Roses and Lace with pink pleats and black corset detailing",
      },
      {
        src: rosesDetail,
        alt: "Close view of the corset boning, black lace and chiffon pleats",
      },
      { src: rosesBack, alt: "Back view of Roses and Lace" },
    ],
  },
];

const newArrivalSlugs = [
  "blanche-mini-dress",
  "dinner-at-6-mini-dress",
  "roses-and-lace-asymmetrical-dress",
];

export const newArrivals = products.filter(({ slug }) =>
  newArrivalSlugs.includes(slug),
);

export const formatPrice = (value: number) =>
  `₦${value.toLocaleString("en-NG")}`;
