import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Clapperboard, Download, LayoutGrid, Image as ImageIcon, Linkedin, Mail, Mails, Maximize2, Megaphone, MonitorSmartphone, MousePointerClick, Play, Search, Volume2, VolumeX } from "lucide-react";
import { Asterisk } from "@/components/asterisk";
import { FixedLanguage, useLanguage } from "@/components/language-provider";
import { EMAIL, Footer, MoreProjectsButton, Navbar, StatsMarquee, Titulo, useRevealOnScroll, WeightText } from "@/components/portfolio";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { projects } from "@/lib/projects";
import { StatNumber, useCountUp } from "@/components/views-counter";
import { FLOORI_EXPERTISE, FLOORI_FEATURED_VIDEO, FLOORI_OFFER, FLOORI_RESEARCH, FLOORI_SECOND_VIDEO, FLOORI_UGC, FLOORI_REFINE, refineSrc, FLOORI_UGLY, FLOORI_EMAIL, FLOORI_WHY, FLOORI_WORK, FORMAT_LABEL, RECENT_EDITS, type WorkFormat, type WorkItem } from "@/lib/floori";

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
const RESUME_URL = "/cv/Vinicios-Alexander-Resume.pdf";
const HIRE_URL = `mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`;
const CONTATO = { href: HIRE_URL, label: "Email me" };

const SECTIONS = [
  { id: "overview", label: "At Floori" },
  { id: "expertise", label: "What I did" },
  { id: "work", label: "Work" },
  { id: "recent", label: "Beyond the role" },
  { id: "for-you", label: "For your team" },
  { id: "closing", label: "Let's talk" },
] as const;

const MARQUEE = ["Social media", "Email marketing", "Ads", "Video editing", "VSLs", "UI elements", "Market research"];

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
        <Footer selo={false} contato={{ href: HIRE_URL, label: "Let's work together" }} />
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
            <a href={RESUME_URL} download className="group inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-bold text-muted-foreground transition-colors hover:text-primary">
              Résumé (PDF)<Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"><HeroStack /></div>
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

/* ------------------------------- HERO STACK ------------------------------ */
/* Pilha com as peças reais da Floori (anúncios e post). A da frente sai a cada poucos segundos e
   revela a próxima; arrastar para o lado, clicar ou usar as setas também passa. Para ao passar o
   mouse. Sem animação para quem pediu menos movimento (só troca). */

/* Peças do hero: só quadradas, e nenhuma que já apareça no tópico 1 (STORY). */
const HERO_SRC = ["google-merced", "kit-05", "social-thanksgiving", "ugly-03", "google-ithaca", "kit-10", "google-geneva", "google-myrtle-beach"];
const HERO_POOL: WorkItem[] = [
  ...FLOORI_WORK,
  ...FLOORI_UGLY.map((u): WorkItem => ({ format: "ads", ratio: "1/1", title: "Ugly ad", media: { kind: "image", src: u.src, alt: u.alt } })),
];
const PILHA = HERO_SRC.map((n) => HERO_POOL.find((w) => w.media?.kind === "image" && w.media.src.endsWith(`/${n}.webp`)) ?? null).filter((w): w is WorkItem => !!w);
const GIRO = [0, -5, 4, -8];

