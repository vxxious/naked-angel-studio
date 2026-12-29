import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import studioMark from "@/Assets/web/editorial/official-wix-brand-mark.webp";

export function PageLoadingIndicator() {
  const isLoading = useRouterState({ select: (state) => state.isLoading });
  const [hydrated, setHydrated] = useState(false);
  const [showNavigation, setShowNavigation] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setTimeout(() => setShowNavigation(true), 180);
    return () => {
      window.clearTimeout(timer);
      setShowNavigation(false);
    };
  }, [isLoading]);

  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {(!hydrated || (isLoading && showNavigation)) && (
        <div
          data-initial-loading={!hydrated || undefined}
          className="studio-page-loading pointer-events-none fixed inset-0 z-[60] grid place-items-center"
        >
          <div aria-hidden className="relative grid size-16 place-items-center">
            <span className="absolute inset-0 rounded-full border-2 border-studio-gold/35 border-t-studio-gold border-r-studio-gold drop-shadow-[0_1px_1px_oklch(0.12_0.03_28_/_0.85)] motion-safe:animate-spin" />
            <img
              src={studioMark}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
            />
          </div>
          <span className="sr-only">Loading page…</span>
        </div>
      )}
    </div>
  );
}
