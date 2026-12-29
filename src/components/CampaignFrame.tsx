import { useEffect, useRef, type ReactNode } from "react";

export function CampaignFrame({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = frame.current;
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.setAttribute("data-revealed", "");
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      className={`campaign-frame overflow-hidden bg-secondary ${className}`}
    >
      {children}
    </div>
  );
}
