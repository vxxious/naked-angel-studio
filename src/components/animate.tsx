import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** Scroll-triggered fade/slide-in. Subtle, plays once. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** A calm fashion-film entrance and scroll drift for full-bleed moments. */
export function HeroMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const image = el.querySelector<HTMLElement>("[data-hero-image]");
    const copy = el.querySelector<HTMLElement>("[data-hero-copy]");
    const ctx = gsap.context(() => {
      if (image) {
        gsap.fromTo(
          image,
          { scale: 1.08 },
          { scale: 1, duration: 1.8, ease: "power3.out", delay: 0.1 },
        );
        gsap.to(image, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      }
      if (copy) {
        gsap.fromTo(
          copy,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.35 },
        );
        gsap.to(copy, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Word-by-word masked text reveal on scroll — the editorial "text trigger" effect. */
export function SplitWords({
  text,
  className,
  stagger = 0.035,
}: {
  text: string;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = el.querySelectorAll("[data-word]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1,
          ease: "power4.out",
          stagger,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [text, stagger]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom">
          <span data-word className="inline-block will-change-transform">
            {w}
            {i < text.split(" ").length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Editorial image reveal: slight scale + mask wipe on scroll. */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  width,
  height,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
}) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !src || prefersReducedMotion()) return;
    const img = el.querySelector("img");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(6% 4% 6% 4%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      }
    }, el);
    return () => ctx.revert();
  }, [src]);

  return (
    <div ref={wrap} className={className} style={{ overflow: "hidden" }}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          width={width}
          height={height}
          className={`${imgClassName ?? ""} will-change-transform`}
        />
      ) : (
        <div
          aria-hidden
          className={`${imgClassName ?? ""} bg-secondary`}
          style={{ aspectRatio: width && height ? `${width} / ${height}` : "4 / 5" }}
        />
      )}
    </div>
  );
}
