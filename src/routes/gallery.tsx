import { createFileRoute } from "@tanstack/react-router";
import { Reveal, FadeIn } from "@/components/Reveal";
import workspace from "@/assets/gallery-workspace.jpg";
import phone from "@/assets/gallery-phone.jpg";
import cafe from "@/assets/gallery-cafe.jpg";
import flatlay from "@/assets/gallery-flatlay.jpg";
import sphere from "@/assets/gallery-sphere.jpg";
import silk from "@/assets/texture-silk.jpg";
import shreya from "@/assets/shreya-portrait.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Selected work · Shreya Goel" },
      { name: "description", content: "A visual archive of campaigns, content systems and brand moments built by Shreya Goel across India and abroad." },
      { property: "og:title", content: "Gallery — Shreya Goel" },
      { property: "og:description", content: "Selected work, editorial moments and content systems." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const ITEMS = [
  { img: workspace, tag: "Editorial", cap: "Maison Atelier — launch campaign" },
  { img: phone, tag: "Content system", cap: "Lumen Skincare — reels framework" },
  { img: cafe, tag: "Local growth", cap: "NorthFolk Coffee — Q1 → Q2" },
  { img: flatlay, tag: "Flatlay", cap: "Indigo & Oak — product story" },
  { img: sphere, tag: "Motion", cap: "Lune Patisserie — brand moment" },
  { img: silk, tag: "Texture", cap: "Studio Velvet — campaign mood" },
  { img: shreya, tag: "Studio", cap: "Behind the scenes — Delhi studio" },
];

function GalleryPage() {
  return (
    <div className="bg-background bg-grain pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <p className="font-italiana text-xs uppercase tracking-[0.45em] text-muted-foreground">Gallery</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-balance">
            A visual <span className="italic text-primary">archive</span>.
          </h1>
          <p className="mt-8 max-w-2xl font-serif-editorial text-xl leading-relaxed text-foreground/80">
            Moments, campaigns and content systems — pulled from the last four years of client work.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {ITEMS.map((it, i) => {
            const layouts = [
              "col-span-12 md:col-span-7 md:row-span-2 aspect-[4/5]",
              "col-span-6 md:col-span-5 aspect-square",
              "col-span-6 md:col-span-5 aspect-square",
              "col-span-12 md:col-span-4 aspect-[3/4]",
              "col-span-12 md:col-span-8 aspect-[16/10]",
              "col-span-6 md:col-span-6 aspect-[4/5]",
              "col-span-6 md:col-span-6 aspect-[4/5]",
            ];
            return (
              <Reveal key={i} delay={(i % 4) * 0.08} className={`group relative overflow-hidden rounded-md ${layouts[i]}`}>
                <img src={it.img} alt={it.cap} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[color:var(--ink)]/85 via-transparent opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="p-6 text-[color:var(--bone)]">
                    <p className="font-italiana text-[0.65rem] uppercase tracking-[0.4em] text-[color:var(--gold)]">{it.tag}</p>
                    <p className="mt-2 font-display text-2xl">{it.cap}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}