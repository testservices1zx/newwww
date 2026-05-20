import { createFileRoute } from "@tanstack/react-router";
import { Reveal, FadeIn } from "@/components/Reveal";
import { useState } from "react";
import { Instagram, Mail, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Work with Shreya Goel · Delhi" },
      { name: "description", content: "Tell Shreya about your brand. New project enquiries, audits and collaborations — answered within 24 hours." },
      { property: "og:title", content: "Contact Shreya Goel" },
      { property: "og:description", content: "Start a project, book an audit, or just say hi." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-background bg-grain pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">Contact</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-balance">
            Tell me about <span className="italic text-primary">your brand</span>.
          </h1>
          <p className="mt-8 max-w-2xl font-serif-editorial text-xl leading-relaxed text-foreground/80">
            New project enquiries, audits, collaborations or just a hello — answered within 24 hours, usually faster.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="font-italiana text-xs uppercase tracking-[0.4em] text-primary">Direct lines</p>
            <ul className="mt-8 space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-display text-xl">hello@socialshreyaa.com</p>
                  <p className="text-sm text-muted-foreground">Best for project enquiries</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Instagram className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-display text-xl">@social.shreyaa</p>
                  <p className="text-sm text-muted-foreground">DMs open · I read everything</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-display text-xl">New Delhi, India</p>
                  <p className="text-sm text-muted-foreground">Working with 🇮🇳 🇬🇧 🇦🇪 🇺🇸 brands</p>
                </div>
              </li>
            </ul>

            <div className="mt-12 rounded-md border border-border bg-card p-6">
              <p className="font-italiana text-[0.65rem] uppercase tracking-[0.35em] text-primary">Now booking</p>
              <p className="mt-3 font-display text-2xl">Q3 — 3 spots left</p>
              <p className="mt-2 text-sm text-muted-foreground">Most projects start within 2 weeks of the call.</p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={0.1}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-md border border-border bg-card p-8 md:p-12"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <Field id="name" label="Your name" placeholder="Shreya G." />
                <Field id="email" label="Email" type="email" placeholder="you@brand.com" />
                <Field id="brand" label="Brand / company" placeholder="Maison Atelier" />
                <Field id="budget" label="Monthly budget (USD/INR)" placeholder="₹17K+ / $500+" />
              </div>
              <div className="mt-6">
                <label className="font-italiana text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground" htmlFor="message">
                  Tell me about your brand
                </label>
                <textarea
                  id="message"
                  rows={6}
                  required
                  placeholder="What are you building, and where do you want to be in 6 months?"
                  className="mt-3 w-full rounded-md border border-border bg-background px-5 py-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground transition hover:bg-[color:var(--crimson-deep)]"
              >
                {sent ? "Sent — talk soon ✦" : (<><Send className="h-4 w-4" /> Send enquiry</>)}
              </button>
              <p className="mt-4 text-xs text-muted-foreground">
                By sending you agree to be contacted about your enquiry. No newsletters, no spam.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function Field({ id, label, type = "text", placeholder }: { id: string; label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="font-italiana text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground" htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="mt-3 w-full rounded-md border border-border bg-background px-5 py-3.5 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
      />
    </div>
  );
}