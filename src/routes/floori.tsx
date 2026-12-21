import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ChevronsLeftRight, Clapperboard, Image as ImageIcon, LayoutTemplate, Linkedin, Mail, Mails, Maximize2, Megaphone, MonitorSmartphone, MousePointerClick, Play, Search, Volume2, VolumeX } from "lucide-react";
import { Asterisk } from "@/components/asterisk";
import { FixedLanguage } from "@/components/language-provider";
import { EMAIL, Footer, Navbar, StatsMarquee, Titulo, useRevealOnScroll, WeightText } from "@/components/portfolio";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FLOORI_EXPERTISE, FLOORI_FEATURED_VIDEO, FLOORI_OFFER, FLOORI_RESEARCH, FLOORI_SECOND_VIDEO, FLOORI_WHY, FLOORI_WORK, FORMAT_LABEL, RECENT_EDITS, type WorkFormat, type WorkItem } from "@/lib/floori";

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
  { id: "recent", label: "Recent edits" },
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
          <RecentEdits />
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
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-x-14 lg:gap-y-10 lg:pb-24">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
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
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"><RoomVisual /></div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 text-sm sm:grid-cols-4 lg:col-start-1 lg:row-start-2 lg:grid-cols-2 lg:self-end">
          <Fato rotulo="Role" valor="Graphic Designer" />
          <Fato rotulo="Period" valor="Apr 2024 – Feb 2025" />
          <Fato rotulo="Company" valor="Floori.io · US, remote" />
          <Fato rotulo="Field" valor="Room visualization · SaaS" />
        </dl>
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
/* Ilustração (não é peça da Floori): um cômodo em perspectiva, em antes e depois, como um
   visualizador de ambientes. */

const MATERIALS = [
  { key: "hardwood", label: "Hardwood" },
  { key: "tile", label: "Tile" },
  { key: "paint", label: "Paint" },
] as const;
type Material = (typeof MATERIALS)[number]["key"];

