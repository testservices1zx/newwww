import { createFileRoute, Link } from "@tanstack/react-router";
import shreya from "@/assets/shreya-portrait.jpg";
import flatlay from "@/assets/gallery-flatlay.jpg";
import sphere from "@/assets/gallery-sphere.jpg";
import { Reveal, FadeIn } from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Shreya Goel · Delhi Social Media Strategist" },
      { name: "description", content: "Meet Shreya Goel — Delhi-based social media manager building luxury-grade Instagram presences for 50+ brands across 4 countries." },
      { property: "og:title", content: "About Shreya Goel — Social Media Strategist" },
      { property: "og:description", content: "A one-woman studio with agency-grade craft. The story, the philosophy, the process." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  { n: "01", t: "Strategy before pixels", d: "Every grid post is downstream of a positioning decision. No exceptions." },
  { n: "02", t: "Editorial-grade craft", d: "Copy is written. Carousels are designed. Reels are scripted. Nothing is templated." },
  { n: "03", t: "Numbers in the open", d: "You get a real monthly report — what worked, what didn't, what we test next." },
  { n: "04", t: "Small roster, full attention", d: "I cap clients on purpose. Your account is a chapter, not a row in a spreadsheet." },
];

const TIMELINE = [
  { y: "2021", t: "Took on my first paid client — a Delhi café." },
  { y: "2022", t: "Scaled to 12 brands, started building the @social.shreyaa playbook in public." },
  { y: "2023", t: "First international client (Dubai). Crossed 25 brands managed." },
  { y: "2024", t: "Reached 50+ clients across 🇮🇳 🇬🇧 🇦🇪 🇺🇸 — full studio offering." },
];

function AboutPage() {
  return (
    <div className="bg-background bg-grain pt-32 md:pt-40">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">About — Shreya Goel</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-balance">
            The studio behind <span className="italic text-primary">scroll-stopping</span> brands.
          </h1>
        </FadeIn>

        <div className="mt-20 grid grid-cols-12 gap-8">
          <Reveal className="col-span-12 md:col-span-7">
            <div className="overflow-hidden rounded-md">
              <img src={shreya} alt="Portrait of Shreya Goel" className="aspect-[4/5] w-full object-cover object-top" />
            </div>
          </Reveal>
          <Reveal className="col-span-12 md:col-span-5 md:pl-6">
            <p className="font-italiana text-xs uppercase tracking-[0.4em] text-primary">Hi, I&rsquo;m Shreya</p>
            <p className="mt-6 font-serif-editorial text-2xl leading-relaxed text-foreground/85">
              I&rsquo;m 24, based in New Delhi, and I&rsquo;ve spent the last few years quietly building the social presence of brands you probably follow without realising it.
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              social.shreyaa started as a side project in college and grew into a full-time studio of one — by choice. I cap my client roster so every brand gets actual thinking, not a content calendar templated from someone else&rsquo;s playbook.
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              I&rsquo;ve worked with 50+ founders, D2C labels, hospitality groups and personal brands across India, the UK, UAE and the US. Different industries, same belief: <em className="text-foreground">your brand deserves a point of view.</em>
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto mt-32 max-w-7xl px-6 md:px-10 md:mt-44">
        <Reveal>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">The studio principles</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">
            How I work, <span className="italic text-primary">not just</span> what I do.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08} className="bg-background p-10 md:p-14">
              <span className="font-italiana text-xs uppercase tracking-[0.4em] text-primary">{p.n}</span>
              <h3 className="mt-8 font-display text-3xl md:text-4xl">{p.t}</h3>
              <p className="mt-4 max-w-md text-muted-foreground">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SPLIT — beliefs */}
      <section className="relative mt-32 overflow-hidden bg-[color:var(--ink)] py-28 text-[color:var(--bone)] md:mt-44 md:py-36">
        <img src={sphere} alt="" aria-hidden loading="lazy" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-40" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 md:px-10">
          <Reveal className="col-span-12 md:col-span-7">
            <p className="font-italiana text-xs uppercase tracking-[0.45em] text-[color:var(--bone)]/60">Philosophy</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-7xl">
              Quiet on the outside.<br />
              <span className="italic text-[color:var(--gold)]">Loud</span> on the metrics.
            </h2>
            <p className="mt-8 max-w-xl font-serif-editorial text-xl leading-relaxed text-[color:var(--bone)]/85">
              I treat every brand like a print magazine — point of view, pacing, a cover story worth opening. Beauty is the strategy; performance is the proof.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <Reveal>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">The short version</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">A studio, four years deep.</h2>
        </Reveal>

        <ol className="mt-16 space-y-px overflow-hidden rounded-md border border-border bg-border">
          {TIMELINE.map((t, i) => (
            <Reveal as="li" key={t.y} delay={i * 0.08} className="grid grid-cols-12 items-center bg-background p-8 md:p-10">
              <span className="col-span-12 font-display text-5xl text-primary md:col-span-3">{t.y}</span>
              <span className="col-span-12 mt-3 font-serif-editorial text-xl text-foreground md:col-span-9 md:mt-0">{t.t}</span>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* FLATLAY CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-32 md:px-10">
        <Reveal className="relative overflow-hidden rounded-md">
          <img src={flatlay} alt="Editorial flatlay" loading="lazy" className="h-[60vh] w-full object-cover" />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[color:var(--ink)]/85 via-transparent">
            <div className="p-10 text-[color:var(--bone)] md:p-16">
              <h2 className="max-w-2xl font-display text-4xl leading-tight md:text-6xl">
                Want to work together?
              </h2>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[color:var(--bone)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ink)]">
                Start a project <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}