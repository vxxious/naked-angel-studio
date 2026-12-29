import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import film from "@/Assets/web/editorial/blanche-campaign.mp4";
import still from "@/Assets/web/editorial/blanche-campaign-poster.webp";

const headlineLead = "Romantic by design,";
const headlineFinish = "right down to the ribbon.";

export const campaignHeadline = `${headlineLead} ${headlineFinish}`;

export function CampaignHero() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [motion, setMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setMotion(!preference.matches);
      if (preference.matches) setHasFrame(false);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = section.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry?.isIntersecting ?? false);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (!inView) {
      player.pause();
      return;
    }
    void player.play().catch(() => setHasFrame(false));
  }, [motion, inView]);

  return (
    <section
      ref={section}
      aria-labelledby="home-headline"
      className="studio-campaign relative isolate flex items-end overflow-hidden bg-primary text-primary-foreground"
    >
      <div
        aria-hidden
        className="studio-campaign-media absolute inset-y-0 right-0 -z-20"
      >
        <img
          src={still}
          alt=""
          width={720}
          height={1280}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
        {motion && !failed && (
          <video
            ref={video}
            src={film}
            muted
            loop
            playsInline
            preload="none"
            data-visible={hasFrame || undefined}
            onPlaying={() => setHasFrame(true)}
            onError={() => setFailed(true)}
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 data-[visible=true]:opacity-100"
          />
        )}
      </div>
      <div
        aria-hidden
        className="studio-campaign-shade absolute inset-0 -z-10"
      />
      <div className="editorial-wrap relative pt-8 pb-6 md:pb-10">
        <div>
          <h1 id="home-headline" className="font-studio-serif">
            <span className="block text-[clamp(2.125rem,7.25vw,6rem)] leading-[0.95] tracking-[-0.032em]">
              {headlineLead}
            </span>{" "}
            <span className="mt-1.5 block text-balance font-studio-script text-[clamp(1.875rem,5.6vw,5.25rem)] leading-none text-studio-gold md:ml-[0.25em]">
              {headlineFinish}
            </span>
          </h1>
          <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-primary-foreground md:mt-4 md:text-base">
            Scarf ties, lace-up backs, and sheer layers bring the studio’s
            signature details into focus.
          </p>
          <Link
            to="/shop"
            className="mt-4 inline-flex min-h-11 items-center gap-5 border border-primary-foreground bg-primary-foreground px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-studio-gold focus-visible:outline-primary-foreground md:mt-6 md:px-6"
          >
            Shop Now <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