function HeroStack() {
  const n = PILHA.length;
  const [topo, setTopo] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [mexeu, setMexeu] = useState(false);
  const inicioX = useRef<number | null>(null);
  const ir = (d: number) => setTopo((t) => (t + d + n) % n);

  useEffect(() => {
    if (pausa || mexeu || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => ir(1), 3200);
    return () => window.clearInterval(id);
  }, [pausa, mexeu]);

  const atual = PILHA[topo];
  const btn = "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <figure
      className="relative mx-auto w-full max-w-[34rem] min-w-0"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setPausa(true); }}
      onPointerLeave={() => setPausa(false)}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Work made at Floori"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); setMexeu(true); ir(-1); }
          if (e.key === "ArrowRight") { e.preventDefault(); setMexeu(true); ir(1); }
        }}
        onPointerDown={(e) => { inicioX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (inicioX.current === null) return;
          const dx = e.clientX - inicioX.current;
          inicioX.current = null;
          setMexeu(true);
          ir(Math.abs(dx) > 40 ? (dx < 0 ? 1 : -1) : 1);
        }}
        className="relative mx-auto aspect-square w-[86%] cursor-grab touch-pan-y select-none rounded-2xl sm:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:cursor-grabbing"
      >
        <span aria-hidden className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-primary/15 blur-3xl" />
        {PILHA.map((w, i) => {
          const d = (i - topo + n) % n;
          const saindo = d === n - 1;
          const visivel = d < GIRO.length;
          const style: CSSProperties = saindo
            ? { transform: "translate(-115%, 6%) rotate(-16deg)", opacity: 0, zIndex: 20 }
            : {
                transform: `translate(${Math.min(d, 3) * 14}px, ${Math.min(d, 3) * -12}px) rotate(${GIRO[Math.min(d, 3)]}deg) scale(${1 - Math.min(d, 3) * 0.05})`,
                opacity: visivel ? 1 : 0,
                zIndex: 10 - Math.min(d, 9),
              };
          return (
            <div
              key={w.media?.kind === "image" ? w.media.src : i}
              aria-hidden={d !== 0}
              style={style}
              // Cartas não recebem clique (quem recebe é o palco): a que sai desliza invisível para a
              // esquerda e, antes, ficava por cima dos botões do hero, "roubando" o clique do currículo.
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
            >
              {w.media?.kind === "image" && <img src={w.media.src} alt={d === 0 ? w.media.alt : ""} draggable={false} loading={d < 3 ? "eager" : "lazy"} className="h-full w-full object-cover" />}
            </div>
          );
        })}
      </div>
      <figcaption className="mt-8 flex items-center gap-3">
        <button type="button" onClick={() => { setMexeu(true); ir(-1); }} aria-label="Previous piece" className={btn}><ChevronLeft className="h-5 w-5" /></button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg font-bold">{atual?.title ?? "Floori"} <span className="ml-1 text-sm font-normal tabular-nums text-muted-foreground">{String(topo + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span></p>
          <div className="mt-2 flex gap-1" aria-hidden>
            {PILHA.map((w, i) => <span key={i} className={`h-0.5 flex-1 rounded-full transition-colors duration-500 ${i === topo ? "bg-primary" : "bg-border"}`} />)}
          </div>
        </div>
        <button type="button" onClick={() => { setMexeu(true); ir(1); }} aria-label="Next piece" className={btn}><ChevronRight className="h-5 w-5" /></button>
      </figcaption>
    </figure>
  );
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

/* Tópico 1 como história de rolagem: cada frase acende quando chega ao centro da tela, o visual
   ao lado troca para uma peça real e a barra do período avança junto. Fatos do próprio guia. */
const STORY: { forte: string; destaque: string; resto?: string; texto: string; img: string; alt: string }[] = [
  {
    forte: "Shoppers can't picture",
    destaque: "a floor from a swatch.",
    texto: "Choosing flooring, surfaces or paint online means guessing how they'll look at home. That doubt stalls sales and drives returns.",
    img: "meta-08.webp",
    alt: "Floori ad: Designed for pets",
  },
  {
    forte: "Floori shows it",
    destaque: "in their own room.",
    texto: "An AI Room Visualizer for flooring, surfaces and paint, plugged straight into WooCommerce and Shopify stores.",
    img: "ad-room-compare.webp",
    alt: "Floori ad: the same room shown with two floors, split by a comparison slider",
  },
  {
    forte: "Retailers sell more,",
    destaque: "with fewer returns.",
    texto: "That's the promise: maximize sales and minimize returns, by letting people see the finish before they buy it.",
    img: "meta-15.webp",
    alt: "Floori ad: Redeem your 5% off",
  },
  {
    forte: "I designed the marketing",
    destaque: "that told that story.",
    texto: "As Graphic Designer: social media, email marketing and ads; video from short ads to VSLs; UI focused on engagement and conversion; and market and trend research for the team.",
    img: "vsl-cover.webp",
    alt: "Cover of a Floori video sales letter",
  },
];