/* O cômodo pronto é claro e iluminado, para contrastar com a planta escura do "antes". */
const FILLS: Record<Material, { floor: string; back: string; side: string; ceil: string }> = {
  hardwood: { floor: "fill-primary/60", back: "fill-foreground/90", side: "fill-foreground/75", ceil: "fill-foreground/60" },
  tile: { floor: "fill-foreground/55", back: "fill-foreground/90", side: "fill-foreground/75", ceil: "fill-foreground/60" },
  paint: { floor: "fill-foreground/45", back: "fill-primary", side: "fill-primary/80", ceil: "fill-foreground/60" },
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

/* Antes e depois: o mesmo cômodo em planta (linhas verdes, cotas) e pronto (piso, parede, luz,
   móveis). A linha verde anda sozinha até a pessoa arrastar, tocar ou usar as setas do teclado. */
function RoomVisual() {
  const [material, setMaterial] = useState<Material>("hardwood");
  const [pos, setPos] = useState(50);
  const [auto, setAuto] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const arrastando = useRef(false);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      setPos(50 + 30 * Math.sin((t - t0) / 1700));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Enquanto anda sozinha, o acabamento do "depois" também troca de tempos em tempos.
    const id = window.setInterval(() => {
      setMaterial((m) => MATERIALS[(MATERIALS.findIndex((x) => x.key === m) + 1) % MATERIALS.length]?.key ?? "hardwood");
    }, 5300);
    return () => { cancelAnimationFrame(raf); window.clearInterval(id); };
  }, [auto]);

  const moverPara = (clientX: number) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  const f = FILLS[material];
  const fill = "transition-[fill] duration-700 ease-out";
  const layer = (on: boolean) => `transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`;
  const corte = (pos / 100) * 400;

  return (
    <figure className="relative min-w-0">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 shadow-[0_40px_100px_-50px] shadow-primary/50">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs text-muted-foreground">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none" aria-hidden />
          <span className="font-bold uppercase tracking-[0.18em]">Room preview</span>
          <span className="ml-auto font-bold text-foreground">{MATERIALS.find((m) => m.key === material)?.label}</span>
        </div>
        <div
          ref={stage}
          role="slider"
          tabIndex={0}
          aria-label="Before and after: drag to compare the empty room with the finished room"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(100 - pos)}% finished`}
          onPointerDown={(e) => { setAuto(false); arrastando.current = true; e.currentTarget.setPointerCapture(e.pointerId); moverPara(e.clientX); }}
          onPointerMove={(e) => { if (arrastando.current) moverPara(e.clientX); }}
          onPointerUp={() => { arrastando.current = false; }}
          onPointerCancel={() => { arrastando.current = false; }}
          onKeyDown={(e) => {
            const passo = e.shiftKey ? 20 : 5;
            if (e.key === "ArrowLeft") { e.preventDefault(); setAuto(false); setPos((p) => Math.max(0, p - passo)); }
            if (e.key === "ArrowRight") { e.preventDefault(); setAuto(false); setPos((p) => Math.min(100, p + passo)); }
          }}
          className="relative cursor-ew-resize touch-pan-y select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <svg viewBox="0 0 400 300" className="block w-full" aria-hidden>
            <defs>
              <clipPath id="room-depois"><rect x={corte} y="0" width={400 - corte} height="300" /></clipPath>
              <linearGradient id="room-luz" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--foreground)" stopOpacity="0.16" />
                <stop offset="1" stopColor="var(--foreground)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* ANTES: planta em linhas, com grade no piso e cotas */}
            <g>
              <rect width="400" height="300" className="fill-background" />
              <g className="stroke-primary/20" strokeWidth="0.75">
                {floorLines(8).map((l, i) => <line key={i} x1={l.x1} y1={190} x2={l.x2} y2={300} />)}
                {[0.12, 0.28, 0.48, 0.74].map((d) => <line key={d} x1={px(0, 1, d)} y1={py(d)} x2={px(1, 1, d)} y2={py(d)} />)}
              </g>
              <g className="fill-none stroke-primary" strokeWidth="1.25">
                <polygon points="80,40 320,40 320,190 80,190" />
                <line x1="0" y1="0" x2="80" y2="40" /><line x1="400" y1="0" x2="320" y2="40" />
                <line x1="0" y1="300" x2="80" y2="190" /><line x1="400" y1="300" x2="320" y2="190" />
              </g>
              <rect x="196" y="68" width="92" height="84" className="fill-none stroke-primary/70" strokeWidth="1" strokeDasharray="4 3" />
              <polygon points="28,252 28,96 58,82 58,208" className="fill-none stroke-primary/70" strokeWidth="1" strokeDasharray="4 3" />
              <g className="stroke-primary/60" strokeWidth="0.75">
                <line x1="80" y1="28" x2="320" y2="28" /><line x1="80" y1="24" x2="80" y2="32" /><line x1="320" y1="24" x2="320" y2="32" />
                <line x1="334" y1="40" x2="334" y2="190" /><line x1="330" y1="40" x2="338" y2="40" /><line x1="330" y1="190" x2="338" y2="190" />
              </g>
              <text x="200" y="23" textAnchor="middle" className="fill-primary font-sans" fontSize="8" fontWeight="700" letterSpacing="1">4.80 M</text>
              <text x="342" y="118" className="fill-primary font-sans" fontSize="8" fontWeight="700" letterSpacing="1">2.70 M</text>
              <text x="92" y="182" className="fill-primary/70 font-sans" fontSize="7" fontWeight="700" letterSpacing="1.5">ROOM 01 · EMPTY</text>
            </g>

            {/* DEPOIS: acabamentos, luz e móveis */}
            <g clipPath="url(#room-depois)">
              <rect width="400" height="300" className="fill-background" />
              <polygon points="0,0 400,0 320,40 80,40" className={`${f.ceil} ${fill}`} />
              <polygon points="0,0 80,40 80,190 0,300" className={`${f.side} ${fill}`} />
              <polygon points="400,0 320,40 320,190 400,300" className={`${f.side} ${fill}`} />
              <polygon points="80,40 320,40 320,190 80,190" className={`${f.back} ${fill}`} />
              <polygon points="80,190 320,190 400,300 0,300" className={`${f.floor} ${fill}`} />
              <g className={`stroke-background/45 ${layer(material === "hardwood")}`} strokeWidth="1">
                {PLANKS.map((l, i) => <line key={i} x1={l.x1} y1={190} x2={l.x2} y2={300} />)}
                {PLANK_JOINTS.map((l, i) => <line key={`j${i}`} x1={l.x1} y1={l.y} x2={l.x2} y2={l.y} />)}
              </g>
              <g className={`stroke-background/35 ${layer(material === "tile")}`} strokeWidth="1.5">
                {TILE_COLS.map((l, i) => <line key={i} x1={l.x1} y1={190} x2={l.x2} y2={300} />)}
                {TILE_ROWS.map((l, i) => <line key={`r${i}`} x1={l.x1} y1={l.y} x2={l.x2} y2={l.y} />)}
              </g>
              {/* sombra nos cantos, janela, porta e rodapé */}
              <polygon points="80,40 80,190 0,300 0,0" className="fill-background/10" />
              <rect x="196" y="68" width="92" height="84" rx="2" className="fill-background/45 stroke-background" strokeWidth="3" />
              <line x1="242" y1="68" x2="242" y2="152" className="stroke-background" strokeWidth="3" />
              <polygon points="28,252 28,96 58,82 58,208" className="fill-background/40" />
              <circle cx="52" cy="168" r="2" className="fill-foreground/80" />
              <line x1="80" y1="187" x2="320" y2="187" className="stroke-background/25" strokeWidth="3" />
              {/* luz da janela */}
              <polygon points="196,152 288,152 340,300 190,300" fill="url(#room-luz)" />
              {/* tapete */}
              <ellipse cx="190" cy="248" rx="92" ry="22" className="fill-background/30" />
              <ellipse cx="190" cy="248" rx="80" ry="17" className="fill-none stroke-foreground/40" strokeWidth="1.5" />
              {/* sofá */}
              <ellipse cx="140" cy="190" rx="56" ry="5" className="fill-background/25" />
              <rect x="96" y="150" width="88" height="22" rx="5" className="fill-card" />
              <rect x="90" y="166" width="100" height="22" rx="6" className="fill-secondary" />
              <rect x="88" y="160" width="12" height="28" rx="5" className="fill-card" />
              <rect x="180" y="160" width="12" height="28" rx="5" className="fill-card" />
              <rect x="104" y="154" width="22" height="14" rx="4" className="fill-primary/80" />
              {/* planta */}
              <path d="M300 186 l-4 -20 h20 l-4 20 z" className="fill-card" />
              <g className="fill-secondary">
                <ellipse cx="300" cy="150" rx="6" ry="16" transform="rotate(-25 300 150)" />
                <ellipse cx="314" cy="146" rx="6" ry="18" transform="rotate(20 314 146)" />
                <ellipse cx="307" cy="140" rx="5" ry="20" />
              </g>
              <text x="392" y="292" textAnchor="end" className="fill-background/80 font-sans" fontSize="7" fontWeight="700" letterSpacing="1.5">ROOM 01 · FINISHED</text>
            </g>
          </svg>

          {/* rótulos e alça */}
          <span className={`pointer-events-none absolute left-3 top-3 rounded-full border border-primary/40 bg-background/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary backdrop-blur transition-opacity ${pos < 14 ? "opacity-0" : "opacity-100"}`}>Before</span>
          <span className={`pointer-events-none absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground transition-opacity ${pos > 86 ? "opacity-0" : "opacity-100"}`}>After</span>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-primary shadow-[0_0_18px] shadow-primary" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-background/60">
              <ChevronsLeftRight className="h-5 w-5" />
            </span>
          </div>
          {auto && (
            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground backdrop-blur">Drag to compare</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-border p-3" role="group" aria-label="Finish">
          {MATERIALS.map((m) => (
            <button
              key={m.key}
              type="button"
              aria-pressed={material === m.key}
              onClick={() => { setAuto(false); setMaterial(m.key); setPos((p) => Math.min(p, 35)); }}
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
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <Cabeca n="03" forte="Selected" destaque="work.">
        Video, ads, social and research I made at Floori.
      </Cabeca>
      <FeaturedVideo />
      <Gallery />
      <ResearchDeck />
    </section>
  );
}

function FeaturedVideo() {
  const v = FLOORI_FEATURED_VIDEO;
  const s = FLOORI_SECOND_VIDEO;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:items-end lg:gap-10">
      <figure className="min-w-0">
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-40px] shadow-primary/40">
          <YouTube id={v.id} title={v.title} big />
        </div>
      </figure>
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />Featured
        </p>
        <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{v.title}</h3>
        <p className="mt-2 text-muted-foreground">{v.caption}</p>
        <figure className="mt-8 border-t border-border pt-6">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
            <YouTube id={s.id} title={s.title} />
          </div>
          <figcaption className="mt-3">
            <p className="font-display text-lg font-bold">{s.title}</p>
            <p className="text-sm text-muted-foreground">{s.caption}</p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

/** YouTube leve: só a capa até a pessoa clicar. */
function YouTube({ id, title, big = false }: { id: string; title: string; big?: boolean }) {
  const [play, setPlay] = useState(false);
  if (play) return <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />;
  return (
    <button type="button" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
      <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
      <span className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" aria-hidden />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className={`flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100 ${big ? "h-20 w-20" : "h-12 w-12"}`}>
          <Play className={`fill-current ${big ? "h-7 w-7" : "h-4 w-4"}`} />
        </span>
      </span>
    </button>
  );
}

function Gallery() {
  const [filter, setFilter] = useState<WorkFormat | typeof ALL>(ALL);
  const [aberta, setAberta] = useState<number | null>(null);
  const formats = [...new Set(FLOORI_WORK.map((w) => w.format))];
  const list = filter === ALL ? FLOORI_WORK : FLOORI_WORK.filter((w) => w.format === filter);
  const comMidia = list.filter((w) => w.media?.kind === "image");
  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;
  const count = (f: WorkFormat) => FLOORI_WORK.filter((w) => w.format === f).length;
  return (
    <div className="mt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-2xl font-bold sm:text-3xl">Ads <em className="text-primary">&amp; social.</em></h3>
        {formats.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by format">
            <button type="button" aria-pressed={filter === ALL} onClick={() => setFilter(ALL)} className={chip(filter === ALL)}>
              All <span className="text-xs opacity-60">{FLOORI_WORK.length}</span>
            </button>
            {formats.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={chip(filter === f)}>
                {FORMAT_LABEL[f]} <span className="text-xs opacity-60">{count(f)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <ul key={filter} className="tab-panel-in grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {list.map((w, i) => (
          <li key={`${w.format}-${i}`}>
            {w.media?.kind === "image" ? (
              <button type="button" onClick={() => setAberta(comMidia.indexOf(w))} aria-label={`Open: ${w.media.alt}`} className="group relative block w-full overflow-hidden rounded-xl border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" style={{ aspectRatio: w.ratio }}>
                <img src={w.media.src} alt={w.media.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" />
                <span className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">{w.title ?? FORMAT_LABEL[w.format]}</span>
                <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden><Maximize2 className="h-4 w-4" /></span>
              </button>
            ) : <WorkCard item={w} />}
          </li>
        ))}
      </ul>
      <Lightbox items={comMidia} index={aberta} onIndex={setAberta} />
    </div>
  );
}

function Lightbox({ items, index, onIndex }: { items: WorkItem[]; index: number | null; onIndex: (i: number | null) => void }) {
  const item = index === null ? null : items[index];
  const media = item?.media?.kind === "image" ? item.media : null;
  const go = (d: number) => index !== null && onIndex((index + d + items.length) % items.length);
  const nav = "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <Dialog open={!!media} onOpenChange={(o) => !o && onIndex(null)}>
      <DialogContent
        className="max-w-[min(92vw,44rem)] border-border bg-background p-3 sm:p-4"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        }}
      >
        {media && item && (<>
          <DialogTitle className="sr-only">{media.alt}</DialogTitle>
          <div className="relative">
            <img key={media.src} src={media.src} alt={media.alt} className="tab-panel-in max-h-[78vh] w-full rounded-lg object-contain" />
            {items.length > 1 && <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous" className={`${nav} left-2`}><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next" className={`${nav} right-2`}><ChevronRight className="h-5 w-5" /></button>
            </>}
          </div>
          <p className="px-1 pt-2 font-display text-xl font-bold">{item.title ?? FORMAT_LABEL[item.format]}<span className="ml-3 text-sm font-normal tabular-nums text-muted-foreground">{(index ?? 0) + 1} / {items.length}</span></p>
        </>)}
      </DialogContent>
    </Dialog>
  );
}

/** Espaço reservado (item sem `media`). */
function WorkCard({ item }: { item: WorkItem }) {
  const Icon = FORMAT_ICON[item.format];
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card" style={{ aspectRatio: item.ratio }}>
      <div className="floori-slot absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-primary/25 p-6 text-center transition-colors group-hover:border-primary/60">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-primary"><Icon className="h-5 w-5" /></span>
        <span className="font-display text-lg font-bold">{FORMAT_LABEL[item.format]}</span>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Coming soon</span>
      </div>
    </div>
  );
}

/* Pesquisa: o deck aparece como um visualizador de slides (setas, miniaturas e teclado). */
function ResearchDeck() {
  const r = FLOORI_RESEARCH;
  const [i, setI] = useState(0);
  const n = r.slides.length;
  const slide = r.slides[i] ?? r.slides[0]!;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const nav = "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <div className="mt-24 grid gap-10 border-t border-border pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-12">
      <div className="min-w-0 lg:pt-4">
        <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{r.title} <em className="text-primary">research.</em></h3>
        <p className="mt-2 font-bold">{r.subtitle}</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{r.text}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {r.facts.map((f) => <li key={f} className="rounded-full border border-border px-3 py-1 text-xs font-bold text-muted-foreground">{f}</li>)}
        </ul>
      </div>
      <div
        className="min-w-0"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${r.title} slides`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        }}
      >
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card">
          <img key={slide.src} src={slide.src} alt={slide.alt} loading="lazy" className="tab-panel-in absolute inset-0 h-full w-full object-contain" />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={nav}><ChevronLeft className="h-5 w-5" /></button>
          <ol className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1">
            {r.slides.map((s, k) => (
              <li key={s.src} className="shrink-0">
                <button type="button" onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} aria-current={k === i ? "true" : undefined} className={`block w-20 overflow-hidden rounded-md border-2 transition-all sm:w-24 ${k === i ? "border-primary" : "border-transparent opacity-50 hover:opacity-100"}`}>
                  <img src={s.src} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                </button>
              </li>
            ))}
          </ol>
          <span className="hidden text-sm font-bold tabular-nums text-muted-foreground sm:inline">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          <button type="button" onClick={() => go(1)} aria-label="Next slide" className={nav}><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ BEYOND FLOORI ---------------------------- */
