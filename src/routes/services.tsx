import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, FadeIn } from "@/components/Reveal";
import { ArrowUpRight, Check } from "lucide-react";

import imgSmm from "@/assets/service-smm.jpg";
import imgContent from "@/assets/service-content.jpg";
import imgStrategy from "@/assets/service-strategy.jpg";
import imgAds from "@/assets/service-ads.jpg";
import imgInfluencer from "@/assets/service-influencer.jpg";
import imgSeo from "@/assets/service-seo.jpg";
import imgAudit from "@/assets/service-audit.jpg";
import imgGmb from "@/assets/service-gmb.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Pricing — Shreya Goel · Social Media Studio" },
      { name: "description", content: "Full-suite social media management, content creation, Meta ads, influencer marketing and SEO captions. Packages from ₹17,000/month." },
      { property: "og:title", content: "Services & Pricing — Shreya Goel" },
      { property: "og:description", content: "Done-for-you Instagram growth. Packages from ₹17,000/month." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const SERVICES = [
  { n: "01", t: "Social Media Management", d: "End-to-end ownership of your Instagram — strategy, calendar, posting, community management, monthly reports.", img: imgSmm },
  { n: "02", t: "Content Creation", d: "Feed posts, carousels and reels — scripted, designed, edited and scheduled in your brand voice.", img: imgContent },
  { n: "03", t: "Custom Strategy Development", d: "A positioning + content system tailored to your audience, offer and growth stage. Delivered as a working playbook.", img: imgStrategy },
  { n: "04", t: "Meta Ads", d: "Instagram & Facebook ads built around your funnel. Creative + targeting + reporting handled in-house.", img: imgAds },
  { n: "05", t: "Influencer Marketing", d: "Sourcing the right creators, briefing them properly, and managing the campaign end to end.", img: imgInfluencer },
  { n: "06", t: "SEO Captions & Keywords", d: "Captions that don't just sound good — they get found. Built around how your audience actually searches.", img: imgSeo },
  { n: "07", t: "Instagram Account Audit", d: "A deep-dive on your current page — what's leaking trust, what's killing reach, exactly what to fix.", img: imgAudit },
  { n: "08", t: "Google My Business", d: "GMB optimisation, posts and reviews — for local brands that should be the first result in their city.", img: imgGmb },
];

const PACKAGES = [
  {
    name: "The Essentials",
    price: "₹17,000",
    cadence: "/month",
    tag: "Most popular",
    desc: "The signature SMM package — everything a growing brand needs on Instagram.",
    bullets: [
      "Instagram account audit",
      "Content strategy + monthly calendar",
      "12 feed posts",
      "6 reels (scripted + edited)",
      "SEO-optimised captions",
      "12 stories",
      "Page optimisation (bio + highlights)",
      "Scheduling + posting",
      "Monthly performance report",
    ],
  },
  {
    name: "The Studio",
    price: "On request",
    cadence: "",
    tag: "Growth brands",
    desc: "Essentials + Meta ads + influencer campaigns + weekly strategy calls.",
    bullets: [
      "Everything in The Essentials",
      "Meta ads (₹50K–₹3L ad spend managed)",
      "Influencer sourcing & management",
      "Weekly strategy calls",
      "Custom analytics dashboard",
      "Priority response (24h)",
      "Quarterly creative refresh",
    ],
  },
  {
    name: "The Audit",
    price: "₹6,000",
    cadence: "one-off",
    tag: "Quick fix",
    desc: "A 1-hour deep-dive + Loom + written 14-day action plan. No retainer required.",
    bullets: [
      "Full account audit (Loom + doc)",
      "Competitor analysis",
      "14-day action plan",
      "Caption + hashtag system",
      "One 45-min strategy call",
    ],
  },
];

function ServicesPage() {
  return (
    <div className="bg-background bg-grain pt-32 md:pt-40">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">Services & Pricing</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-balance">
            Every lever a modern brand <span className="italic text-primary">needs</span>.
          </h1>
          <p className="mt-8 max-w-2xl font-serif-editorial text-xl leading-relaxed text-foreground/80">
            Strategy, content, ads, influencer. Pick a package or build your own — clients are quoted in INR, USD, GBP and AED.
          </p>
        </FadeIn>
      </section>

      {/* SERVICE GRID */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={(i % 4) * 0.06} className="group flex flex-col bg-background transition-colors hover:bg-card">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.t}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <span className="font-italiana text-xs uppercase tracking-[0.4em] text-primary">{s.n}</span>
                <h3 className="mt-6 font-display text-2xl leading-tight md:text-3xl">{s.t}</h3>
                <p className="mt-4 text-sm text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="relative overflow-hidden bg-[color:var(--cream)] py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">Packages</p>
            <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">
              Pricing that <span className="italic text-primary">tells the truth</span>.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((p, i) => {
              const highlighted = i === 0;
              return (
                <Reveal
                  key={p.name}
                  delay={i * 0.1}
                  className={`relative flex flex-col rounded-md border p-8 md:p-10 ${
                    highlighted
                      ? "border-primary bg-[color:var(--ink)] text-[color:var(--bone)] shadow-2xl"
                      : "border-border bg-background"
                  }`}
                >
                  <span
                    className={`font-italiana text-[0.65rem] uppercase tracking-[0.35em] ${
                      highlighted ? "text-[color:var(--gold)]" : "text-primary"
                    }`}
                  >
                    {p.tag}
                  </span>
                  <h3 className={`mt-4 font-display text-3xl ${highlighted ? "text-[color:var(--bone)]" : "text-foreground"}`}>
                    {p.name}
                  </h3>
                  <p className={`mt-6 font-display text-5xl ${highlighted ? "text-[color:var(--bone)]" : "text-foreground"}`}>
                    {p.price}
                    <span className={`ml-1 text-base font-sans ${highlighted ? "text-[color:var(--bone)]/60" : "text-muted-foreground"}`}>
                      {p.cadence}
                    </span>
                  </p>
                  <p className={`mt-4 text-sm ${highlighted ? "text-[color:var(--bone)]/75" : "text-muted-foreground"}`}>
                    {p.desc}
                  </p>

                  <ul className="mt-8 space-y-3 text-sm">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${highlighted ? "text-[color:var(--gold)]" : "text-primary"}`} />
                        <span className={highlighted ? "text-[color:var(--bone)]/90" : "text-foreground/85"}>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={`mt-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition ${
                      highlighted
                        ? "bg-[color:var(--bone)] text-[color:var(--ink)] hover:bg-[color:var(--gold)]"
                        : "bg-primary text-primary-foreground hover:bg-[color:var(--crimson-deep)]"
                    }`}
                  >
                    Enquire <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12 text-center">
            <p className="font-serif-editorial text-lg italic text-muted-foreground">
              Need something custom? Half my work is. <Link to="/contact" className="text-primary underline-offset-4 hover:underline">Tell me what you&rsquo;re building.</Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <Reveal>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">The process</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">
            Four weeks. <span className="italic text-primary">From quiet to talked-about.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-4">
          {[
            { n: "Week 1", t: "Audit & positioning", d: "We map your audience, voice, offer and competitors. You get a written strategy doc." },
            { n: "Week 2", t: "Content system", d: "Pillars, formats and a 30-day calendar. I write captions, you approve in one go." },
            { n: "Week 3", t: "Launch", d: "First reels and posts go live. We optimise mid-week based on early signal." },
            { n: "Week 4", t: "Report & iterate", d: "Live dashboard + written read-out. Next month&rsquo;s plan locked." },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="border-t border-border pt-8">
              <span className="font-italiana text-xs uppercase tracking-[0.4em] text-primary">{s.n}</span>
              <h3 className="mt-4 font-display text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}