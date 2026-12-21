import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Clapperboard, Image as ImageIcon, Linkedin, Mail, Megaphone, MonitorSmartphone, MousePointerClick, Search, Mails, Play, LayoutTemplate } from "lucide-react";
import { Asterisk } from "@/components/asterisk";
import { FixedLanguage } from "@/components/language-provider";
import { EMAIL, Footer, Navbar, StatsMarquee, Titulo, useRevealOnScroll, WeightText } from "@/components/portfolio";
import { Button } from "@/components/ui/button";
import { FLOORI_EXPERTISE, FLOORI_OFFER, FLOORI_WHY, FLOORI_WORK, FORMAT_LABEL, type WorkFormat, type WorkItem } from "@/lib/floori";

/*
 * Floori Experience: página oculta (nenhum link do site aponta para cá, noindex), em inglês,
 * para candidaturas no exterior. O conteúdo editável fica em src/lib/floori.ts.
 */
export const Route = createFileRoute("/floori")({
  head: () => ({
    meta: [
      { title: "Floori Experience · Nicioso" },
      { name: "description", content: "What I designed at Floori.io, a room visualization SaaS, and what I can do for your team. Vinicios “Nicioso”, Graphic Designer." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: FlooriPage,
});

const LINKEDIN_URL = "https://www.linkedin.com/in/viniciosalexander/";
const HIRE_URL = `mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`;
const CONTATO = { href: HIRE_URL, label: "Email me" };

const SECTIONS = [
  { id: "overview", label: "At Floori" },
  { id: "expertise", label: "What I did" },
  { id: "work", label: "Work" },
  { id: "for-you", label: "For your team" },
  { id: "closing", label: "Let's talk" },
] as const;

const MARQUEE = ["Social media", "Email marketing", "Landing pages", "Ads", "Video editing", "VSLs", "UI elements", "Market research"];

function FlooriPage() {
  useRevealOnScroll();
  useEffect(() => {
    const before = document.documentElement.lang;
    document.documentElement.lang = "en";
    return () => { document.documentElement.lang = before; };
  }, []);
  return (
    <FixedLanguage language="en">
      <div className="min-h-screen bg-background font-sans text-foreground">
        <Navbar links={SECTIONS.map((s) => ({ key: s.id, href: `#${s.id}`, label: s.label }))} logoHref="/" showLanguage={false} contato={CONTATO} />
        <SectionRail />
        <main id="topo">
          <FlooriHero />
          <StatsMarquee items={MARQUEE} />
          <Overview />
          <Expertise />
          <SelectedWork />
          <ForYou />
          <Closing />
        </main>
        <Footer contato={{ href: HIRE_URL, label: "Let's work together" }} />
      </div>
    </FixedLanguage>
  );
}

/* --------------------------------- HERO ---------------------------------- */

function FlooriHero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="mx-auto grid max-w-6xl items-end gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24">
        <div className="min-w-0">
          <h1 className="font-display text-[clamp(3.5rem,13vw,7.25rem)] font-black leading-[0.86] tracking-tight">
            <span className="block"><WeightText text="Floori" heavy /></span>
            <span className="mt-1 flex items-center gap-4">
              <em className="serif-accent text-primary">Experience.</em>
              <Asterisk className="floori-spin h-[0.38em] w-[0.38em] shrink-0 text-primary" />
            </span>
          </h1>
          <p className="mt-8 max-w-lg font-display text-2xl font-bold leading-snug sm:text-3xl">
            I designed marketing for a room visualization SaaS. <em className="text-primary">Now I can do the same for yours.</em>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-auto rounded-full px-6 py-3 font-bold">
              <a href={HIRE_URL}>Let’s work together<ArrowRight /></a>
            </Button>
            <a href="#work" className="group inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-bold text-muted-foreground transition-colors hover:text-primary">
              See the work<ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 text-sm sm:grid-cols-4 lg:grid-cols-2">
            <Fato rotulo="Role" valor="Graphic Designer" />
            <Fato rotulo="Period" valor="Apr 2024 – Feb 2025" />
            <Fato rotulo="Company" valor="Floori.io · US, remote" />
            <Fato rotulo="Field" valor="Room visualization · SaaS" />
          </dl>
        </div>
        <RoomVisual />
      </div>
    </section>
  );
}

function Fato({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{rotulo}</dt>
      <dd className="mt-1.5 font-bold">{valor}</dd>
    </div>
  );
}

/* ----------------------------- ROOM VISUAL ------------------------------ */
/* Ilustração (não é peça da Floori): um cômodo em perspectiva que troca de acabamento, como um
   visualizador de ambientes. Troca sozinho a cada poucos segundos até a pessoa escolher um. */

const MATERIALS = [
  { key: "hardwood", label: "Hardwood" },
  { key: "tile", label: "Tile" },
  { key: "paint", label: "Paint" },
] as const;
type Material = (typeof MATERIALS)[number]["key"];

const FILLS: Record<Material, { floor: string; back: string; side: string }> = {
  hardwood: { floor: "fill-primary/30", back: "fill-card", side: "fill-secondary" },
  tile: { floor: "fill-foreground/20", back: "fill-card", side: "fill-secondary" },
  paint: { floor: "fill-secondary", back: "fill-primary/70", side: "fill-primary/45" },
};

/** Ponto na linha `k` de `n` do piso, na profundidade `d` (0 = fundo, 1 = frente). */
const px = (k: number, n: number, d: number) => (80 + (240 * k) / n) * (1 - d) + ((400 * k) / n) * d;
const py = (d: number) => 190 + 110 * d;

function floorLines(n: number) {
  return Array.from({ length: n - 1 }, (_, i) => ({ x1: px(i + 1, n, 0), x2: px(i + 1, n, 1) }));
}
const PLANKS = floorLines(9);
const PLANK_JOINTS = Array.from({ length: 9 }, (_, k) => {
  const d = (((k * 37) % 9) / 9) * 0.8 + 0.1;
  return { x1: px(k, 9, d), x2: px(k + 1, 9, d), y: py(d) };
});
const TILE_COLS = floorLines(6);
const TILE_ROWS = [0.09, 0.22, 0.39, 0.6, 0.86].map((d) => ({ x1: px(0, 1, d), x2: px(1, 1, d), y: py(d) }));

function RoomVisual() {
  const [material, setMaterial] = useState<Material>("hardwood");
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setMaterial((m) => MATERIALS[(MATERIALS.findIndex((x) => x.key === m) + 1) % MATERIALS.length]?.key ?? "hardwood");
    }, 3200);
    return () => window.clearInterval(id);
  }, [auto]);
  const f = FILLS[material];
  const fill = "transition-[fill] duration-700 ease-out";
  const layer = (on: boolean) => `transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`;
  return (
    <figure className="relative min-w-0">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 shadow-[0_30px_80px_-40px] shadow-primary/30">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs text-muted-foreground">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden />
          <span className="font-bold uppercase tracking-[0.18em]">Room preview</span>
          <span className="ml-auto font-bold text-foreground">{MATERIALS.find((m) => m.key === material)?.label}</span>
        </div>
        <svg viewBox="0 0 400 300" className="block w-full" role="img" aria-label="Illustration of a room whose floor and wall finishes change between hardwood, tile and paint">
          <polygon points="0,0 400,0 320,40 80,40" className="fill-background" />
          <polygon points="0,0 80,40 80,190 0,300" className={`${f.side} ${fill}`} />
          <polygon points="400,0 320,40 320,190 400,300" className={`${f.side} ${fill}`} />
          <polygon points="80,40 320,40 320,190 80,190" className={`${f.back} ${fill}`} />
          <polygon points="80,190 320,190 400,300 0,300" className={`${f.floor} ${fill}`} />
          {/* janela e rodapé */}
          <rect x="196" y="68" width="92" height="84" rx="2" className="fill-background/70 stroke-border" strokeWidth="1.5" />
          <line x1="242" y1="68" x2="242" y2="152" className="stroke-border" strokeWidth="1.5" />
          <line x1="80" y1="186" x2="320" y2="186" className="stroke-background/40" strokeWidth="3" />
          {/* acabamentos do piso */}
          <g className={`stroke-background/55 ${layer(material === "hardwood")}`} strokeWidth="1">
            {PLANKS.map((l, i) => <line key={i} x1={l.x1} y1={190} x2={l.x2} y2={300} />)}
            {PLANK_JOINTS.map((l, i) => <line key={`j${i}`} x1={l.x1} y1={l.y} x2={l.x2} y2={l.y} />)}
          </g>
          <g className={`stroke-background/60 ${layer(material === "tile")}`} strokeWidth="1.5">
            {TILE_COLS.map((l, i) => <line key={i} x1={l.x1} y1={190} x2={l.x2} y2={300} />)}
            {TILE_ROWS.map((l, i) => <line key={`r${i}`} x1={l.x1} y1={l.y} x2={l.x2} y2={l.y} />)}
          </g>
          {/* luz da janela no piso */}
          <polygon points="200,190 286,190 330,300 214,300" className="fill-foreground/[0.06]" />
          {/* varredura a cada troca */}
          <rect key={material} x="0" y="0" width="34" height="300" className="room-scan fill-primary/25" />
          <line key={`l${material}`} x1="34" y1="0" x2="34" y2="300" className="room-scan stroke-primary" strokeWidth="1.5" />
        </svg>
        <div className="flex flex-wrap items-center gap-2 border-t border-border p-3" role="group" aria-label="Finish">
          {MATERIALS.map((m) => (
            <button
              key={m.key}
              type="button"
              aria-pressed={material === m.key}
              onClick={() => { setAuto(false); setMaterial(m.key); }}
              className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${material === m.key ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"}`}
            >
              <Swatch material={m.key} />
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}

function Swatch({ material }: { material: Material }) {
  const base = "h-4 w-4 shrink-0 rounded-full border border-current/30";
  const style: CSSProperties =
    material === "hardwood"
      ? { background: "repeating-linear-gradient(90deg, color-mix(in oklch, var(--primary) 45%, var(--card)) 0 4px, color-mix(in oklch, var(--primary) 25%, var(--card)) 4px 6px)" }
      : material === "tile"
        ? { background: "conic-gradient(var(--foreground) 25%, var(--muted-foreground) 0 50%, var(--foreground) 0 75%, var(--muted-foreground) 0) 0 0 / 8px 8px" }
        : { background: "var(--primary)" };
  return <span aria-hidden className={base} style={style} />;
}

/* ---------------------------- SECTION HEADER ----------------------------- */

function Cabeca({ n, forte, destaque, children }: { n: string; forte: string; destaque: string; children?: ReactNode }) {
  return (
    <div className="mb-12 grid gap-6 lg:grid-cols-[auto_1fr_minmax(0,22rem)] lg:items-end lg:gap-10">
      <div className="flex items-baseline gap-4 lg:contents">
        <span aria-hidden className="font-serif text-5xl italic leading-none text-primary/70 sm:text-6xl lg:self-start">{n}</span>
        <Titulo className="font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl" forte={forte} destaque={destaque} />
      </div>
      {children && <p className="max-w-md leading-relaxed text-muted-foreground lg:justify-self-end">{children}</p>}
    </div>
  );
}

/* -------------------------------- OVERVIEW ------------------------------- */

function Overview() {
  return (
    <section id="overview" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <Cabeca n="01" forte="At Floori," destaque="and my role." />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-display text-3xl font-bold leading-tight sm:text-4xl">
            Floori builds <em className="text-primary">room visualization</em> technology.
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            A SaaS company focused on visualizing spaces with flooring, surfaces and paint, helping people see a finish in a room before they choose it.
          </p>
        </div>
        <div className="space-y-10">
          <p className="text-lg leading-relaxed">
            As Graphic Designer, I worked across the formats that marketing runs on: social media, email marketing, landing pages and ads. I also edited video, from short ads to VSLs, designed UI elements focused on engagement and conversion, and supported the team with market and trend research.
          </p>
          <ol className="grid gap-px grid-cols-2 overflow-hidden rounded-2xl border border-border bg-border">
            {[
              ["Visual design", "Social, email, landing pages and ads"],
              ["Motion & video", "Short ads to VSLs"],
              ["Product-facing UI", "Built for engagement and conversion"],
              ["Research", "Market and trends"],
            ].map(([t, s], i) => (
              <li key={t} className="group bg-background p-4 transition-colors hover:bg-card sm:p-6">
                <span className="text-xs font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-display text-lg font-bold sm:text-xl">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- EXPERTISE ------------------------------ */

const EXPERTISE_ICON = [Megaphone, Clapperboard, MousePointerClick, Search];
const EXPERTISE_SPAN = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3"];

function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-24 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <Cabeca n="02" forte="What I" destaque="did.">
          Different formats, one goal: making the product easy to see and easy to choose.
        </Cabeca>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FLOORI_EXPERTISE.map((e, i) => (
            <ExpertiseCard key={e.title} i={i} {...e} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ExpertiseCard({ i, title, text, tags }: { i: number; title: string; text: string; tags: string[] }) {
  const Icon = EXPERTISE_ICON[i % EXPERTISE_ICON.length] ?? Megaphone;
  const ref = useRef<HTMLLIElement>(null);
  const big = i === 0 || i === 3;
  return (
    <li
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (r) { ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`); ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`); }
      }}
      className={`group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-border bg-background p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/60 motion-reduce:hover:translate-y-0 sm:p-8 ${EXPERTISE_SPAN[i] ?? ""} ${big ? "lg:min-h-80" : ""}`}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--primary) 14%, transparent), transparent 70%)" }} />
      <div className="relative flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-5 w-5" />
        </span>
        <span aria-hidden className={`font-serif italic leading-none text-primary/25 transition-colors group-hover:text-primary/60 ${big ? "text-7xl sm:text-8xl" : "text-6xl"}`}>{String(i + 1).padStart(2, "0")}</span>
      </div>
      <div className="relative mt-auto pt-10">
        <h3 className={`font-display font-bold leading-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>{title}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{text}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Formats">
          {tags.map((t) => (
            <li key={t} className="rounded-full border border-border px-3 py-1 text-xs font-bold text-muted-foreground">{t}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/* ------------------------------ SELECTED WORK ---------------------------- */

const ALL = "all";
const FORMAT_ICON: Record<WorkFormat, typeof ImageIcon> = {
  social: ImageIcon,
  email: Mails,
  landing: LayoutTemplate,
  ads: Megaphone,
  video: Clapperboard,
  ui: MonitorSmartphone,
};

function SelectedWork() {
  const [filter, setFilter] = useState<WorkFormat | typeof ALL>(ALL);
  const formats = [...new Set(FLOORI_WORK.map((w) => w.format))];
  const list = filter === ALL ? FLOORI_WORK : FLOORI_WORK.filter((w) => w.format === filter);
  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;
  const count = (f: WorkFormat) => FLOORI_WORK.filter((w) => w.format === f).length;
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <Cabeca n="03" forte="Selected" destaque="work." />
      <div className="-mx-4 mb-10 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="group" aria-label="Filter by format">
          <button type="button" aria-pressed={filter === ALL} onClick={() => setFilter(ALL)} className={chip(filter === ALL)}>
            All <span className="text-xs opacity-60">{FLOORI_WORK.length}</span>
          </button>
          {formats.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={chip(filter === f)}>
              {FORMAT_LABEL[f]} <span className="text-xs opacity-60">{count(f)}</span>
            </button>
          ))}
        </div>
      </div>
      <ul key={filter} className="tab-panel-in columns-1 gap-4 sm:columns-2 lg:columns-3">
        {list.map((w, i) => (
          <li key={i} className="mb-4 break-inside-avoid">
            <WorkCard item={w} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function WorkCard({ item }: { item: WorkItem }) {
  const Icon = FORMAT_ICON[item.format];
  const ratio = item.ratio.replace("/", ":");
  return (
    <figure className="group">
      <div className="relative overflow-hidden rounded-xl border border-border bg-card" style={{ aspectRatio: item.ratio }}>
        {item.media ? <Media media={item.media} /> : (
          <div className="floori-slot absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-primary/25 p-6 text-center transition-colors group-hover:border-primary/60">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-primary transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100">
              <Icon className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold">{FORMAT_LABEL[item.format]}</span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{ratio} · Coming soon</span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground backdrop-blur">{FORMAT_LABEL[item.format]}</span>
      </div>
      {(item.title || item.caption) && (
        <figcaption className="mt-3">
          {item.title && <p className="font-display text-lg font-bold">{item.title}</p>}
          {item.caption && <p className="mt-1 text-sm text-muted-foreground">{item.caption}</p>}
        </figcaption>
      )}
    </figure>
  );
}

function Media({ media }: { media: NonNullable<WorkItem["media"]> }) {
  const [play, setPlay] = useState(false);
  if (media.kind === "image") return <img src={media.src} alt={media.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />;
  if (media.kind === "video") return <video src={media.src} poster={media.poster} aria-label={media.alt} muted loop playsInline autoPlay preload="metadata" className="absolute inset-0 h-full w-full object-cover" />;
  return play ? (
    <iframe src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&rel=0`} title={media.alt} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
  ) : (
    <button type="button" onClick={() => setPlay(true)} aria-label={`Play: ${media.alt}`} className="absolute inset-0">
      <img src={`https://i.ytimg.com/vi/${media.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground"><Play className="h-6 w-6 fill-current" /></span></span>
    </button>
  );
}

/* ------------------------------- FOR YOUR TEAM --------------------------- */

function ForYou() {
  return (
    <section id="for-you" className="scroll-mt-24 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <Cabeca n="04" forte="What I can do" destaque="for your team.">
          The same skills, pointed at your product.
        </Cabeca>
        <ol className="border-b border-border">
          {FLOORI_OFFER.map((o, i) => (
            <li key={o.title} className="group relative grid gap-4 border-t border-border py-8 transition-colors sm:py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_auto_minmax(0,1.2fr)] lg:items-center lg:gap-8">
              <span aria-hidden className="absolute inset-y-0 -left-4 w-px origin-top scale-y-0 bg-primary transition-transform duration-500 group-hover:scale-y-100 sm:-left-6" />
              <h3 className="flex items-baseline gap-3 font-display text-2xl font-bold leading-tight sm:text-3xl">
                <span className="font-serif text-xl font-normal italic text-primary/70">{String(i + 1).padStart(2, "0")}</span>
                {o.title}
              </h3>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">At Floori</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.atFloori}</p>
              </div>
              <ArrowRight aria-hidden className="hidden h-6 w-6 text-primary transition-transform duration-300 group-hover:translate-x-1.5 lg:block motion-reduce:group-hover:translate-x-0" />
              <div className="rounded-xl border border-primary/30 bg-background p-5 transition-colors group-hover:border-primary">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">For your team</p>
                <p className="mt-2 font-bold leading-relaxed">{o.forYou}</p>
              </div>
            </li>
          ))}
        </ol>
        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {FLOORI_WHY.map((w) => (
            <li key={w.title} className="border-l border-primary/30 pl-5">
              <p className="font-display text-xl font-bold">{w.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------- CLOSING ------------------------------- */

function Closing() {
  return (
    <section id="closing" className="relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:py-32">
        <div>
          <div className="flex items-baseline gap-4">
            <span aria-hidden className="font-serif text-5xl italic leading-none text-primary/70 sm:text-6xl">05</span>
            <Titulo className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl" forte="Let’s make your product" destaque="impossible to ignore." />
          </div>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            At Floori I designed for a product people need to see to believe. If your company sells something customers have to picture before they choose, I already speak that language. Let’s talk about what your team needs next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-auto rounded-full px-6 py-3 font-bold">
              <a href={HIRE_URL}><Mail />Let’s work together</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-auto rounded-full px-6 py-3 font-bold hover:border-primary">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Linkedin />LinkedIn<ArrowUpRight /></a>
            </Button>
            <Link to="/" className="group inline-flex items-center gap-1.5 px-3 py-3 text-sm font-bold text-muted-foreground transition-colors hover:text-primary">
              Full portfolio<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ SECTION RAIL ----------------------------- */
/* Índice fixo à direita (telas largas): mostra em que parte da página a pessoa está. */

function SectionRail() {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Sections" className={`fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 2xl:block ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}>
      <ol className="flex flex-col items-end gap-4">
        {SECTIONS.map((s, i) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={on ? "true" : undefined} className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em]">
                <span className={`transition-all duration-300 ${on ? "text-foreground opacity-100" : "text-muted-foreground opacity-0 group-hover:opacity-100"}`}>{s.label}</span>
                <span className={`font-serif text-base normal-case italic tracking-normal transition-colors ${on ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span aria-hidden className={`h-px transition-all duration-300 ${on ? "w-10 bg-primary" : "w-4 bg-border group-hover:w-6"}`} />
              </a>
            </li>
          );
        })}
      </ol>
      <a href="#topo" className="sr-only">Back to top</a>
    </nav>
  );
}

