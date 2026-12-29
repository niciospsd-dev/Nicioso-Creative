import { LanguageToggle } from "@/components/language-toggle";
import { T, useLanguage } from "@/components/language-provider";
import { useCursorWeight } from "@/hooks/use-cursor-weight";
import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Send,
  Trophy,
  X,
} from "lucide-react";

import logoAsset from "@/assets/nicioso-logo.png.asset.json";
import portfolioPdf from "@/assets/nicioso-portfolio-completo.pdf.asset.json";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ProjectGrid } from "@/components/project-gallery";
import { ThumbnailBento } from "@/components/thumbnail-bento";
import { ThumbStats } from "@/components/views-counter";
import { ProjectCardGrid } from "@/components/project-cards";
import { projects } from "@/lib/projects";
import { LogoCarousel } from "@/components/logo-carousel";
import { LogoMarquee } from "@/components/client-showcase";
import { NiciosoBolt } from "@/components/nicioso-bolt";
import { Asterisk } from "@/components/asterisk";
import { marcaVia, portfolioClients, portfolioInfluencers, portfolioTeams, VIA_NOTAS } from "@/lib/clients";
import { THUMBNAIL_PROJECTS } from "@/lib/thumbnail-projects";

export const WHATSAPP_URL = "https://wa.me/5562992178210";
export const EMAIL = "contato@nicioso.com";
const RESUME_URL = "/media/vinicios-alexander-curriculo.pdf";
const PORTRAIT_URL = "/media/nicioso-retrato.webp";

/* ---------------------------------- NAV ---------------------------------- */

export function JournalismName() {
  return <>N.<em>ot</em>.icioso</>;
}

const NAV_LINKS: { href?: string; to?: "/jornalismo" | "/thumbnails" | "/projetos"; label: import("react").ReactNode; key: string }[] = [
  { key: "sobre", href: "/#sobre", label: <T text="Sobre" /> },
  { key: "thumbnails", to: "/thumbnails", label: "Thumbnails" },
  { key: "projetos", to: "/projetos", label: <T text="Projetos" /> },
  { key: "jornalismo", to: "/jornalismo", label: <JournalismName /> },
  { key: "clientes", href: "/#clientes", label: <T text="Clientes" /> },
  { key: "contato", href: "/#contato", label: <T text="Contato" /> },
];

type NavItem = { href: string; label: import("react").ReactNode; key: string };

/** Menu do site. A proposta comercial usa o mesmo menu com âncoras próprias (`links`), botões extras
    (`actions`) e sem a troca de idioma. */
