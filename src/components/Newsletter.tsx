import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, LoaderCircle, Mail } from "lucide-react";
import { studioMailingListUrl } from "@/data/studio";

const signupEndpoint = import.meta.env["VITE_NEWSLETTER_ENDPOINT"] as
  string | undefined;

export function Newsletter() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error" | "hosted"
  >("idle");

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!email) return;
    if (!signupEndpoint) {
      setStatus("hosted");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(signupEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error("Signup failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      aria-labelledby="newsletter-title"
      className="border-t border-border bg-secondary"
    >
      <div className="editorial-wrap grid items-center gap-6 py-9 md:grid-cols-2 md:gap-12 md:py-14 lg:gap-20">
        <div>
          <h2
            id="newsletter-title"
            className="font-studio-serif text-[clamp(2.3rem,4.1vw,3.7rem)] leading-none text-primary"
          >
            Letters from the studio
          </h2>
          <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
            Join the Naked Angel Studio mailing list for new collections,
            release announcements, and updates from the studio.
          </p>
        </div>
        <form method="post" onSubmit={subscribe}>
          <label
            htmlFor="newsletter-email"
            className="mb-2 block text-sm font-semibold"
          >
            Email address
          </label>
          <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] md:max-lg:grid-cols-1">
            <div className="relative">
              <Mail
                size={18}
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                disabled={status === "sending"}
                aria-describedby="newsletter-consent"
                className="h-12 w-full min-w-0 border border-muted-foreground/75 bg-background pr-3.5 pl-11 text-base placeholder:text-muted-foreground"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="editorial-button min-h-12 gap-3 disabled:opacity-60"
            >
              {status === "sending" ? "Subscribing…" : "Subscribe"}
              {status === "sending" ? (
                <LoaderCircle
                  size={16}
                  aria-hidden
                  className="motion-safe:animate-spin"
                />
              ) : (
                <ArrowRight size={16} aria-hidden />
              )}
            </button>
          </div>
          <p
            id="newsletter-consent"
            className="mt-3 text-xs leading-relaxed text-muted-foreground"
          >
            {signupEndpoint
              ? "By subscribing, you agree to receive emails from the studio. "
              : "You’ll finish signing up on the studio’s mailing-list page. "}
            Read our{" "}
            <Link
              to="/privacy"
              className="text-foreground underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div aria-live="polite">
            {status === "success" && (
              <p className="mt-3 text-sm font-medium">
                Thanks. Your signup was received.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-sm text-destructive">
                We couldn’t subscribe you right now. Try again or use the
                studio’s mailing list below.
              </p>
            )}
            {(status === "hosted" || status === "error") && (
              <a
                href={studioMailingListUrl}
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
              >
                Finish signup on the studio site{" "}
                <ArrowUpRight size={15} aria-hidden />
              </a>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