function Overview() {
  const [ativo, setAtivo] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setAtivo(Number((e.target as HTMLElement).dataset["i"]));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of refs.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);
  const progresso = (ativo + 1) / STORY.length;

  return (
    <section id="overview" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <Cabeca n="01" forte="At Floori," destaque="and my role." />
      <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <ol className="lg:py-[12vh]">
          {STORY.map((s, i) => {
            const on = i === ativo;
            return (
              <li
                key={s.forte}
                ref={(el) => { refs.current[i] = el; }}
                data-i={i}
                className="flex flex-col justify-center py-10 lg:min-h-[42vh] lg:py-0"
              >
                <div className="flex items-start gap-5 sm:gap-8">
                <span aria-hidden className={`mt-1 font-serif text-2xl italic transition-colors duration-500 sm:text-3xl ${on ? "text-primary" : "text-muted-foreground/30"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={`transition-[opacity,transform,filter] duration-700 motion-reduce:transition-none ${on ? "opacity-100 blur-0" : "opacity-25 blur-[1.5px] lg:translate-x-2"}`}>
                  <p className="font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                    {s.forte} <em className="font-serif font-normal italic text-primary">{s.destaque}</em>
                  </p>
                  <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground sm:text-lg">{s.texto}</p>
                  <img src={`/media/floori/${s.img}`} alt={s.alt} loading="lazy" className="mt-6 aspect-square w-40 rounded-xl border border-border object-cover lg:hidden" />
                </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-30px] shadow-primary/30">
              {STORY.map((s, i) => (
                <img
                  key={s.img}
                  src={`/media/floori/${s.img}`}
                  alt={i === ativo ? s.alt : ""}
                  aria-hidden={i !== ativo}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-700 motion-reduce:transition-none ${i === ativo ? "scale-100 opacity-100 blur-0" : i < ativo ? "-translate-y-6 scale-105 opacity-0 blur-sm" : "translate-y-6 scale-105 opacity-0 blur-sm"}`}
                />
              ))}
              <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-bold tabular-nums backdrop-blur">
                {String(ativo + 1).padStart(2, "0")} / {String(STORY.length).padStart(2, "0")}
              </span>
            </div>
            <Periodo progresso={progresso} />
          </div>
        </div>
      </div>
      <div className="mt-6 lg:hidden"><Periodo progresso={1} /></div>
    </section>
  );
}