/* Edições recentes, fora da Floori: vídeos no próprio site, sem moldura. Tocam sem som quando
   aparecem na tela e pausam ao sair; o botão liga o som de um (e silencia os outros). */

function RecentEdits() {
  const [comSom, setComSom] = useState<number | null>(null);
  return (
    <section id="recent" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <Cabeca n="04" forte="Beyond" destaque="Floori.">
        Not Floori work: recent videos I edited, in a faster, more current style.
      </Cabeca>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:gap-6">
        {RECENT_EDITS.map((v, i) => (
          <li key={v.src} className="w-[72vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none">
            <EditVideo {...v} som={comSom === i} onSom={(on) => setComSom(on ? i : null)} />
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-8">
        <p className="text-muted-foreground">Branding, social media, thumbnails and more.</p>
        <Button asChild size="lg" variant="outline" className="group h-auto rounded-full px-6 py-3 font-bold hover:border-primary sm:ml-auto">
          <Link to="/projetos">See more projects<ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
        </Button>
      </div>
    </section>
  );
}

function EditVideo({ src, poster, alt, som, onSom }: { src: string; poster: string; alt: string; som: boolean; onSom: (on: boolean) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  useEffect(() => { if (ref.current) ref.current.muted = !som; }, [som]);
  const btn = "flex h-10 w-10 items-center justify-center rounded-full bg-background/75 text-foreground backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <figure className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-40px] shadow-primary/40">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onClick={(e) => { const v = e.currentTarget; if (v.paused) v.play().catch(() => {}); else v.pause(); }}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover"
      />
      {!tocando && (
        <button type="button" onClick={() => ref.current?.play().catch(() => {})} aria-label="Play video" className="absolute inset-0 flex items-center justify-center bg-background/20">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100"><Play className="h-5 w-5 fill-current" /></span>
        </button>
      )}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-background/75 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">PT-BR</span>
      <button type="button" onClick={() => { onSom(!som); if (!som) ref.current?.play().catch(() => {}); }} aria-label={som ? "Mute" : "Unmute"} aria-pressed={som} className={`${btn} absolute bottom-3 right-3`}>
        {som ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>
    </figure>
  );
}

/* ------------------------------- FOR YOUR TEAM --------------------------- */

function ForYou() {
  return (
    <section id="for-you" className="scroll-mt-24 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <Cabeca n="05" forte="What I can do" destaque="for your team.">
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
            <span aria-hidden className="font-serif text-5xl italic leading-none text-primary/70 sm:text-6xl">06</span>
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

