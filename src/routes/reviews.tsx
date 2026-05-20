import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, FadeIn } from "@/components/Reveal";
import { Star, Quote, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — What clients say about Shreya Goel" },
      { name: "description", content: "Honest words from founders and brand owners Shreya has worked with across India, the UK, UAE and US." },
      { property: "og:title", content: "Reviews — Shreya Goel" },
      { property: "og:description", content: "5.0 average rating from 50+ clients across 4 countries." },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});

const REVIEWS = [
  {
    name: "Ananya R.",
    role: "Founder, Maison Atelier",
    loc: "Dubai · 🇦🇪",
    text: "Shreya didn&rsquo;t just manage our Instagram — she gave the brand a point of view. Sales calls now mention our content before our product. Genuinely the best money we spend each month.",
  },
  {
    name: "Rohan M.",
    role: "Co-founder, NorthFolk Coffee",
    loc: "Bangalore · 🇮🇳",
    text: "Went from 1.2K to 18K followers in five months, with engagement that actually converts to footfall. Her reel scripts are the cleanest I&rsquo;ve seen.",
  },
  {
    name: "Priya S.",
    role: "Owner, Studio Velvet (PR)",
    loc: "London · 🇬🇧",
    text: "I&rsquo;ve worked with three agencies in London. Shreya, solo, out-thought all of them. Strategy is sharp, content is editorial, reporting is honest.",
  },
  {
    name: "Karan D.",
    role: "Founder, Lumen Skincare",
    loc: "Mumbai · 🇮🇳",
    text: "Our Meta ads finally make money. She rebuilt our funnel from creative to landing page and our CAC dropped by 38% in the first quarter.",
  },
  {
    name: "Sara H.",
    role: "Creative Director, Atelier 21",
    loc: "New York · 🇺🇸",
    text: "She understands quiet luxury better than most New York agencies. Our grid actually looks like our brand now — and the inbound DMs prove it.",
  },
  {
    name: "Vikram J.",
    role: "Hospitality group owner",
    loc: "Delhi · 🇮🇳",
    text: "Three restaurants, one Instagram strategy that finally makes sense. Shreya runs it like an editor — every post earns its place.",
  },
  {
    name: "Meera K.",
    role: "Founder, Indigo & Oak",
    loc: "Pune · 🇮🇳",
    text: "Found her through a friend, signed within a week, never looked back. She moves fast without rushing — rare combination.",
  },
  {
    name: "Hassan A.",
    role: "Founder, Lune Patisserie",
    loc: "Dubai · 🇦🇪",
    text: "Our reels finally feel like us. She gets the tone after one conversation — most agencies took months and still missed.",
  },
  {
    name: "Tanvi S.",
    role: "Personal brand · author",
    loc: "Delhi · 🇮🇳",
    text: "She built my personal brand from scratch. Two book deals later, the inbound is from people who already feel like they know me.",
  },
];

function ReviewsPage() {
  return (
    <div className="bg-background bg-grain pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">Reviews</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-balance">
            Words from the <span className="italic text-primary">people</span> I&rsquo;ve worked with.
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
              <span className="font-display text-2xl text-foreground">5.0</span>
            </div>
            <span>50+ clients · 4 countries · 4 years</span>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [column-fill:_balance]">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 0.1} className="mb-6 break-inside-avoid rounded-md border border-border bg-card p-8 hover-lift">
              <Quote className="h-6 w-6 text-primary" />
              <p
                className="mt-5 font-serif-editorial text-lg leading-relaxed text-foreground/90"
                dangerouslySetInnerHTML={{ __html: r.text }}
              />
              <div className="mt-6 border-t border-border pt-5">
                <p className="font-display text-lg text-foreground">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.role}</p>
                <p className="mt-1 font-italiana text-[0.65rem] uppercase tracking-[0.3em] text-primary">{r.loc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32 md:px-10">
        <Reveal className="rounded-md bg-[color:var(--ink)] p-12 text-[color:var(--bone)] md:p-20">
          <h2 className="font-display text-4xl leading-tight md:text-6xl">
            Want to be the next <span className="italic text-[color:var(--gold)]">five-star</span> review?
          </h2>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground hover:bg-[color:var(--crimson-deep)]">
            Start a project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}