/* Barra do período na Floori (abr/2024 a fev/2025), que avança com a história. */
function Periodo({ progresso }: { progresso: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-bold">Apr 2024 <span className="text-muted-foreground">→</span> Feb 2025</span>
        <span className="text-muted-foreground"><span className="font-bold text-primary">11 months</span> · remote</span>
      </div>
      <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-border" aria-hidden>
        <span className="absolute inset-y-0 left-0 rounded-full bg-primary transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${progresso * 100}%` }} />
      </div>
    </div>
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

function ExpertiseCard({ i, title, text, tags, bg }: { i: number; title: string; text: string; tags: string[]; bg: string }) {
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
      {/* fundo: peça real do tópico, desfocada; fica mais nítida no hover */}
      <img src={bg} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-[6px] saturate-[0.85] transition-[filter,opacity,transform] duration-700 ease-out group-hover:scale-105 group-hover:opacity-70 group-hover:blur-[1.5px] group-hover:saturate-100 motion-reduce:transition-none" />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--primary) 14%, transparent), transparent 70%)" }} />
      <div className="relative flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/70 text-primary backdrop-blur transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-5 w-5" />
        </span>
        <span aria-hidden className={`font-serif italic leading-none text-primary/40 transition-colors group-hover:text-primary/80 ${big ? "text-7xl sm:text-8xl" : "text-6xl"}`}>{String(i + 1).padStart(2, "0")}</span>
      </div>
      <div className="relative mt-auto pt-10">
        <h3 className={`font-display font-bold leading-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>{title}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-foreground/75">{text}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Formats">
          {tags.map((t) => (
            <li key={t} className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-bold text-muted-foreground backdrop-blur">{t}</li>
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
  ads: Megaphone,
  flyer: Megaphone,
  resource: LayoutGrid,
  video: Clapperboard,
  ui: MonitorSmartphone,
};

function SelectedWork() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <Cabeca n="03" forte="Selected" destaque="work.">
        Product images, video, ads, flyers, emails and research I made at Floori.
      </Cabeca>
      <FlooringRefinement />
      <div className="mt-24"><FeaturedVideo /></div>
      <UgcAds />
      <Gallery />
      <UglyAds />
      <EmailShowcase />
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

/* Anúncios UGC verticais: mesmo player das edições recentes (toca mudo ao aparecer, um com som por vez). */
function UgcAds() {
  const [comSom, setComSom] = useState<number | null>(null);
  return (
    <div className="mt-20">
      <div className="mb-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
        <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">UGC <em className="font-serif font-normal italic text-primary">ads.</em></h3>
        <p className="leading-relaxed text-muted-foreground">
          Ads I edited from creator footage, for Floori and for Kasa Bono, a Floori client: UGC talking to rug and flooring businesses, a news-style format and sample-box unboxings.
        </p>
      </div>
      {/* Mesma altura para todos; a largura sai da proporção (vertical ou quadrado). Rola de lado quando não cabe. */}
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 lg:gap-5">
        {FLOORI_UGC.map((v, i) => (
          <li key={v.src} className={`shrink-0 snap-start ${v.ratio === "1/1" ? "w-[74.6vw] sm:w-[23.1rem]" : "w-[42vw] sm:w-[13rem]"}`}>
            <EditVideo {...v} badge="UGC" som={comSom === i} onSom={(on) => setComSom(on ? i : null)} />
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{v.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* "Flooring Image Refinement": imagem em destaque com comparação arrastável e grade de apoio.
   O "antes" é simulado (originais não existem mais) e isso aparece escrito na própria imagem e no texto. */
function FlooringRefinement() {
  const r = FLOORI_REFINE;
  const [sel, setSel] = useState(0);
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const atual = r.items[sel] ?? r.items[0];
  if (!atual) return null;
  const mover = (x: number) => {
    const b = ref.current?.getBoundingClientRect();
    if (b) setPos(Math.min(100, Math.max(0, ((x - b.left) / b.width) * 100)));
  };
  return (
    <div>
      <div className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />Color · Product images</span>
          <h3 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">Flooring image <em className="font-serif font-normal italic text-primary">refinement.</em></h3>
        </div>
        <p className="leading-relaxed text-muted-foreground">{r.text}</p>
      </div>

      <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1.6fr_1fr]">
        <figure>
          <div
            ref={ref}
            className="relative cursor-ew-resize select-none overflow-hidden rounded-2xl border border-border bg-card touch-pan-y"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); mover(e.clientX); }}
            onPointerMove={(e) => { if (e.buttons) mover(e.clientX); }}
          >
            <img key={atual.id} src={refineSrc(atual.id)} alt={`${atual.name} flooring, final color-adjusted image`} className="tab-panel-in block aspect-[4/3] w-full object-cover" draggable={false} />
            <img src={refineSrc(atual.id, "-sim-before")} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} draggable={false} />
            <span className="absolute left-3 top-3 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur sm:text-[11px]">Illustrative · simulated before</span>
            <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground sm:text-[11px]">Final</span>
            <span aria-hidden className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-primary" style={{ left: `${pos}%` }}>
              <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"><ChevronLeft className="h-4 w-4" /><ChevronRight className="-ml-1 h-4 w-4" /></span>
            </span>
          </div>
          <input type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare simulated before and final image" className="mt-3 w-full accent-[var(--primary)]" />
          <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-display text-xl font-bold">{atual.name}</span>
          </figcaption>
        </figure>
        <ul className="grid grid-cols-3 content-start gap-2 sm:gap-3">
          {r.items.map((it, i) => (
            <li key={it.id}>
              <button
                type="button"
                onClick={() => { setSel(i); setPos(50); }}
                aria-pressed={i === sel}
                aria-label={`Show ${it.name}`}
                className={`group relative block w-full overflow-hidden rounded-lg border transition-[opacity,border-color] duration-300 sm:rounded-xl ${i === sel ? "border-primary" : "border-border opacity-70 hover:opacity-100"}`}
              >
                <img src={refineSrc(it.id, "-sm")} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/85 to-transparent px-2 pb-1.5 pt-4 text-left text-[10px] font-bold uppercase tracking-wider sm:text-[11px]">{it.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Gallery() {
  const [filter, setFilter] = useState<WorkFormat | typeof ALL>(ALL);
  const [aberta, setAberta] = useState<number | null>(null);
  const [tudo, setTudo] = useState(false);
  const formats = [...new Set(FLOORI_WORK.map((w) => w.format))];
  const list = filter === ALL ? FLOORI_WORK : FLOORI_WORK.filter((w) => w.format === filter);
  const LIMITE = 12;
  const visiveis = tudo || list.length <= LIMITE + 2 ? list : list.slice(0, LIMITE);
  const comMidia = list.filter((w) => w.media?.kind === "image");
  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;
  const count = (f: WorkFormat) => FLOORI_WORK.filter((w) => w.format === f).length;
  return (
    <div className="mt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-2xl font-bold sm:text-3xl">Ads, flyers <em className="text-primary">&amp; social.</em></h3>
        {formats.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by format">
            <button type="button" aria-pressed={filter === ALL} onClick={() => { setFilter(ALL); setTudo(false); }} className={chip(filter === ALL)}>
              All <span className="text-xs opacity-60">{FLOORI_WORK.length}</span>
            </button>
            {formats.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => { setFilter(f); setTudo(false); }} className={chip(filter === f)}>
                {FORMAT_LABEL[f]} <span className="text-xs opacity-60">{count(f)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <ul key={filter} className="tab-panel-in columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
        {visiveis.map((w, i) => (
          <li key={`${w.format}-${i}`} className="mb-3 break-inside-avoid sm:mb-4">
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
      {visiveis.length < list.length && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setTudo(true)} className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-bold transition-colors hover:border-primary hover:text-primary">
            Show all {list.length}<ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      )}
      <Lightbox items={comMidia} index={aberta} onIndex={setAberta} />
    </div>
  );
}

/* "Ugly ads": mesma oferta, ganchos diferentes. O gancho ativo gira sozinho até a pessoa interagir;
   o anúncio correspondente ganha destaque na grade e os outros apagam. */
function UglyAds() {
  const [ativo, setAtivo] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisivel(!!e?.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !visivel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAtivo((a) => (a + 1) % FLOORI_UGLY.length), 2600);
    return () => clearInterval(t);
  }, [auto, visivel]);
  const escolher = (i: number) => { setAtivo(i); setAuto(false); };
  const atual = FLOORI_UGLY[ativo];

  return (
    <div ref={ref} className="mt-24 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
      <div>
        <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Ugly ads, <em className="font-serif font-normal italic text-primary">on purpose.</em></h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
          Deliberately raw ads built to break the pattern of polished feeds. One product, rewritten for different audiences and pains: epoxy installers, rug e-commerce, rising ad costs.
        </p>
        <ol className="mt-8 hidden border-t border-border sm:block">
          {FLOORI_UGLY.map((u, i) => (
            <li key={u.src}>
              <button
                type="button"
                onClick={() => escolher(i)}
                aria-pressed={i === ativo}
                className={`group flex w-full items-center gap-4 border-b border-border py-2.5 text-left transition-colors ${i === ativo ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                <span className={`font-serif text-sm italic tabular-nums ${i === ativo ? "text-primary" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`flex-1 font-bold transition-transform duration-300 ${i === ativo ? "translate-x-1" : ""}`}>{u.hook}</span>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${i === ativo ? "border-primary text-primary" : "border-border"}`}>{u.audience}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <ul className="grid grid-cols-3 gap-2 sm:gap-3">
          {FLOORI_UGLY.map((u, i) => (
            <li key={u.src}>
              <button
                type="button"
                onClick={() => escolher(i)}
                aria-label={u.alt}
                aria-pressed={i === ativo}
                className={`relative block w-full overflow-hidden rounded-lg transition-[transform,opacity,filter,box-shadow] duration-500 motion-reduce:transition-none sm:rounded-xl ${i === ativo ? "z-10 scale-[1.08] opacity-100 shadow-[0_20px_50px_-15px] shadow-primary/50 ring-2 ring-primary" : "scale-95 opacity-40 saturate-50 hover:opacity-80"}`}
              >
                <img src={u.src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-sm sm:hidden" aria-live="polite">
          <span className="font-bold">{atual?.hook}</span> <span className="text-muted-foreground">· {atual?.audience}</span>
        </p>
      </div>
    </div>
  );
}

/* E-mail marketing: um e-mail inteiro rolando sozinho dentro de uma moldura de celular
   (pausa no hover; quem pediu menos movimento rola com o dedo), e cabeçalhos de campanhas ao lado. */
function EmailShowcase() {
  const { full, headers } = FLOORI_EMAIL;
  return (
    <div className="mt-28 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
      <div className="order-2 flex justify-center lg:order-1">
        <div className="relative w-[17rem] rounded-[2.4rem] border border-border bg-card p-2.5 shadow-[0_30px_80px_-30px] shadow-primary/30 sm:w-[19rem]">
          <div className="floori-email relative h-[32rem] overflow-hidden rounded-[1.9rem] bg-white sm:h-[36rem]">
            <img src={full.src} alt={full.alt} loading="lazy" className="w-full" />
          </div>
          <span aria-hidden className="absolute left-1/2 top-4 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/20" />
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Email <em className="font-serif font-normal italic text-primary">marketing.</em></h3>
        <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
          Emails for Floori’s customers and leads: product updates, the Help Desk launch and an education series on creating viral ads for each market.
        </p>
        <ul className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
          {headers.map((h, i) => (
            <li key={h.src} className={`group relative overflow-hidden rounded-xl border border-border transition-transform duration-500 hover:-translate-y-1 hover:border-primary/60 motion-reduce:transition-none ${i === 0 ? "col-span-3" : ""}`}>
              <img src={h.src} alt={h.alt} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
              {i === 0 && <span className="absolute left-2.5 top-2.5 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur sm:text-[11px]">{h.title}</span>}
            </li>
          ))}
        </ul>
      </div>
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

/* Guia "Top 50 Rug Ads": bloco de destaque. "50" gigante ao fundo, números que contam ao aparecer,
   deck com profundidade que inclina com o cursor, e os top hooks do guia em letreiro. */
function ResearchDeck() {
  const r = FLOORI_RESEARCH;
  const [i, setI] = useState(0);
  const n = r.slides.length;
  const slide = r.slides[i] ?? r.slides[0]!;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const nav = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  const palco = useRef<HTMLDivElement>(null);
  const [giro, setGiro] = useState({ x: 0, y: 0 });
  const statsRef = useRef<HTMLDListElement>(null);
  const progresso = useCountUp(statsRef, 1800);

  return (
    <div className="relative mt-24 overflow-hidden rounded-3xl border border-border bg-card/50">
      <span aria-hidden className="pointer-events-none absolute -bottom-6 right-2 select-none font-display text-[10rem] font-black leading-[0.75] tracking-tighter text-primary/[0.08] sm:right-6 sm:text-[16rem] lg:-bottom-8 lg:text-[19rem]">50</span>
      <span aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14 lg:p-14">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />{r.role}
          </p>
          <h3 className="mt-5 font-display text-4xl font-bold leading-[1.02] sm:text-5xl">{r.title} <em className="text-primary">guide.</em></h3>
          <p className="mt-3 font-bold">{r.subtitle}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{r.text}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{r.roleText}</p>
          <dl ref={statsRef} className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {r.stats.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="sr-only">{s.value}</span>
                  <StatNumber text={String(Math.round(s.value * progresso))} className="text-5xl" />
                  <span aria-hidden className="mt-2 block text-xs font-bold uppercase tracking-wide text-muted-foreground">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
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
          <div
            ref={palco}
            className="relative [perspective:1400px]"
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              const b = palco.current?.getBoundingClientRect();
              if (!b) return;
              setGiro({ x: ((e.clientY - b.top) / b.height - 0.5) * -6, y: ((e.clientX - b.left) / b.width - 0.5) * 9 });
            }}
            onPointerLeave={() => setGiro({ x: 0, y: 0 })}
          >
            <div className="relative transition-transform duration-300 ease-out [transform-style:preserve-3d]" style={{ transform: `rotateX(${giro.x}deg) rotateY(${giro.y - 4}deg)` }}>
              {/* páginas de trás, para dar volume ao deck */}
              <span aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 rounded-2xl border border-border bg-card/80 [transform:translateZ(-60px)]" />
              <span aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-border bg-card [transform:translateZ(-30px)]" />
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
                <img key={slide.src} src={slide.src} alt={slide.alt} loading="lazy" className="tab-panel-in absolute inset-0 h-full w-full object-contain" />
              </div>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-3">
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

      <HooksTicker hooks={r.hooks} />
    </div>
  );
}

/** Letreiro com os top hooks do guia (para quem pediu menos movimento, a lista fica parada). */
function HooksTicker({ hooks }: { hooks: string[] }) {
  const meia = [...hooks, ...hooks, ...hooks];
  return (
    <div className="relative border-t border-border bg-background/40 py-5">
      <p className="sr-only">Top hooks from the guide: {hooks.join("; ")}</p>
      <div aria-hidden className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max whitespace-nowrap" style={{ animationDuration: "60s" }}>
          {[0, 1].map((c) => (
            <div key={c} className="flex shrink-0 items-center gap-10 pr-10">
              {meia.map((h, k) => (
                <span key={k} className="flex items-center gap-10 font-serif text-2xl italic text-foreground/85 sm:text-3xl">
                  “{h}”<Asterisk className="h-4 w-4 shrink-0 text-primary" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ BEYOND THE ROLE -------------------------- */
/* Edições recentes, fora da Floori: vídeos no próprio site, sem moldura. Tocam sem som quando
   aparecem na tela e pausam ao sair; o botão liga o som de um (e silencia os outros). */

function RecentEdits() {
  const [comSom, setComSom] = useState<number | null>(null);
  return (
    <section id="recent" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <Cabeca n="04" forte="Beyond" destaque="the role.">
        Made after Floori: recent video edits that show how my skills have kept growing, in a faster, more current style.
      </Cabeca>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:gap-6">
        {RECENT_EDITS.map((v, i) => (
          <li key={v.src} className="w-[72vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none">
            <EditVideo {...v} som={comSom === i} onSom={(on) => setComSom(on ? i : null)} />
          </li>
        ))}
      </ul>
      <OutrosTrabalhos />
      <div className="mt-12 flex flex-col items-center gap-4 text-center">
        <p className="text-muted-foreground">Branding, social media, thumbnails and more.</p>
        <MoreProjectsButton covers={projects.slice(0, 3).map((p) => p.cover)} label="See more projects" />
      </div>
    </section>
  );
}

/* Miniaturas de outros projetos do portfólio (capas reais), antes do botão "See more projects". */
const OUTROS = projects.filter((p) => !p.inProduction).slice(0, 8);

function OutrosTrabalhos() {
  const { t } = useLanguage();
  return (
    <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {OUTROS.map((p) => (
        <li key={p.slug}>
          <a
            href={p.href ?? `/projetos/${p.slug}`}
            className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="block overflow-hidden rounded-xl border border-border bg-card">
              <img src={p.cover} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
            </span>
            <span className="mt-2 flex items-center justify-between gap-2 text-sm font-bold">
              <span className="truncate">{t(p.title)}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </span>
            <span className="text-xs text-muted-foreground">{t(p.category)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function EditVideo({ src, poster, alt, som, onSom, badge = "PT-BR", ratio = "9/16" }: { src: string; poster: string; alt: string; som: boolean; onSom: (on: boolean) => void; badge?: string; ratio?: "9/16" | "1/1" }) {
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
    <figure style={{ aspectRatio: ratio }} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-40px] shadow-primary/40">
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
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-background/75 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">{badge}</span>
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
          Careful image work, consistent assets and files ready for where they will be used.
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
            <Button asChild size="lg" variant="outline" className="h-auto rounded-full px-6 py-3 font-bold hover:border-primary">
              <a href={RESUME_URL} download><Download />Résumé (PDF)</a>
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

