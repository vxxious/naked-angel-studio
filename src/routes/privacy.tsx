import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Naked Angel Studio" },
      {
        name: "description",
        content:
          "How Naked Angel Studio handles personal information and how to exercise your privacy rights.",
      },
      { property: "og:title", content: "Privacy Policy — Naked Angel Studio" },
    ],
  }),
  component: Privacy,
});

const sections = [
  {
    title: "Orders and enquiries",
    body: "When you contact us, we receive the information you choose to send. For orders, this may include your name, contact details, delivery address, selected pieces and measurements. We use these details to answer enquiries and to quote, make and deliver your order or resolve a problem with it. We confirm payment instructions directly with you. This storefront does not collect card details.",
  },
  {
    title: "Your account and shopping bag",
    body: "Supabase handles account registration, sign-in and password recovery. It processes your email address, account details and sign-in information to provide and secure your account. If you choose Google sign-in where available, Google supplies the account information needed to sign you in. Your browser stores your sign-in session and keeps your shopping bag in the current browser session.",
  },
  {
    title: "Emails from the studio",
    body: "We use your email address for collection announcements and studio updates when you opt in. If we direct you to our Wix mailing-list form, Wix collects the address you submit there for us. You can withdraw consent using the unsubscribe link when one is provided or by contacting the studio.",
  },
  {
    title: "Hosting and delivery partners",
    body: "Vercel hosts this site and may process technical information such as IP addresses and requests to operate and secure it. We share the delivery details needed to fulfil your order with couriers and provide customs information where required. Hosting, account and delivery providers may process information outside Nigeria. You can ask us about the providers and safeguards relevant to your information.",
  },
  {
    title: "How long we keep information",
    body: "We keep account details while your account is active, enquiry details as needed to resolve your request, and mailing-list details while you are subscribed. We may retain limited information after that to honour an unsubscribe request, resolve a dispute, keep required order records or meet a legal obligation. Contact us to ask about the retention period for a particular record.",
  },
] as const;

function Privacy() {
  return (
    <section className="editorial-wrap py-12 md:py-20">
      <div className="max-w-2xl">
        <h1 className="font-editorial text-[clamp(3rem,7vw,5rem)] leading-none">
          Privacy Policy
        </h1>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          Naked Angel Studio in Abuja, Nigeria, is responsible for how we use
          personal information when you shop, open an account, or contact us.
        </p>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {sections.map(({ title, body }) => (
            <section key={title} className="py-5">
              <h2 className="font-medium text-foreground">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {body}
              </p>
            </section>
          ))}
          <section className="py-5">
            <h2 className="font-medium text-foreground">Your privacy rights</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              You can ask to access, correct, delete or receive a copy of your
              information. You can also ask us to restrict processing, object to
              certain uses or withdraw your consent. These rights apply subject
              to applicable law.{" "}
              <Link
                to="/contact"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Contact the studio
              </Link>{" "}
              to make a request. We may need to verify your identity. You can
              also complain to the{" "}
              <a
                href="https://ndpc.gov.ng/"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Nigeria Data Protection Commission
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
