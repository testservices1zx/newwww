import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, Sparkles, Star, Instagram } from "lucide-react";
import shreya from "@/assets/shreya-portrait.jpg";
import silk from "@/assets/texture-silk.jpg";
import sphere from "@/assets/gallery-sphere.jpg";
import workspace from "@/assets/gallery-workspace.jpg";
import flatlay from "@/assets/gallery-flatlay.jpg";
import { Reveal, FadeIn } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shreya Goel — Social Media Manager & Strategist · Delhi" },
      { name: "description", content: "Done-for-you Instagram growth, content, Meta ads & influencer marketing. 50+ brands across India, UK, UAE & USA grown by Shreya Goel." },
      { property: "og:title", content: "Shreya Goel — Social Media Manager & Strategist" },
      { property: "og:description", content: "Marketing that gets talked about. Built for brands ready to lead." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const MARQUEE_WORDS = [
  "Strategy",
  "Content",
  "Reels",
  "Meta Ads",
  "Influencer",
  "SEO Captions",
  "Analytics",
  "Growth",
];

const STATS = [
  { value: "50+", label: "Brands grown" },
  { value: "4", label: "Countries served" },
  { value: "12M+", label: "Organic reach" },
  { value: "3.4×", label: "Avg. engagement lift" },
];

const SERVICES = [
  { n: "01", t: "Social Media Management", d: "End-to-end Instagram ownership — strategy, content, posting, community." },
  { n: "02", t: "Content & Reels", d: "Scroll-stopping feed posts and reels — scripted, shot, edited, published." },
  { n: "03", t: "Meta Ads", d: "Performance ads that don't burn budget — built around your funnel." },
  { n: "04", t: "Influencer Marketing", d: "Sourcing, briefing & managing creators that move the right audience." },
];

function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yPortrait = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div className="overflow-x-hidden bg-background bg-grain">
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[100svh] pt-28 md:pt-36">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-12 md:px-10">
          <FadeIn className="md:col-span-7">
            <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">
              ✦ Delhi · Est. The Internet
            </p>
            <motion.h1
              style={{ y: yTitle }}
              className="mt-8 font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.03em] text-foreground text-balance"
            >
              Marketing that<br />
              <span className="italic text-primary">gets talked</span><br />
              about.
            </motion.h1>
            <p className="mt-8 max-w-xl font-serif-editorial text-xl leading-relaxed text-foreground/75 md:text-2xl">
              I&rsquo;m Shreya — a Delhi-based social media strategist building the kind of Instagram presence that turns scrollers into clients. For brands ready to <em className="text-primary">lead</em>, not follow.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-all hover:bg-[color:var(--crimson-deep)]">
                Book a discovery call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/80 underline-offset-4 hover:underline">
                See services
              </Link>
            </div>

            <div className="mt-14 flex items-center gap-6 text-xs text-muted-foreground">
              <div className="flex -space-x-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <span><strong className="text-foreground">5.0</strong> · 50+ clients across 🇮🇳 🇬🇧 🇦🇪 🇺🇸</span>
            </div>
          </FadeIn>

          <motion.div style={{ y: yPortrait }} className="relative md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--crimson)] via-[color:var(--crimson-deep)] to-[color:var(--ink)]" />
              <img
                src={shreya}
                alt="Shreya Goel, social media strategist"
                className="absolute inset-0 h-full w-full object-cover object-top mix-blend-luminosity opacity-[0.96]"
              />
              <img
                src={shreya}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover object-top opacity-90"
                style={{ maskImage: "linear-gradient(180deg, transparent 0%, black 25%, black 100%)", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 25%, black 100%)" }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-italiana text-[0.65rem] uppercase tracking-[0.4em] text-[color:var(--bone)]/85">@social.shreyaa</p>
                <p className="mt-2 font-display text-2xl text-[color:var(--bone)]">Shreya Goel</p>
                <p className="text-xs text-[color:var(--bone)]/75">Social Media Manager · Strategist</p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-6 top-10 hidden rounded-full border border-border bg-card/95 px-5 py-3 shadow-xl backdrop-blur md:block"
            >
              <p className="font-italiana text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">Now booking</p>
              <p className="font-display text-sm text-foreground">Q3 — 3 spots left</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.6 }}
              className="absolute -right-4 bottom-10 hidden rotate-3 rounded-md bg-[color:var(--ink)] px-5 py-4 text-[color:var(--bone)] shadow-2xl md:block"
            >
              <Sparkles className="h-4 w-4 text-[color:var(--gold)]" />
              <p className="mt-2 font-display text-xl leading-tight">+312%<br />reach in 30 days</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="mt-32 overflow-hidden border-y border-border bg-[color:var(--ink)] py-8 text-[color:var(--bone)]">
        <div className="flex w-max marquee gap-12 whitespace-nowrap">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-4xl italic md:text-6xl">
              {w}
              <span className="text-[color:var(--crimson)]">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <Reveal>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">By the numbers</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">
            Quiet luxury energy.<br />
            <span className="italic text-primary">Loud</span> performance results.
          </h2>
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-12 md:grid-cols-4 md:gap-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="border-l border-border pl-6 first:border-l-0 first:pl-0 md:pl-8">
              <p className="font-display text-5xl text-primary md:text-7xl">{s.value}</p>
              <p className="mt-3 font-italiana text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative overflow-hidden bg-[color:var(--cream)] py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <Reveal>
              <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">The full suite</p>
              <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] md:text-7xl">
                One studio. <span className="italic text-primary">Every</span> lever.
              </h2>
            </Reveal>
            <Link to="/services" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-foreground hover:text-primary">
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} className="group relative bg-background p-10 transition-colors hover:bg-card md:p-14">
                <div className="flex items-start justify-between">
                  <span className="font-italiana text-xs uppercase tracking-[0.4em] text-primary">{s.n}</span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <h3 className="mt-10 font-display text-3xl text-foreground md:text-4xl">{s.t}</h3>
                <p className="mt-4 max-w-md text-base text-muted-foreground">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-44">
        <div className="grid grid-cols-12 gap-8">
          <Reveal className="relative col-span-12 md:col-span-6">
            <img src={workspace} alt="Editorial workspace flatlay" loading="lazy" className="aspect-[4/5] w-full rounded-md object-cover" />
            <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 rotate-6 rounded-full bg-primary md:flex">
              <span className="m-auto font-italiana text-xs uppercase tracking-[0.3em] text-primary-foreground">Est.<br/>2021</span>
            </div>
          </Reveal>

          <div className="col-span-12 flex flex-col justify-center md:col-span-6 md:pl-10">
            <Reveal>
              <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">About the studio</p>
              <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
                A one-woman studio.<br />
                <span className="italic text-primary">Agency-grade</span> output.
              </h2>
              <p className="mt-8 font-serif-editorial text-xl leading-relaxed text-foreground/80">
                I built social.shreyaa because brands deserve sharper strategy than recycled templates and reels-of-the-week. Every account I take on is treated like an editorial — point of view, pacing, polish.
              </p>
              <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary hover:underline">
                The full story <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CASE / GALLERY TEASE */}
      <section className="relative overflow-hidden bg-[color:var(--ink)] py-28 text-[color:var(--bone)] md:py-36">
        <img src={silk} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="font-italiana text-xs uppercase tracking-[0.45em] text-[color:var(--bone)]/60">Selected work</p>
            <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">
              Built for brands ready to <span className="italic text-[color:var(--gold)]">lead</span>.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              { img: sphere, title: "D2C Beauty · Mumbai", metric: "0 → 28K followers in 5 months" },
              { img: flatlay, title: "Luxury Decor · Dubai", metric: "+412% reel reach, Q1 → Q2" },
              { img: workspace, title: "Fintech founder · London", metric: "62 inbound leads in 30 days" },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1} className="group">
                <div className="overflow-hidden rounded-md">
                  <img src={c.img} alt={c.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
                <p className="mt-5 font-italiana text-[0.7rem] uppercase tracking-[0.35em] text-[color:var(--gold)]">{c.title}</p>
                <p className="mt-2 font-display text-2xl">{c.metric}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--bone)] hover:text-[color:var(--gold)]">
              Open the gallery <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIAL PULL QUOTE */}
      <section className="mx-auto max-w-5xl px-6 py-32 text-center md:px-10 md:py-44">
        <Reveal>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">What clients say</p>
          <blockquote className="mt-10 font-display text-3xl italic leading-[1.15] text-foreground md:text-5xl">
            &ldquo;Shreya didn&rsquo;t just manage our Instagram — she gave the brand a <span className="text-primary">point of view</span>. Sales calls now mention our content before our product.&rdquo;
          </blockquote>
          <p className="mt-10 font-italiana text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Ananya R. · Founder, Maison Atelier (Dubai)
          </p>
          <Link to="/reviews" className="mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary hover:underline">
            Read all reviews <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-32 md:px-10">
        <Reveal className="relative overflow-hidden rounded-md bg-primary p-12 text-primary-foreground md:p-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[color:var(--crimson-deep)] opacity-60 blur-3xl" />
          <div className="relative grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <p className="font-italiana text-xs uppercase tracking-[0.45em] text-primary-foreground/70">Now booking · Q3</p>
              <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
                Your brand deserves a <span className="italic">moment</span>.
              </h2>
              <p className="mt-6 max-w-xl text-primary-foreground/85">
                Packages from ₹17,000/month. International clients quoted in USD/GBP/AED.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Link to="/contact" className="inline-flex items-center gap-3 rounded-full bg-[color:var(--bone)] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink)] transition hover:bg-[color:var(--gold)]">
                <Instagram className="h-4 w-4" /> Let&rsquo;s talk
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
