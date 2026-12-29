import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import instagramMark from "@/Assets/icons/instagram.svg";
import tiktokMark from "@/Assets/icons/tiktok.svg";
import xMark from "@/Assets/icons/x.svg";
import { useCart } from "@/components/cart";
import { formatPrice } from "@/data/products";
import { studioEmail, studioSocials } from "@/data/studio";

const socialLinks = [
  { label: "Instagram", href: studioSocials.instagram, icon: instagramMark },
  { label: "TikTok", href: studioSocials.tiktok, icon: tiktokMark },
  { label: "X (Twitter)", href: studioSocials.x, icon: xMark },
];

const rowClass =
  "grid min-h-14 grid-cols-[1.125rem_minmax(0,1fr)_1rem] items-center gap-3 px-3 py-3 text-sm font-medium underline-offset-4 transition-colors hover:bg-secondary focus-visible:bg-secondary";

export const Route = createFileRoute("/contact")({
  validateSearch: (search): { order?: boolean } =>
    search["order"] === true ? { order: true } : {},
  head: () => ({
    meta: [
      { title: "Contact — Naked Angel Studio" },
      {
        name: "description",
        content: "Contact Naked Angel Studio in Abuja for orders and sizing.",
      },
      { property: "og:title", content: "Contact — Naked Angel Studio" },
      {
        property: "og:description",
        content: "Contact Naked Angel Studio in Abuja.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { order } = Route.useSearch();
  const { lines, subtotal } = useCart();
  const requestingOrder = order === true && lines.length > 0;
  const orderMessage = requestingOrder
    ? [
        "Hello Naked Angel Studio,",
        "",
        "I would like to request the following pieces:",
        ...lines.map(
          ({ product, qty }) =>
            `- ${product.name} × ${qty}: ${formatPrice(product.price * qty)}`,
        ),
        "",
        `Subtotal: ${formatPrice(subtotal)}`,
        "Preferred size(s):",
        "Delivery city:",
        "",
        "Please confirm availability, delivery costs and payment details.",
      ].join("\r\n")
    : "";
  const emailHref = requestingOrder
    ? `mailto:${studioEmail}?subject=Naked%20Angel%20Studio%20order%20request&body=${encodeURIComponent(orderMessage)}`
    : `mailto:${studioEmail}`;

  return (
    <section className="editorial-wrap py-12 md:py-20">
      <div className="max-w-xl">
        <h1 className="font-editorial text-6xl leading-none md:text-7xl">
          Contact the studio
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
          {requestingOrder
            ? "Select Email to open an order draft. Add your preferred sizes and delivery city, and we’ll confirm availability, shipping and payment details."
            : "For sizing, orders, or delivery questions, get in touch with our studio in Abuja, Nigeria. If you’ve already ordered, include your order number."}
        </p>
        <ul
          aria-label="Contact channels"
          className="mt-7 divide-y divide-border border-y border-border"
        >
          {socialLinks.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={rowClass}
              >
                <img src={icon} alt="" width={18} height={18} />
                {label}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </li>
          ))}
          <li>
            <a href={emailHref} className={rowClass}>
              <Mail size={18} aria-hidden />
              {requestingOrder ? "Email your order request" : "Email"}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
