import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, FadeIn } from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Notes on building modern brands · Shreya Goel" },
      { name: "description", content: "Essays and field notes on Instagram strategy, content design and what's actually working in 2026 — from Shreya Goel." },
      { property: "og:title", content: "Journal — Shreya Goel" },
      { property: "og:description", content: "Field notes on Instagram strategy and modern brand building." },
      { property: "og:url", content: "/journal" },
    ],
    links: [{ rel: "canonical", href: "/journal" }],
  }),
  component: JournalPage,
});

const POSTS = [
  {
    cat: "Strategy",
    date: "Mar 2026",
    read: "6 min",
    title: "The 'quiet luxury' Instagram playbook (and when it doesn't work)",
    excerpt: "Everyone wants the soft serif, beige, slow-pan reel aesthetic right now. Here's how to use it without losing reach.",
  },
  {
    cat: "Reels",
    date: "Feb 2026",
    read: "4 min",
    title: "I scripted 100 reels last quarter — here are the 7 hooks that actually worked",
    excerpt: "A breakdown of the exact opening lines, why they earned the watch, and how to adapt them to your brand.",
  },
  {
    cat: "Ads",
    date: "Feb 2026",
    read: "8 min",
    title: "Why your Meta ads aren't converting (and it's not your creative)",
    excerpt: "Most ad accounts I audit have one shared problem — and it sits one step before the ad ever runs.",
  },
  {
    cat: "Notes",
    date: "Jan 2026",
    read: "5 min",
    title: "How I run a one-woman studio without burning out",
    excerpt: "Boundaries, batching, and the boring infrastructure that makes a small studio scale.",
  },
  {
    cat: "Captions",
    date: "Dec 2025",
    read: "3 min",
    title: "SEO captions aren't a trend — they're the new search bar",
    excerpt: "Instagram is a search engine now. Here's what changes about how you write.",
  },
  {
    cat: "Brand",
    date: "Nov 2025",
    read: "7 min",
    title: "What luxury brands get right about restraint (and you can steal)",
    excerpt: "Less posting. Sharper point of view. More white space. The case for the editorial brand.",
  },
];

function JournalPage() {
  return (
    <div className="bg-background bg-grain pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">The Journal</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-balance">
            Field notes from <span className="italic text-primary">the studio</span>.
          </h1>
          <p className="mt-8 max-w-2xl font-serif-editorial text-xl leading-relaxed text-foreground/80">
            Essays on Instagram strategy, content design and what&rsquo;s actually working — published when there&rsquo;s something worth saying.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border">
          {POSTS.map((p, i) => (
            <Reveal as="div" key={p.title} delay={(i % 3) * 0.06} className="group grid grid-cols-12 items-baseline gap-6 bg-background p-8 transition-colors hover:bg-card md:p-12">
              <div className="col-span-12 md:col-span-2">
                <p className="font-italiana text-[0.7rem] uppercase tracking-[0.35em] text-primary">{p.cat}</p>
                <p className="mt-2 text-xs text-muted-foreground">{p.date} · {p.read}</p>
              </div>
              <div className="col-span-12 md:col-span-8">
                <h2 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
                  {p.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base text-muted-foreground">{p.excerpt}</p>
              </div>
              <div className="col-span-12 md:col-span-2 md:text-right">
                <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors group-hover:text-primary">
                  Read <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 rounded-md border border-border bg-card p-10 md:p-14">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="font-italiana text-xs uppercase tracking-[0.4em] text-primary">Letter from the studio</p>
              <h2 className="mt-4 font-display text-3xl md:text-5xl">Quiet, monthly, useful.</h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Once a month, I send a short letter with what I&rsquo;m noticing in the algorithm, what&rsquo;s converting for clients, and one thing to try this week. No fluff.
              </p>
            </div>
            <form className="md:col-span-5">
              <label className="font-italiana text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground" htmlFor="email">Your email</label>
              <div className="mt-3 flex gap-2">
                <input id="email" type="email" required placeholder="you@brand.com" className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
                <button type="submit" className="rounded-full bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:bg-[color:var(--crimson-deep)]">Join</button>
              </div>
            </form>
          </div>
        </Reveal>
      </section>
    </div>
  );
}