/** `contato`: troca o botão de WhatsApp por outro contato (ex.: e-mail na página em inglês para vagas). */
type Contato = { href: string; label: string };
export function Navbar({ links, actions, showLanguage = true, logoHref = "/#topo", contato }: { links?: NavItem[]; actions?: import("react").ReactNode; showLanguage?: boolean; logoHref?: string; contato?: Contato } = {}) {
  const { t } = useLanguage();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Fecha o menu com Esc ou tocando fora dele.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e: PointerEvent) => { if (!headerRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open]);
  const link = "text-muted-foreground transition-colors hover:text-primary";
  const close = () => setOpen(false);
  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${compact ? "pt-3" : "border-b border-border bg-background/80 backdrop-blur-md"}`}
    >
      <div
        className={`relative mx-auto flex items-center transition-all duration-500 ease-out ${compact ? "h-14 w-max gap-3 rounded-full border border-border bg-background/85 px-3 sm:px-5 shadow-lg backdrop-blur-md" : "h-16 w-full max-w-6xl justify-between gap-3 px-4 sm:px-6"}`}
      >
        <a href={logoHref} aria-label="Nicioso, início" onClick={close}>
          <img src={logoAsset.url} alt="Nicioso" className={`w-auto transition-all duration-500 ${compact ? "h-6" : "h-6 sm:h-8"}`} />
        </a>
        <nav
          aria-hidden={compact}
          className={`hidden items-center gap-8 overflow-hidden text-sm font-medium transition-all duration-500 md:flex ${compact ? "pointer-events-none max-w-0 opacity-0" : "max-w-xl opacity-100"}`}
        >
          {links ? links.map((l) => <a key={l.key} href={l.href} className={link}>{l.label}</a>) : (
            <>
              <a href="/#sobre" className={link}><T text="Sobre" /></a>
              <Link to="/thumbnails" className={link}>Thumbnails</Link>
              <Link to="/projetos" className={link}><T text="Projetos" /></Link>
              <Link to="/jornalismo" className={link}><JournalismName /></Link>
            </>
          )}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {showLanguage && <LanguageToggle />}
        {actions}
        <a
          href={contato?.href ?? WHATSAPP_URL}
          {...(contato ? {} : { target: "_blank", rel: "noreferrer" })}
          aria-label={contato?.label ?? t("Falar no WhatsApp")}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-3 py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 sm:px-4"
        >
          {contato ? <Mail className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
          <span className={compact ? "hidden" : "hidden sm:inline"}>{contato?.label ?? <T text="Falar no WhatsApp" />}</span>
          <span className={compact ? "hidden lg:inline" : "hidden"}>{contato?.label ?? "WhatsApp"}</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu-site"
          aria-label={open ? t("Fechar menu") : t("Abrir menu")}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${compact ? "" : "md:hidden"}`}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
        </div>
        {open && (
          <nav
            id="menu-site"
            aria-label={t("Menu")}
            className="menu-in absolute left-1/2 top-full mt-2 w-[min(calc(100vw-2rem),340px)] -translate-x-1/2 rounded-2xl border border-border bg-background p-2 shadow-2xl shadow-black/60"
          >
            <ul className="flex flex-col">
              {(links ?? NAV_LINKS).map((l: { key: string; label: import("react").ReactNode; href?: string; to?: "/jornalismo" | "/thumbnails" | "/projetos" }) => (
                <li key={l.key}>
                  {l.to ? (
                    <Link to={l.to} onClick={close} className="flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg font-bold transition-colors hover:bg-primary/10 hover:text-primary">
                      <span>{l.label}</span><ArrowUpRight className="h-4 w-4 text-primary" />
                    </Link>
                  ) : (
                    <a href={l.href} onClick={close} className="flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg font-bold transition-colors hover:bg-primary/10 hover:text-primary">
                      <span>{l.label}</span><ArrowDown className="h-4 w-4 text-primary" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <a
              href={contato?.href ?? WHATSAPP_URL}
              {...(contato ? {} : { target: "_blank", rel: "noreferrer" })}
              onClick={close}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 font-bold text-primary-foreground"
            >
              {contato ? <><Mail className="h-4 w-4" />{contato.label}</> : <><MessageCircle className="h-4 w-4" /><T text="Falar no WhatsApp" /></>}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

/* Fades sections in softly as they enter the screen. */
export function useRevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll<HTMLElement>("main section:not(#topo)");
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("reveal-in"); io.unobserve(e.target); }
      // Pela borda, não por porcentagem: seções muito altas (mais de ~8 telas) nunca chegavam a 12%
      // visível e ficavam invisíveis para sempre.
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------------------------------- HERO --------------------------------- */

export function WeightText({ text, heavy = false }: { text: string; heavy?: boolean }) {
  const { t } = useLanguage();
  const translated = t(text);
  const ref = useRef<HTMLSpanElement>(null);
  // heavy: só pesos fortes (repouso ~600, perto do cursor até 800), para textos em negrito.
  useCursorWeight(ref, heavy ? 700 : 200, 800);
  return (
    <span ref={ref} aria-label={translated}>
      {translated.split(" ").map((word, wi) => (
        <Fragment key={wi}>
          {/* Espaço fora da palavra: o título quebra entre palavras quando não cabe (ex.: em inglês no celular). */}
          {wi > 0 && " "}
          <span aria-hidden className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, i) => (
              <span key={i} data-c className={`hero-char inline-block ${heavy ? "hero-char-heavy" : ""}`}>{ch}</span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

/** Título no padrão do site: parte forte com o peso que reage ao cursor + destaque em serifada itálica verde. */
export function Titulo({ forte, destaque, className = "font-display text-4xl font-black tracking-tight sm:text-5xl", corDestaque = "text-primary", as: Tag = "h2" }: { forte: string; destaque?: string; className?: string; corDestaque?: string; as?: "h1" | "h2" | "h3" }) {
  return (
    <Tag className={className}>
      <WeightText text={forte} heavy />
      {destaque && <> <em className={`serif-accent ${corDestaque}`}>{destaque}</em></>}
    </Tag>
  );
}

/* ------------------------------ HERO FLOATERS ----------------------------- */

export type Floater = {
  kind: "asterisk" | "bolt";
  pos: import("react").CSSProperties;
  size: string;
  blur: number;
  opacity: number;
  spin: number; // segundos por volta; negativo gira ao contrário
  bob: number; // segundos por ciclo de flutuação
  depth: number; // quanto acompanha o cursor (paralaxe)
  front?: boolean; // passa à frente do retrato
  mobile?: boolean; // também aparece no celular
  mobileOnly?: boolean; // só no celular (posições pensadas para a coluna única)
  tone?: "primary" | "foreground";
};

/* Elementos desfocados e menores ficam "longe"; nítidos e com mais paralaxe ficam "perto". */
const FLOATERS: Floater[] = [
  { kind: "asterisk", pos: { right: "20%", top: "6%" }, size: "clamp(150px, 24vw, 340px)", blur: 18, opacity: 0.16, spin: 46, bob: 9, depth: 0.15, mobile: true },
  { kind: "asterisk", pos: { left: "-3%", top: "4%" }, size: "clamp(80px, 10vw, 150px)", blur: 7, opacity: 0.22, spin: -30, bob: 8, depth: 0.3, mobile: true, tone: "foreground" },
  { kind: "asterisk", pos: { left: "45%", top: "13%" }, size: "clamp(36px, 4.6vw, 70px)", blur: 0, opacity: 0.95, spin: -14, bob: 6, depth: 0.8 },
  { kind: "bolt", pos: { left: "50%", top: "80%" }, size: "clamp(28px, 3.2vw, 46px)", blur: 1.5, opacity: 0.75, spin: 22, bob: 7, depth: 0.55 },
  { kind: "asterisk", pos: { right: "11%", top: "17%" }, size: "clamp(26px, 3vw, 46px)", blur: 0, opacity: 1, spin: 11, bob: 5, depth: 1.2, front: true, mobile: true },
  { kind: "bolt", pos: { left: "2%", bottom: "12%" }, size: "clamp(60px, 8vw, 120px)", blur: 10, opacity: 0.22, spin: -34, bob: 10, depth: 0.25 },
  { kind: "asterisk", pos: { left: "53%", bottom: "5%" }, size: "clamp(30px, 3.6vw, 54px)", blur: 4, opacity: 0.5, spin: -17, bob: 7.5, depth: 0.65 },
  // Celular: nos espaços livres ao lado do título, acima e ao redor do retrato.
  { kind: "bolt", pos: { right: "17%", top: "24%" }, size: "30px", blur: 0, opacity: 0.9, spin: 18, bob: 6, depth: 0, mobileOnly: true },
  { kind: "asterisk", pos: { right: "-7%", top: "55%" }, size: "76px", blur: 6, opacity: 0.3, spin: -26, bob: 8, depth: 0, mobileOnly: true },
  { kind: "asterisk", pos: { left: "13%", top: "15%" }, size: "26px", blur: 0, opacity: 1, spin: 12, bob: 5.5, depth: 0, front: true, mobileOnly: true },
  { kind: "bolt", pos: { right: "3%", bottom: "16%" }, size: "44px", blur: 5, opacity: 0.4, spin: -20, bob: 7, depth: 0, mobileOnly: true },
];

/** Asteriscos e o símbolo da logo flutuando e girando no topo, com desfoque para profundidade
    e uma leve paralaxe com o cursor. Decorativo: parado para quem reduz movimento. */
export function HeroFloaters({ layer, floaters = FLOATERS, mobileExtras = true }: { layer: "back" | "front"; floaters?: Floater[]; mobileExtras?: boolean }) {
  const items = floaters.map((f, i) => ({ ...f, i })).filter((f) => (layer === "front") === !!f.front && (mobileExtras || !f.mobileOnly));
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${layer === "front" ? "z-20" : "z-0"}`}>
      {items.map((f) => (
        <div
          key={f.i}
          className={`hero-floater absolute ${f.mobileOnly ? "md:hidden" : f.mobile ? "" : "hidden md:block"}`}
          style={{ ...f.pos, width: f.size, height: f.size, "--depth": f.depth } as import("react").CSSProperties}
        >
          <div className="floater-bob h-full w-full" style={{ animationDuration: `${f.bob}s`, animationDelay: `${-f.i * 1.3}s` }}>
            <div
              className={`floater-spin h-full w-full ${f.tone === "foreground" ? "text-foreground" : "text-primary"}`}
              style={{
                animationDuration: `${Math.abs(f.spin)}s`,
                animationDirection: f.spin < 0 ? "reverse" : "normal",
                opacity: f.opacity,
                filter: f.blur ? `blur(${f.blur}px)` : undefined,
              }}
            >
              {f.kind === "asterisk" ? <Asterisk className="h-full w-full" /> : <NiciosoBolt className="h-full w-full" />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Repassa a posição do cursor (−1 a 1) para a paralaxe dos elementos flutuantes. */
export function useHeroParallax(ref: import("react").RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const my = ((e.clientY - r.top) / r.height) * 2 - 1;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--mx", mx.toFixed(3));
        el.style.setProperty("--my", my.toFixed(3));
      });
    };
    const onLeave = () => { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => { cancelAnimationFrame(frame); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); };
  }, [ref]);
}

type HeroProps = {
  /** Título em linhas; a última vem em itálico verde, como "histórias.". */
  title?: string[];
  intro?: import("react").ReactNode;
  actions?: import("react").ReactNode;
  /** Linha extra abaixo dos botões (a proposta mostra para quem é e a validade). */
  footnote?: import("react").ReactNode;
  /** Coluna da direita (padrão: o retrato). */
  figure?: import("react").ReactNode;
  /** Elementos flutuantes extras do celular, posicionados para o texto da home. */
  mobileFloaters?: boolean;
};

/** Retrato no arco, com nome e legenda (topo do site; na proposta comercial, na trajetória). */
/** `mobileCompact`: no celular, o rosto fica centrado no arco e a legenda sai de cima da foto (vai para baixo, fora da figura). */
export function PortraitFigure({ className = "mx-auto max-w-sm md:max-w-none", mobileCompact = false }: { className?: string; mobileCompact?: boolean }) {
  return (
    <figure className={`relative aspect-square w-full ${className}`}>
      <div className="absolute inset-x-8 bottom-0 top-12 overflow-hidden rounded-t-full border border-primary/30 bg-primary/[0.04]" aria-hidden="true">
        <div className="absolute left-1/2 top-1/3 h-2/3 w-2/3 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      </div>
      <img
        src={PORTRAIT_URL}
        alt="Retrato de Vinicios “Nicioso”"
        width={900}
        height={848}
        fetchPriority="high"
        decoding="async"
        className={`portrait-in absolute inset-x-0 bottom-0 w-full select-none ${mobileCompact ? "max-md:left-[9%] max-md:[mask-image:linear-gradient(to_right,#000_72%,transparent_97%)]" : ""}`}
        draggable={false}
      />
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background via-background/80 to-transparent ${mobileCompact ? "max-md:-right-[15%]" : ""}`} aria-hidden="true" />
      <figcaption className={`absolute bottom-6 left-2 right-2 border-b border-primary/40 pb-4 ${mobileCompact ? "max-md:hidden" : ""}`}>
        <p className="font-display text-xl font-bold">Vinicios <span className="font-serif italic text-primary">“Nicioso”</span></p>
        <p className="mt-1 text-xs text-muted-foreground"><T text="Design & Jornalismo · Brasília, DF" /></p>
      </figcaption>
    </figure>
  );
}

/** Topo do site. A proposta comercial usa o mesmo topo com título, texto e botões próprios. */
export function Hero({ title, intro, actions, footnote, figure, mobileFloaters = true }: HeroProps = {}) {
  const heroRef = useRef<HTMLElement>(null);
  useHeroParallax(heroRef);
  // Título padrão em duas linhas: "Design que / conta histórias." (o destaque fecha a segunda linha).
  const lines = title ?? ["Design que", "conta", "histórias."];
  const juntaFinal = !title;
  return (
    <section ref={heroRef} id="topo" className="grain relative overflow-hidden pt-16">
      <HeroFloaters layer="back" mobileExtras={mobileFloaters} />
      <div className={`mx-auto grid max-w-6xl items-center px-4 pb-12 sm:px-6 md:grid-cols-[1.2fr_1fr] md:gap-8 md:pt-12 lg:pt-16 print:grid-cols-[1.2fr_1fr] ${figure ? "gap-10 pt-12" : "gap-7 pt-6"}`}>
        <div className="relative z-10">
          <h1 className="font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl print:text-7xl">
            {juntaFinal ? (
              <>
                {lines.slice(0, -2).map((l) => <span key={l} className="block"><WeightText text={l} /></span>)}
                <span className="block"><WeightText text={lines[lines.length - 2] ?? ""} /> <em className="text-primary"><T text={lines[lines.length - 1] ?? ""} /></em></span>
              </>
            ) : (
              <>
                {lines.slice(0, -1).map((l) => <span key={l} className="block"><WeightText text={l} /></span>)}
                <em className="block text-primary"><T text={lines[lines.length - 1] ?? ""} /></em>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {intro ?? <><T text="Sou formado em Jornalismo e trabalho como designer. No fim, faço a mesma coisa:" />{" "}
            <strong className="font-semibold text-foreground"><T text="conto histórias." /></strong></>}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {actions ?? <>
            <Button asChild className="h-auto rounded-full px-6 py-3 font-bold">
              <Link to="/thumbnails"><T text="Ver thumbnails" /><ArrowUpRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" className="h-auto rounded-full px-6 py-3 font-bold hover:border-primary">
              <Link to="/jornalismo"><T text="Ler reportagens" /><FileText className="h-4 w-4" /></Link>
            </Button>
            <a href="/#sobre" className="group inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-bold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
              <T text="Minha trajetória" /><ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            </>}
          </div>
          {footnote}
        </div>
        {/* No celular o retrato vem primeiro e menor, para a foto e o título caberem juntos na primeira tela. */}
        {figure ?? (
          <div className="order-first md:order-none">
            <PortraitFigure mobileCompact className="mx-auto max-w-[15rem] md:max-w-none" />
            <p className="mt-3 text-center md:hidden">
              <span className="font-display text-lg font-bold">Vinicios <span className="font-serif italic text-primary">“Nicioso”</span></span>
              <span className="block text-xs text-muted-foreground"><T text="Design & Jornalismo · Brasília, DF" /></span>
            </p>
          </div>
        )}
      </div>
      <HeroFloaters layer="front" mobileExtras={mobileFloaters} />
    </section>
  );
}

/* -------------------------------- MARQUEE -------------------------------- */

const STATS = [
  "Direção de Arte",
  "Jornalismo",
  "Esportes & e-sports",
  "Edição de vídeo",
];

/* Cada metade repete a lista o bastante para ser mais larga que qualquer tela (até ~3000px);
   a faixa anda exatamente uma metade por ciclo, então o laço é contínuo e nunca fica vazio. */
const MARQUEE_REPEAT = 6;
const MARQUEE_SECONDS_PER_SET = 28;

export function StatsMarquee({ items = STATS }: { items?: string[] } = {}) {
  const half = Array.from({ length: MARQUEE_REPEAT }, () => items).flat();
  return (
    <div className="overflow-hidden border-y border-border bg-primary py-4">
      <div
        className="marquee-track flex w-max whitespace-nowrap"
        style={{ animationDuration: `${MARQUEE_SECONDS_PER_SET * MARQUEE_REPEAT}s` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 items-center gap-8 pr-8">
            {half.map((stat, i) => (
              <span
                key={i}
                className="flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-primary-foreground"
              >
                <T text={stat} />
                <span aria-hidden className="text-primary-foreground/60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- SECTION HEADER ----------------------------- */

function SectionHeader({
  title,
  description,
}: {
  title: import("react").ReactNode;
  description: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-4xl font-black tracking-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 leading-relaxed text-muted-foreground"><T text={description} /></p>
    </div>
  );
}

/* ------------------------------ PROJECTS ------------------------------ */

const PLACEHOLDER_PROJECTS = [
  { name: "Projeto 01" },
  { name: "Projeto 02" },
  { name: "Projeto 03" },
];

/** Até 6 projetos na home (2 linhas de 3); o restante fica em /projetos. Thumbnails já têm seção própria logo acima. */
const HOME_PROJECTS = projects.filter((p) => p.slug !== "thumbnails").slice(0, 6);
/** Projetos que só aparecem em /projetos: as capas deles abrem em leque no botão "Ver mais projetos". */
const MORE_PROJECTS = projects.filter((p) => p.slug !== "thumbnails" && !HOME_PROJECTS.includes(p));

export function ProjectsSection() {
  return (
    <section id="trabalhos" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-black tracking-tight sm:text-5xl"><T text="Outros" /> <em><T text="projetos" /></em></h2>
            <p className="mt-4 leading-relaxed text-muted-foreground"><T text="Direção de arte, identidade visual e design para o esporte." /></p>
          </div>
        </div>
        <ProjectCardGrid projects={HOME_PROJECTS} />
        <div className="mt-14 flex justify-center">
          <MoreProjectsButton covers={MORE_PROJECTS.slice(0, 3).map((p) => p.cover)} extra={MORE_PROJECTS.length} />
        </div>
      </div>
    </section>
  );
}

/** Botão "Ver mais projetos" com a pilha de capas que abre em leque no hover/foco. `label` já traduzido
    (a página em inglês da Floori passa o texto dela); `extra` mostra "+N". */
export function MoreProjectsButton({ covers, extra, label }: { covers: string[]; extra?: number; label?: string }) {
  return (
    <Link
      to="/projetos"
      className="group relative inline-flex items-center gap-5 overflow-hidden rounded-full border border-primary/50 py-3 pl-4 pr-7 font-bold text-foreground transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
      <span aria-hidden className="relative block h-10 w-[5.25rem]">
        {covers.slice(0, 3).map((src, k) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            className="more-stack absolute left-0 top-0 h-10 w-10 rounded-md object-cover shadow-lg shadow-black/40 ring-1 ring-black/20"
            style={{ "--i": k, zIndex: 3 - k } as import("react").CSSProperties}
          />
        ))}
      </span>
      <span className="relative flex items-baseline gap-2 transition-colors duration-300 group-hover:text-primary-foreground">
        {label ?? <T text="Ver mais projetos" />}
        {!!extra && <span className="text-sm font-medium opacity-70 tabular-nums">+{extra}</span>}
      </span>
      <ArrowUpRight aria-hidden className="relative h-5 w-5 text-primary transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground motion-reduce:transition-none" />
    </Link>
  );
}

export function LogosSection() {
  return (
    <section id="trabalhos" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeader title={<><T text="Logo" /> <em><T text="Design" /></em></>} description="Toda história começa com um sinal. Identidades que traduzem a essência de uma marca." />
      <LogoCarousel />
    </section>
  );
}

const MORE_WORK_TABS = [
  {
    id: "branding",
    label: "Branding",
    title: <><T text="Marcas com" /> <em><T text="personalidade" /></em></>,
    description: "Do primeiro conceito ao universo visual: marcas com voz própria e uma história para contar.",
  },
  {
    id: "social",
    label: "Social Media",
    title: <><T text="Design no ritmo" /> <em><T text="das redes" /></em></>,
    description: "A identidade encontra o dia a dia. Conteúdo visual para conectar marcas, torcidas e comunidades.",
  },
] as const;

/** Branding e Social Media numa só seção, com abas e grade fixa no lugar de dois carrosséis. */
export function MoreWorkSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = MORE_WORK_TABS[active]!;
  const onKeyDown = (event: import("react").KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowRight" ? 1 : -1) + MORE_WORK_TABS.length) % MORE_WORK_TABS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div role="tablist" aria-label={t("Outros trabalhos")} className="mb-10 inline-flex rounded-full border border-border bg-card/60 p-1">
          {MORE_WORK_TABS.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={i === active}
              aria-controls={`painel-${item.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${i === active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div key={tab.id} role="tabpanel" id={`painel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} className="tab-panel-in">
          <SectionHeader title={tab.title} description={tab.description} />
          <ProjectGrid projects={PLACEHOLDER_PROJECTS} category={tab.label} />
        </div>
      </div>
    </section>
  );
}

/** Selo de produção manual: argumento de venda, visível junto aos trabalhos. */
export function HandmadeBadge({ className = "" }: { className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-primary ${className}`}>
      <NiciosoBolt className="h-3.5 w-3.5" />
      <T text="Feito à mão · sem IA generativa" />
    </p>
  );
}

export function ThumbnailsSection() {
  return (
    <section id="thumbnails" className="scroll-mt-20 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeader title={<><T text="Histórias" /> <em><T text="à primeira vista" /></em></>} description="Uma imagem, um convite. Thumbnails para criadores de conteúdo de games e eSports." />
        {/* os números fecham a seção, ao lado do convite para a página completa */}
        <ThumbnailBento projects={THUMBNAIL_PROJECTS} rodape={<ThumbStats />} />
      </div>
    </section>
  );
}

/* -------------------------------- SOBRE -------------------------------- */

type CareerEntry = {
  year: string; period: string; duration?: string; company: string; role: string; location: string;
  summary: string; tags: string[]; award?: string;
};

// Textos a partir do currículo. "duration" só nos trabalhos encerrados, para não envelhecer.
const CAREER: CareerEntry[] = [
  {
    year: "2026", period: "jan/2026 — hoje", company: "442fx", role: "Diretor criativo e jornalista", location: "Remoto",
    summary: "Cofundei a 442fx, onde crio conteúdo visual e editorial para esporte e eSports: identidades visuais, thumbnails, campanhas e peças para redes sociais. Também pauto, entrevisto e escrevo reportagens.",
    tags: ["Direção criativa", "Jornalismo", "Thumbnails", "Identidade visual"],
  },
  {
    year: "2026", period: "jan/2026 — hoje", company: "Dia a Dia Atacadista", role: "Designer gráfico", location: "Brasília",
    summary: "Crio peças para campanhas sazonais e promoções do varejo: key visuals, posts, encartes e comunicação interna, adaptados para o digital e o impresso. Também apoio a produção de animações.",
    tags: ["Varejo", "Campanhas", "Encartes", "Motion"],
  },
  {
    year: "2025", period: "fev/2025 — fev/2026", duration: "1 ano e 1 mês", company: "Goiás Esporte Clube", role: "Designer gráfico", location: "Goiânia",
    summary: "Criei peças para o digital e o impresso, de identidades visuais a campanhas de sócio-torcedor e venda de ingressos. Nos dias de jogo, produzia conteúdo e operava os telões do estádio.",
    tags: ["Futebol", "Sócio-torcedor", "Dia de jogo", "Impresso"],
    award: "Melhor Social Media de Clube · Brand Bola Awards 2025",
  },
  {
    year: "2024", period: "abr/2024 — fev/2025", duration: "11 meses", company: "Floori.io", role: "Designer gráfico", location: "Delaware (EUA) · Remoto",
    summary: "Criei peças para redes sociais, e-mail marketing e comunicação da empresa, entre imagens, vídeos e GIFs. Desenhei elementos de interface pensados para engajamento e editei anúncios e VSLs.",
    tags: ["SaaS", "Anúncios", "E-mail marketing", "Vídeo"],
  },
  {
    year: "2020", period: "jan/2020 — hoje", company: "Nicioso", role: "Designer gráfico freelancer", location: "Remoto",
    summary: "Atendo clientes como Sofia Espanha, Clayver, Jovirone, Abelha e Nicole Diretora, com identidades visuais para negócios e eventos, criativos de anúncio e peças para redes sociais.",
    tags: ["Freelance", "Identidade visual", "Anúncios", "Redes sociais"],
  },
];

const LINKEDIN_URL = "https://www.linkedin.com/in/viniciosalexander/";

/** Experiência em linhas: ano | cargo, empresa e período | o que fiz e áreas. */
function CareerRows() {
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
        <h3 className="font-display text-3xl font-bold sm:text-4xl"><T text="Experiência" /></h3>
        <p className="max-w-xl leading-relaxed text-muted-foreground"><T text="Design, vídeo e jornalismo em esporte, eSports, varejo e tecnologia, sempre com cuidado em cada detalhe da entrega." /></p>
      </div>
      <ol className="mt-10 border-t border-border">
        {CAREER.map((e) => (
          <li key={e.company} className="group relative grid gap-x-8 gap-y-4 border-b border-border py-8 transition-colors duration-300 hover:bg-card/40 sm:grid-cols-[4.5rem_1fr] lg:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.25fr)] lg:px-3 print:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.25fr)] print:py-5">
            {/* ao passar o mouse: fio verde à esquerda, cargo em verde e um leve deslize */}
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none print:hidden" />
            <p className="font-display text-sm font-bold text-muted-foreground transition-colors group-hover:text-primary sm:pt-1.5">{e.year}</p>
            <div className="transition-transform duration-500 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
              <h4 className="font-display text-2xl font-bold leading-tight transition-colors duration-300 group-hover:text-primary"><T text={e.role} /></h4>
              <p className="mt-1.5 font-bold text-primary">{e.company}</p>
              <p className="mt-3 text-sm text-muted-foreground"><T text={e.period} />{e.duration && <> · <T text={e.duration} /></>}</p>
              <p className="mt-1 text-sm text-muted-foreground"><T text={e.location} /></p>
            </div>
            <div className="sm:col-start-2 lg:col-start-auto">
              <p className="leading-relaxed text-foreground/85"><T text={e.summary} /></p>
              {e.award && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                  <Trophy aria-hidden className="h-3.5 w-3.5 shrink-0" /><T text={e.award} />
                </p>
              )}
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Áreas">
                {e.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-border px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted-foreground transition-colors duration-300 group-hover:border-primary/40"><T text={tag} /></li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted-foreground print:hidden">
        <T text="Histórico completo" />{" "}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-foreground underline-offset-4 hover:text-primary hover:underline"><T text="ver perfil no LinkedIn" /><ArrowUpRight className="h-3.5 w-3.5" /></a>
      </p>
    </div>
  );
}

/* Ferramentas como ícones. Todos brancos: os da Adobe em sigla, no formato dos ícones dos apps;
   Blender e CapCut com o símbolo. */
const BLENDER_PATH = "M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626";
// CapCut: símbolo redesenhado em traço a partir do logo enviado pelo Vinicios.
const CAPCUT_PATH = "M18 7.6V6.2a1.6 1.6 0 0 0-1.6-1.6H3.6A1.6 1.6 0 0 0 2 6.2v1.4L22.8 19.6M18 16.4v1.4a1.6 1.6 0 0 1-1.6 1.6H3.6A1.6 1.6 0 0 1 2 17.8v-1.4L22.8 4.4";
const TOOLS: { name: string; sigla?: string }[] = [
  { name: "Photoshop", sigla: "Ps" },
  { name: "Illustrator", sigla: "Ai" },
  { name: "After Effects", sigla: "Ae" },
  { name: "Premiere", sigla: "Pr" },
  { name: "CapCut" },
  { name: "Blender" },
];

function ToolIcons() {
  return (
    <ul className="flex flex-wrap gap-2 pb-6" aria-label="Ferramentas">
      {TOOLS.map((tool) => (
        <li key={tool.name} className="group/tool relative">
          <span
            title={tool.name}
            className="grid h-10 w-10 place-items-center rounded-lg bg-card font-display text-base font-extrabold text-white ring-1 ring-border transition-[transform,box-shadow] duration-300 ease-out group-hover/tool:-translate-y-1 group-hover/tool:ring-primary/60 motion-reduce:transition-none motion-reduce:group-hover/tool:translate-y-0"
          >
            {tool.sigla ??
              (tool.name === "CapCut" ? (
                <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="round"><path d={CAPCUT_PATH} /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 fill-current"><path d={BLENDER_PATH} /></svg>
              ))}
            <span className="sr-only">{tool.name}</span>
          </span>
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-muted-foreground opacity-0 transition-opacity duration-200 group-hover/tool:opacity-100">{tool.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** Seta que sai pela diagonal e volta pelo canto oposto ao passar o mouse no botão (grupo "btn"). */
function SetaAnimada() {
  return (
    <span aria-hidden className="relative inline-block h-4 w-4 shrink-0 overflow-hidden">
      <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-300 ease-out group-hover/btn:-translate-y-4 group-hover/btn:translate-x-4 motion-reduce:transition-none" />
      <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 motion-reduce:transition-none" />
    </span>
  );
}

function AboutIntro() {
  return (
    <>
      <p className="text-lg leading-relaxed"><T text="Entre o design e o jornalismo, encontrei minha forma de contar histórias. Sou designer gráfico, formado em Jornalismo pela UnB, e acredito que boas ideias merecem mais do que uma boa execução: merecem personalidade." /></p>
      <p className="mt-5 leading-relaxed text-muted-foreground"><T text="Crio identidades, campanhas, peças digitais e experiências visuais que conectam marcas, pessoas e histórias. Do detalhe ao conceito, da tela ao estádio, gosto de transformar ideias em algo impossível de ignorar." /></p>
    </>
  );
}

/** `portrait`: retrato ao lado do texto (na proposta comercial, o topo mostra o canal do cliente). */
/** `compact`: versão da proposta comercial, só com a experiência (sem formação, ferramentas e idiomas). */
export function AboutSection({ compact = false, portrait = false, animatedTitle = false }: { compact?: boolean; portrait?: boolean; animatedTitle?: boolean } = {}) {
  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <div className={`mb-12 grid gap-6 lg:gap-20 print:mb-8 print:gap-20 ${portrait ? "items-end md:grid-cols-[1.15fr_1fr] print:grid-cols-[1.15fr_1fr]" : "lg:grid-cols-[1fr_1.15fr] print:grid-cols-[1fr_1.15fr]"}`}>
        <div>
          <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl">{animatedTitle ? <WeightText text="Minha" heavy /> : <T text="Minha" />} <em className="text-primary"><T text="trajetória." /></em></h2>
          {portrait && <div className="mt-6 max-w-xl"><AboutIntro /></div>}
        </div>
        {portrait ? <PortraitFigure className="mx-auto max-w-sm md:max-w-none print:mr-0 print:max-w-[22rem]" /> : <div className="max-w-xl"><AboutIntro /></div>}
      </div>
      {compact ? (
        <div className="border-t border-border pt-10 print:pt-6">
          <h3 className="mb-6 font-display text-2xl font-bold"><T text="Experiência" /></h3>
          <ol className="grid gap-x-12 sm:grid-cols-2 print:grid-cols-2">
            {CAREER.slice(0, 4).map((entry) => (
              <li key={entry.company} className="relative border-l border-primary/30 pb-8 pl-7">
                <span className="absolute -left-1 top-1 h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <p className="text-sm text-primary"><T text={entry.period} /></p>
                <h4 className="mt-2 font-display text-2xl font-bold">{entry.company}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground"><T text={entry.role} /><span className="block mt-1"><T text={entry.location} /></span></p>
                {entry.award && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                    <Trophy aria-hidden className="h-3.5 w-3.5 shrink-0" /><T text={entry.award} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <>
          <CareerRows />
          <div className="mt-14 grid gap-10 border-t border-border pt-10 sm:grid-cols-3 sm:gap-12">
            <div>
              <h3 className="mb-4 font-display text-2xl font-bold"><T text="Formação" /></h3>
              <p className="font-bold"><T text="Universidade de Brasília" /></p>
              <p className="mt-2 text-sm text-muted-foreground"><T text="Jornalismo · 2021–2025" /></p>
            </div>
            <div>
              <h3 className="mb-4 font-display text-2xl font-bold"><T text="Ferramentas" /></h3>
              <ToolIcons />
            </div>
            <div>
              <h3 className="mb-4 font-display text-2xl font-bold"><T text="Idiomas" /></h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-4"><dt><T text="Português" /></dt><dd className="text-muted-foreground"><T text="Nativo" /></dd></div>
                <div className="flex justify-between gap-4"><dt><T text="Inglês" /></dt><dd className="text-muted-foreground"><T text="Fluente" /></dd></div>
              </dl>
            </div>
          </div>
        </>
      )}
          <div className="mt-12 border-t border-border pt-8 print:hidden">
            <div className="flex flex-wrap gap-3">
              {/* botões: a seta sai pela diagonal e volta; no contornado, o verde preenche da esquerda */}
              <Button asChild size="lg" className="group/btn h-auto whitespace-normal px-5 py-3 font-bold transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0">
                <a href={portfolioPdf.url} target="_blank" rel="noopener noreferrer"><FileText /><T text="Portfólio completo em PDF" /><SetaAnimada /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="group/btn relative isolate h-auto overflow-hidden whitespace-normal px-5 py-3 font-bold transition-[transform,color,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-transparent hover:text-primary-foreground motion-reduce:hover:translate-y-0">
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                  <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover/btn:scale-x-100 motion-reduce:transition-none" />
                  <FileText /><T text="Currículo em PDF" /><SetaAnimada />
                </a>
              </Button>
            </div>
          </div>
    </section>
  );
}

/* ------------------------------- CLIENTES ------------------------------- */

export function ClientsSection() {
  return (
    <section id="clientes" className="scroll-mt-20 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeader title={<><T text="Quem confia" /> <em><T text="no meu trabalho" /></em></>} description="Marcas e criadores que fazem parte dessa história." />
        <h3 className="font-display text-2xl font-bold text-primary"><T text="Times" /></h3>
        <div className="mt-4"><LogoMarquee clients={portfolioTeams} label="Times" /></div>
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
          {VIA_NOTAS.map((n) => (
            <span key={n.via}><span className="text-primary">{marcaVia(n.via)}</span> <T text={n.texto} /></span>
          ))}
        </p>
        <h3 className="mt-10 font-display text-2xl font-bold text-primary"><T text="Empresas e agências" /></h3>
        <div className="mt-4"><LogoMarquee clients={portfolioClients} label="Empresas e agências" reverse /></div>
        <h3 className="mt-10 font-display text-2xl font-bold text-primary"><T text="Influenciadores" /></h3>
        <div className="mt-4"><LogoMarquee clients={portfolioInfluencers} label="Influenciadores" people /></div>
      </div>
    </section>
  );
}

/* -------------------------------- CONTATO -------------------------------- */

const contactSchema = z.object({
  name: z.string().trim().min(1, "Digite seu nome").max(100, "Nome muito longo"),
  email: z.string().trim().email("Digite um e-mail válido").max(255, "E-mail muito longo"),
  message: z.string().trim().min(1, "Escreva sua mensagem").max(1000, "Mensagem muito longa (máx. 1000 caracteres)"),
});

type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactSection() {
  const { t, language } = useLanguage();
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const result = contactSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: ContactErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    const text = encodeURIComponent(
      language === "en"
        ? `Hi, Nicioso! My name is ${result.data.name} (${result.data.email}).\n\n${result.data.message}`
        : `Olá, Nicioso! Meu nome é ${result.data.name} (${result.data.email}).\n\n${result.data.message}`,
    );
    window.open(`${WHATSAPP_URL}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
    form.reset();
  }

  const inputClass =
    "w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring";

  return (
    <section id="contato" className="grain relative scroll-mt-20 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight sm:text-5xl"> <T text="Seu próximo projeto" /> <em><T text="começa aqui!" /></em>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed opacity-90"> <T text="Me conte sua ideia: respondo pelo WhatsApp ou por e-mail. Orçamentos sem compromisso." /> </p>
          <div className="mt-8 space-y-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-background px-6 py-3 font-bold text-foreground transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5 text-primary" />
              <T text="Chamar no WhatsApp" />
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="flex flex-col gap-2 pt-2 text-sm font-medium">
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-background p-6 text-foreground shadow-2xl sm:p-8">
          <h3 className="font-display text-2xl font-black"><T text="Envie uma mensagem" /></h3>
          <p className="mt-1 text-sm text-muted-foreground"> <T text="Preencha e a mensagem chega direto no meu WhatsApp." /> </p>
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-semibold"><T text="Nome" /></label>
              <input id="name" name="name" type="text" placeholder={t("Seu nome")} className={inputClass} maxLength={100} />
              {errors.name && <p className="mt-1 text-xs font-medium text-destructive"><T text={errors.name} /></p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold"><T text="E-mail" /></label>
              <input id="email" name="email" type="email" placeholder={t("voce@email.com")} className={inputClass} maxLength={255} />
              {errors.email && <p className="mt-1 text-xs font-medium text-destructive"><T text={errors.email} /></p>}
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-semibold"><T text="Mensagem" /></label>
              <textarea id="message" name="message" rows={4} placeholder={t("Conte sobre seu projeto…")} className={inputClass} maxLength={1000} />
              {errors.message && <p className="mt-1 text-xs font-medium text-destructive"><T text={errors.message} /></p>}
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              <Send className="h-4 w-4" /> <T text="Enviar pelo WhatsApp" /> </button>
            {sent && (
              <p className="text-center text-sm font-medium text-primary"> <T text="Mensagem pronta! Se o WhatsApp não abriu, me chame direto no número acima." /> </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

/* --------------------------------- FOOTER -------------------------------- */

/* Rodapé: mesmos elementos flutuantes do topo, longe do texto (nada cobre título ou links). */
const FOOTER_FLOATERS: Floater[] = [
  { kind: "asterisk", pos: { left: "38%", top: "8%" }, size: "clamp(140px, 20vw, 300px)", blur: 18, opacity: 0.14, spin: 44, bob: 9, depth: 0.15, mobile: true },
  { kind: "asterisk", pos: { left: "53%", top: "52%" }, size: "clamp(34px, 4vw, 60px)", blur: 0, opacity: 0.95, spin: -14, bob: 6, depth: 0.9 },
  { kind: "bolt", pos: { left: "34%", top: "66%" }, size: "clamp(30px, 3.2vw, 46px)", blur: 1.5, opacity: 0.7, spin: 22, bob: 7, depth: 0.55 },
  { kind: "asterisk", pos: { left: "-2%", bottom: "6%" }, size: "clamp(70px, 9vw, 130px)", blur: 8, opacity: 0.2, spin: -30, bob: 8, depth: 0.3, tone: "foreground" },
  { kind: "asterisk", pos: { right: "5%", top: "4%" }, size: "34px", blur: 0, opacity: 1, spin: 12, bob: 5.5, depth: 0, mobileOnly: true },
  { kind: "bolt", pos: { right: "8%", top: "34%" }, size: "40px", blur: 4, opacity: 0.45, spin: -20, bob: 7, depth: 0, mobileOnly: true },
];

/** Ícone do X (antigo Twitter), desenhado à mão porque o pacote de ícones não tem a marca. */
function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
    </svg>
  );
}

/** Ícone do Behance, desenhado à mão. */
function BehanceLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M8.1 5.7c.65 0 1.29.06 1.92.18.54.11 1.05.33 1.51.64.43.29.77.69.99 1.16.24.55.36 1.16.34 1.76a3.3 3.3 0 0 1-.51 1.89 3.8 3.8 0 0 1-1.52 1.25 3.6 3.6 0 0 1 2.06 1.39c.47.71.71 1.55.68 2.4a4.15 4.15 0 0 1-.44 1.96 3.8 3.8 0 0 1-1.18 1.37 5.2 5.2 0 0 1-1.7.78 7.6 7.6 0 0 1-1.95.25H0V5.7h8.1Zm-.43 5.64c.53.02 1.05-.14 1.47-.45.39-.34.59-.85.54-1.37a1.76 1.76 0 0 0-.17-.86 1.37 1.37 0 0 0-.48-.52 1.9 1.9 0 0 0-.7-.26 4.4 4.4 0 0 0-.82-.07H3.07v3.53h4.6Zm.21 5.94c.3 0 .6-.03.9-.1.27-.06.53-.17.76-.33.23-.16.41-.37.53-.61.14-.31.21-.64.2-.98a1.96 1.96 0 0 0-.66-1.66 2.73 2.73 0 0 0-1.74-.5H3.07v4.18h4.81ZM15.36 5.71h5.95v1.45h-5.95V5.71Zm1.6 11.22c.5.47 1.2.71 1.9.68.55.02 1.09-.15 1.54-.48.36-.23.63-.58.78-.99h2.58a5.1 5.1 0 0 1-1.9 2.9 5.3 5.3 0 0 1-3.09.88 5.8 5.8 0 0 1-2.29-.43 4.9 4.9 0 0 1-1.72-1.21 5.7 5.7 0 0 1-1.08-1.88 7 7 0 0 1-.38-2.39c0-.8.13-1.6.4-2.35a5.3 5.3 0 0 1 5.08-3.6 4.9 4.9 0 0 1 2.38.56c.66.36 1.23.87 1.67 1.49.44.64.76 1.37.94 2.13.2.82.26 1.67.2 2.51h-7.7c-.06.79.19 1.57.69 2.19Zm3.13-5.43a2.07 2.07 0 0 0-1.64-.58c-.37-.01-.75.07-1.08.23a2.3 2.3 0 0 0-.7.57c-.17.21-.3.44-.37.7-.07.22-.11.44-.12.67h4.78a3.17 3.17 0 0 0-.87-1.59Z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/nicioso_/", Icon: Instagram },
  { label: "X", href: "https://x.com/nicioso", Icon: XLogo },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viniciosalexander/", Icon: Linkedin },
  { label: "Behance", href: "https://www.behance.net/nicioso", Icon: BehanceLogo },
];

const FOOTER_LINKS: { label: import("react").ReactNode; key: string; to?: "/" | "/thumbnails" | "/projetos" | "/jornalismo"; href?: string }[] = [
  { key: "inicio", to: "/", label: <T text="Início" /> },
  { key: "thumbnails", to: "/thumbnails", label: "Thumbnails" },
  { key: "projetos", to: "/projetos", label: <T text="Projetos" /> },
  { key: "jornalismo", to: "/jornalismo", label: <JournalismName /> },
  { key: "contato", href: "/#contato", label: <T text="Contato" /> },
];

/* Slogan: palavras em negrito (Bricolage, peso seguindo o cursor) intercaladas com itálico (Instrument Serif). */
const SLOGAN: Record<"pt" | "en" | "es", [string, "b" | "i"][][]> = {
  pt: [
    [["Se eu não", "b"], ["for além,", "i"]],
    [["não vou", "i"], ["ser melhor", "b"]],
    [["do que", "b"], ["sou hoje.", "i"]],
  ],
  en: [
    [["If I don't", "b"], ["go further,", "i"]],
    [["I won't", "i"], ["be better", "b"]],
    [["than", "b"], ["I am today.", "i"]],
  ],
  es: [
    [["Si no voy", "b"], ["más allá,", "i"]],
    [["no seré", "i"], ["mejor", "b"]],
    [["de lo que", "b"], ["soy hoy.", "i"]],
  ],
};

function FooterSlogan() {
  const { language } = useLanguage();
  const lines = SLOGAN[language];
  return (
    <h2 className="font-display text-[clamp(2rem,10.4vw,3rem)] leading-[1] tracking-tight sm:text-7xl" aria-label={lines.map((l) => l.map(([w]) => w).join(" ")).join(" ")}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden className="block">
          {line.map(([words, style], wi) => (
            <span key={wi}>
              {wi > 0 && " "}
              {style === "b" ? (
                <WeightText text={words} heavy />
              ) : (
                <em className="font-serif font-normal italic tracking-normal text-primary">{words}</em>
              )}
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}

/** `contato`: troca o "Vamos conversar" (WhatsApp) por outro contato. */
export function Footer({ contato, selo = true }: { contato?: Contato; selo?: boolean } = {}) {
  const ref = useRef<HTMLElement>(null);
  useHeroParallax(ref);
  const label = "text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground";
  const navLink = "text-sm font-bold uppercase tracking-wide transition-colors hover:text-primary";
  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-border">
      <HeroFloaters layer="back" floaters={FOOTER_FLOATERS} />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-14 px-4 pb-10 pt-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
        <div className="min-w-0">
          <FooterSlogan />
          <a href={contato?.href ?? WHATSAPP_URL} {...(contato ? {} : { target: "_blank", rel: "noreferrer" })} className="group mt-10 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wide hover:text-primary">
            {contato?.label ?? <T text="Vamos conversar" />}
            <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </a>
        </div>
        <div className="flex flex-col gap-8 lg:items-end lg:text-right">
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-3 lg:justify-end">
            {FOOTER_LINKS.map((l) =>
              l.to ? <Link key={l.key} to={l.to} className={navLink}>{l.label}</Link> : <a key={l.key} href={l.href} className={navLink}>{l.label}</a>,
            )}
          </nav>
          <div>
            <p className={label}><T text="Mande um salve!" /></p>
            <a href={`mailto:${EMAIL}`} className="mt-2 block font-display text-lg font-bold hover:text-primary">{EMAIL}</a>
          </div>
          <div>
            <p className={label}><T text="Onde estou" /></p>
            <p className="mt-2 font-display text-lg font-bold">Brasília, DF · <T text="Brasil" /></p>
          </div>
          <ul className="flex gap-3" aria-label="Redes sociais">
            {SOCIALS.map(({ label: name, href, Icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-2 border-t border-border px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        {selo ? <p><T text="Todas as peças apresentadas foram produzidas manualmente, sem o uso de IA generativa." /></p> : <span />}
        <p>© 2026 Vinicios “Nicioso”</p>
      </div>
    </footer>
  );
}
