import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import googleMark from "@/Assets/icons/google.png";
import { editorialImages } from "@/data/editorial-images";
import { getCustomerAuth, isGoogleSignInEnabled } from "@/lib/customer-auth";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account — Naked Angels" },
      {
        name: "description",
        content: "Sign in or create your Naked Angel Studio account.",
      },
    ],
  }),
  component: Account,
});

const fieldClass =
  "h-12 w-full border border-muted-foreground/70 bg-background px-3.5 text-base text-foreground transition-colors hover:border-muted-foreground";

function Account() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState<"email" | "google" | "signout" | null>(
    null,
  );
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const auth = getCustomerAuth();
    if (!auth) {
      setReady(true);
      return;
    }
    setConfigured(true);
    let active = true;
    const { data } = auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(session?.user ?? null);
      setReady(true);
    });
    void auth.initialize().then(({ error }) => {
      if (active && error) {
        setError("We couldn’t complete your sign-in. Please try again.");
        setReady(true);
      }
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  function changeMode() {
    setSignup(!signup);
    setShowPassword(false);
    setNotice("");
    setError("");
  }

  async function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const auth = getCustomerAuth();
    if (!auth || pending) return;
    const form = event.currentTarget;
    const password = String(new FormData(form).get("password") ?? "");
    const address = email.trim();
    setPending("email");
    setNotice("");
    setError("");
    try {
      if (signup) {
        const { data, error } = await auth.signUp({
          email: address,
          password,
          options: {
            emailRedirectTo: new URL("/account", window.location.origin).href,
          },
        });
        if (error) throw error;
        form.reset();
        if (!data.session) {
          setNotice(
            "Check your email for a confirmation link, then come back to sign in.",
          );
          setSignup(false);
          setShowPassword(false);
        }
      } else {
        const { error } = await auth.signInWithPassword({
          email: address,
          password,
        });
        if (error?.code === "invalid_credentials") {
          setError(
            "That email and password don’t match. Check them and try again.",
          );
        } else if (error?.code === "email_not_confirmed") {
          setError("Confirm your email address before signing in.");
        } else if (error) {
          throw error;
        }
      }
    } catch {
      setError(
        signup
          ? "We couldn’t create your account. Please try again."
          : "We couldn’t sign you in. Please try again.",
      );
    } finally {
      setPending(null);
    }
  }

  async function signInWithGoogle() {
    const auth = getCustomerAuth();
    if (!auth || pending) return;
    setPending("google");
    setError("");
    setNotice("");
    try {
      if (!(await isGoogleSignInEnabled())) {
        setError(
          "Google sign-in is currently unavailable. You can continue with email.",
        );
        setPending(null);
        return;
      }
      const { error } = await auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: new URL("/account", window.location.origin).href,
        },
      });
      if (error) throw error;
    } catch {
      setError(
        "We couldn’t open Google sign-in. Try again or continue with email.",
      );
      setPending(null);
    }
  }

  async function signOut() {
    const auth = getCustomerAuth();
    if (!auth || pending) return;
    setPending("signout");
    setError("");
    try {
      const { error } = await auth.signOut({ scope: "local" });
      if (error) throw error;
      setSignup(false);
      setEmail("");
      setShowPassword(false);
      setNotice("");
    } catch {
      setError("We couldn’t sign you out. Please try again.");
    } finally {
      setPending(null);
    }
  }

  return (
    <section className="editorial-wrap grid items-center gap-10 py-10 md:grid-cols-2 md:py-14 lg:gap-[8vw]">
      <figure className="hidden md:block">
        <div className="aspect-[4/5] overflow-hidden bg-secondary lg:aspect-[5/6]">
          <img
            src={editorialImages.blanche.src}
            alt={editorialImages.blanche.alt}
            width={810}
            height={1440}
            className="size-full object-cover object-[50%_38%]"
          />
        </div>
        <figcaption className="mt-2.5 text-xs text-muted-foreground">
          Blanche
        </figcaption>
      </figure>

      <div className="mx-auto w-full max-w-[27rem]">
        <h1 className="font-editorial text-[clamp(2.4rem,5vw,3.75rem)] leading-none">
          {user ? "Your account" : signup ? "Create an account" : "Sign in"}
        </h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {user ? (
            <>
              Signed in as{" "}
              <span className="font-medium break-all text-foreground">
                {user.email}
              </span>
              .
            </>
          ) : signup ? (
            "We’ll email you a link to confirm your address."
          ) : (
            "Welcome back to Naked Angel Studio."
          )}
        </p>

        {error && (
          <p
            role="alert"
            className="mt-5 border border-destructive px-3.5 py-2.5 text-sm text-destructive"
          >
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="mt-5 bg-secondary px-3.5 py-2.5 text-sm">
            {notice}
          </p>
        )}

        {user ? (
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link to="/shop" className="editorial-button gap-2">
              Shop all dresses <ArrowRight size={16} aria-hidden />
            </Link>
            <button
              type="button"
              onClick={signOut}
              disabled={!!pending}
              className="min-h-11 text-sm font-medium underline underline-offset-4 disabled:opacity-60"
            >
              {pending === "signout" ? "Signing out…" : "Sign out"}
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={signInWithGoogle}
              disabled={!configured || !!pending}
              className="mt-6 flex min-h-12 w-full items-center justify-center gap-3 border border-[#747775] bg-white px-3 py-2 text-sm font-semibold text-[#1f1f1f] transition-colors hover:bg-[#f6f8fc] disabled:opacity-60"
            >
              {pending === "google" ? (
                <Spinner />
              ) : (
                <img src={googleMark} alt="" width={18} height={18} />
              )}
              {pending === "google"
                ? "Connecting to Google…"
                : "Continue with Google"}
            </button>

            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
              or use email
            </div>

            <form method="post" onSubmit={submitEmail}>
              <fieldset
                disabled={!configured || !!pending}
                className="min-w-0 space-y-4 disabled:opacity-60"
              >
                <div>
                  <label
                    htmlFor="account-email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Email address
                  </label>
                  <input
                    id="account-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="account-password"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      key={String(signup)}
                      id="account-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={
                        signup ? "new-password" : "current-password"
                      }
                      minLength={signup ? 8 : undefined}
                      aria-describedby={
                        signup ? "password-requirement" : undefined
                      }
                      required
                      className={`${fieldClass} pr-12`}
                    />
                    <button
                      type="button"
                      aria-label="Show password"
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff size={18} aria-hidden />
                      ) : (
                        <Eye size={18} aria-hidden />
                      )}
                    </button>
                  </div>
                  {signup && (
                    <p
                      id="password-requirement"
                      className="mt-1.5 text-xs text-muted-foreground"
                    >
                      Use at least 8 characters.
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="editorial-button w-full justify-between gap-3"
                >
                  {pending === "email"
                    ? signup
                      ? "Creating account…"
                      : "Signing in…"
                    : signup
                      ? "Create account"
                      : "Sign in"}
                  {pending === "email" ? (
                    <Spinner />
                  ) : (
                    <ArrowRight size={16} aria-hidden />
                  )}
                </button>
              </fieldset>
            </form>

            {!configured && (
              <p role="status" className="mt-4 text-sm text-muted-foreground">
                {ready
                  ? "Account services are currently unavailable."
                  : "Checking account services…"}
              </p>
            )}
            <p className="mt-5 flex flex-wrap items-center gap-x-2 border-t border-border pt-2 text-sm">
              <span className="text-muted-foreground">
                {signup
                  ? "Already have an account?"
                  : "New to Naked Angel Studio?"}
              </span>
              <button
                type="button"
                disabled={!!pending}
                onClick={changeMode}
                className="min-h-11 font-semibold underline underline-offset-4 disabled:opacity-60"
              >
                {signup ? "Sign in" : "Create an account"}
              </button>
            </p>
          </>
        )}

        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Need help?{" "}
          <Link to="/contact" className="underline underline-offset-4">
            Contact the studio
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function Spinner() {
  return (
    <LoaderCircle size={16} aria-hidden className="motion-safe:animate-spin" />
  );
}
