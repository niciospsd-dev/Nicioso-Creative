import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Download, Maximize2, MessageCircle } from "lucide-react";
import { Asterisk } from "@/components/asterisk";
import { FixedLanguage } from "@/components/language-provider";
import { EMAIL, Footer, Navbar, StatsMarquee, Titulo, useRevealOnScroll, WeightText, WHATSAPP_URL } from "@/components/portfolio";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { projects } from "@/lib/projects";
import { GALLERIES, SPORTS_COPY, SPORTS_LANGS, sportsLang, TREND_TAGS, type SportsCopy, type SportsLang } from "@/lib/sports";

/*
 * Design esportivo: página oculta (nenhum link do site aponta para cá, noindex), para candidaturas
 * em clubes, em espanhol, inglês e português. Link por idioma: /sports?lang=pt | en | es.
 * Textos em src/lib/sports.ts.
 */
export const Route = createFileRoute("/sports")({
  head: () => ({
    meta: [
      { title: SPORTS_COPY.es.meta },
      { name: "description", content: "Diseño deportivo: piezas para Goiás Esporte Clube y páginas de hinchas. Vinicios “Nicioso”, diseñador gráfico." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SportsPage,
});

const HTML_LANG: Record<SportsLang, string> = { es: "es", en: "en-US", pt: "pt-BR" };
const LANG_NAME: Record<SportsLang, string> = { es: "Español", en: "English (US)", pt: "Português (BR)" };
const RESUME: Record<SportsLang, string> = { es: "/cv/Vinicios-Alexander-CV-ES.pdf", en: "/cv/Vinicios-Alexander-Resume.pdf", pt: "/media/vinicios-alexander-curriculo.pdf" };
const art = (file: string) => `/media/${file}.webp`;

type Group = { key: string; title: string; files: string[] };
const groupsOf = (id: keyof typeof GALLERIES, c: SportsCopy): Group[] =>
  Object.entries(GALLERIES[id]).map(([key, files]) => ({ key, title: c.groups[key as keyof SportsCopy["groups"]], files }));
/* Proporção de cada arte já usada nos projetos: o que não é 4:5 aparece inteiro, sem corte. */
const RATIOS = new Map(projects.flatMap((p) => p.blocks ?? []).flatMap((b) => b.images).map((i) => [i.src, i.w / i.h]));
const fits45 = (src: string) => Math.abs((RATIOS.get(src) ?? 0.8) - 0.8) < 0.03;

function SportsPage() {
  const [lang, setLang] = useState<SportsLang>("es");
  useRevealOnScroll();
  useEffect(() => setLang(sportsLang(window.location.search)), []);
  const c = SPORTS_COPY[lang];
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = c.meta;
  }, [lang, c.meta]);

  const trocar = (next: SportsLang) => {
    setLang(next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);
  };

  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(c.subject)}`;
  const resume = RESUME[lang];
    const links = Object.entries(c.nav).map(([id, label]) => ({ key: id, href: `#${id}`, label: <span className="whitespace-nowrap">{label}</span> }));
  const toggle = (
    <div className="inline-flex shrink-0 items-center rounded-full border border-border p-0.5" role="group" aria-label="Idioma / Language">
      {SPORTS_LANGS.map((l) => (
        <button key={l} type="button" lang={HTML_LANG[l]} aria-pressed={l === lang} aria-label={LANG_NAME[l]} onClick={() => trocar(l)} className={`h-7 w-8 rounded-full text-xs font-bold uppercase transition-colors focus-visible:outline-2 focus-visible:outline-primary ${l === lang ? "bg-primary text-primary-foreground" : "hover:text-primary"}`}>
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <FixedLanguage language={lang}>
      <div className="min-h-screen bg-background font-sans text-foreground">
        <Navbar links={links} logoHref="/" showLanguage={false} actions={toggle} contato={{ href: mail, label: c.email }} />
        <main id="topo">
          <Hero c={c} mail={mail} resume={resume} />
          <StatsMarquee key={lang} items={c.marquee} />
          <Did c={c} />
          <Art key={`goias-${lang}`} id="goias" n="02" head={c.goias} groups={groupsOf("goias", c)} lang={lang} labels={c.gallery} />
          <Art key={`cruzeiro-${lang}`} id="cruzeiro" n="03" head={c.cruzeiro} groups={groupsOf("cruzeiro", c)} lang={lang} labels={c.gallery} tinted />
          <Art key={`fx442-${lang}`} id="fx442" n="04" head={c.fx442} groups={groupsOf("fx442", c)} lang={lang} labels={c.gallery} />
          <Training c={c} />
          <Closing c={c} mail={mail} resume={resume} />
        </main>
        <Footer selo={false} contato={{ href: mail, label: c.hero.cta }} />
      </div>
    </FixedLanguage>
  );
}

const PILE = ["goias/campeao", "blog-da-raposa/cruzeiro-x-pattico2", "goias/vitoria-gta-vi", "blog-da-raposa/finalssima", "goias/como-treinar-seu-dragao", "blog-da-raposa/palmeiras-x-cruzeiro", "goias/minecraft"];
const TILT = [0, -5, 4, -8];

/* Pilha de artes: a da frente passa sozinha; clicar ou usar as setas também passa. */
function Pile({ c }: { c: SportsCopy }) {
  const n = PILE.length;
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d: number) => setTop((t) => (t + d + n) % n);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => go(1), 3200);
    return () => window.clearInterval(id);
  }, [paused]);
  const btn = "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <figure className="mx-auto w-full max-w-[26rem]" aria-label={c.hero.stack} onPointerEnter={(e) => { if (e.pointerType === "mouse") setPaused(true); }} onPointerLeave={() => setPaused(false)}>
      <div className="relative mx-auto aspect-[4/5] w-[84%] cursor-pointer sm:w-full" onClick={() => go(1)}>
        <span aria-hidden className="absolute -inset-6 rounded-[2rem] bg-primary/15 blur-3xl" />
        {PILE.map((file, i) => {
          const d = (i - top + n) % n;
          const leaving = d === n - 1;
          const k = Math.min(d, 3);
          return (
            <img
              key={file}
              src={art(file)}
              alt={d === 0 ? c.hero.stack : ""}
              aria-hidden={d !== 0}
              draggable={false}
              loading={d < 3 ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full rounded-2xl border border-border object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] transition-[transform,opacity] duration-700 motion-reduce:transition-none"
              style={leaving
                ? { transform: "translate(-110%, 6%) rotate(-16deg)", opacity: 0, zIndex: 20 }
                : { transform: `translate(${k * 14}px, ${k * -12}px) rotate(${TILT[k]}deg) scale(${1 - k * 0.05})`, opacity: d < TILT.length ? 1 : 0, zIndex: 10 - d }}
            />
          );
        })}
      </div>
      <figcaption className="mt-7 flex items-center justify-center gap-4">
        <button type="button" className={btn} aria-label={c.gallery.prev} onClick={() => go(-1)}><ChevronLeft className="h-5 w-5" /></button>
        <span className="text-sm font-bold tabular-nums text-muted-foreground">{top + 1} / {n}</span>
        <button type="button" className={btn} aria-label={c.gallery.next} onClick={() => go(1)}><ChevronRight className="h-5 w-5" /></button>
      </figcaption>
    </figure>
  );
}

function Hero({ c, mail, resume }: { c: SportsCopy; mail: string; resume: string }) {
  const h = c.hero;
  const ghost = "group inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-bold text-muted-foreground transition-colors hover:text-primary";
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <div className="min-w-0">
          <h1 className="font-display text-[clamp(3.25rem,12vw,6.5rem)] font-black leading-[0.9] tracking-tight">
            <span className="block"><WeightText key={h.strong} text={h.strong} heavy /></span>
            <span className="mt-1 flex items-center gap-4">
              <em className="serif-accent text-primary">{h.accent}</em>
              <Asterisk className="floori-spin h-[0.3em] w-[0.3em] shrink-0 text-primary" />
            </span>
          </h1>
          <p className="mt-8 max-w-lg font-display text-2xl font-bold leading-snug sm:text-3xl">{h.lead} <em className="text-primary">{h.leadAccent}</em></p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-auto rounded-full px-6 py-3 font-bold"><a href={mail}>{h.cta}<ArrowRight /></a></Button>
            <a href="#goias" className={ghost}>{h.see}<ArrowDown className="h-4 w-4" /></a>
            <a href={resume} download className={ghost}>{h.resume}<Download className="h-4 w-4" /></a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 text-sm">
            {h.facts.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{label}</dt>
                <dd className="mt-1.5 font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Pile c={c} />
      </div>
    </section>
  );
}

function Head({ n, strong, accent, text }: { n: string; strong: string; accent: string; text?: string }) {
  return (
    <div className="mb-12 grid gap-6 lg:grid-cols-[auto_1fr_minmax(0,24rem)] lg:items-end lg:gap-10">
      <div className="flex items-baseline gap-4 lg:contents">
        <span aria-hidden className="font-serif text-5xl italic leading-none text-primary/70 sm:text-6xl lg:self-start">{n}</span>
        <Titulo key={strong} className="font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl" forte={strong} destaque={accent} />
      </div>
      {text && <p className="max-w-md leading-relaxed text-muted-foreground lg:justify-self-end">{text}</p>}
    </div>
  );
}

const CARD_ART = ["goias/vitoria-esmeraldina", "goias/bem-vindo-carille", "goias/josidith", "goias/olha-o-trem"];

function Did({ c }: { c: SportsCopy }) {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Head n="01" strong={c.did.strong} accent={c.did.accent} text={c.did.text} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {c.did.cards.map((card, i) => (
          <li key={i} className="group relative flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl border border-border p-6 transition-colors hover:border-primary/60 sm:p-8">
            <img src={art(CARD_ART[i] ?? "")} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover object-top opacity-70 blur-[4px] transition-[filter,opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:blur-[1px] motion-reduce:transition-none" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-transparent" />
            <span aria-hidden className="absolute right-6 top-4 font-serif text-7xl italic text-primary/50">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="relative font-display text-3xl font-bold leading-tight">{card.title}</h3>
            <p className="relative mt-3 max-w-md leading-relaxed text-foreground/75">{card.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const LIMIT = 8;

/* Galeria de um clube: filtros por tema, "ver todas" e ampliação no próprio site. */
function Art({ id, n, head, groups, lang, labels, tinted = false }: { id: string; n: string; head: { strong: string; accent: string; text: string; trends?: string }; groups: Group[]; lang: SportsLang; labels: SportsCopy["gallery"]; tinted?: boolean }) {
  const [filter, setFilter] = useState(-1);
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const items = groups.flatMap((g, gi) => g.files.map((file, k) => ({ file, src: art(file), gi, k, name: TREND_TAGS[file]?.[lang] ?? TREND_TAGS[file]?.en ?? `${g.title} ${k + 1}`, tag: TREND_TAGS[file]?.[lang] ?? TREND_TAGS[file]?.en })));
  // "Todas" intercala os tipos, para a primeira tela mostrar um pouco de cada.
  const list = filter < 0 ? [...items].sort((a, b) => a.k - b.k) : items.filter((i) => i.gi === filter);
  const shown = all ? list : list.slice(0, LIMIT);
  const current = open === null ? null : list[open];
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length));
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;
  const nav = "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 backdrop-blur hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  const select = (i: number) => { setFilter(i); setAll(false); };
  return (
    <section id={id} className={`scroll-mt-24 ${tinted ? "border-y border-border bg-card/40" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <Head n={n} strong={head.strong} accent={head.accent} text={head.text} />
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={labels.filter}>
          <button type="button" aria-pressed={filter < 0} onClick={() => select(-1)} className={chip(filter < 0)}>{labels.all} <span className="text-xs opacity-60">{items.length}</span></button>
          {groups.map((g, i) => (
            <button key={g.key} type="button" aria-pressed={filter === i} onClick={() => select(i)} className={chip(filter === i)}>{g.title} <span className="text-xs opacity-60">{g.files.length}</span></button>
          ))}
        </div>
        {groups[filter]?.key === "trends" && <p className="tab-panel-in mb-6 max-w-2xl font-display text-xl font-bold leading-snug text-primary">{head.trends}</p>}
        <ul key={filter} className="tab-panel-in grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {shown.map((it, i) => (
            <li key={it.file}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`${labels.open}: ${it.name}`} className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <img src={it.src} alt={it.name} loading="lazy" decoding="async" className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none ${fits45(it.src) ? "object-cover" : "object-contain"}`} />
                {it.tag && <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur sm:text-[11px]">{it.tag}</span>}
                <span aria-hidden className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100"><Maximize2 className="h-4 w-4" /></span>
              </button>
            </li>
          ))}
        </ul>
        {shown.length < list.length && (
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={() => setAll(true)} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-bold transition-colors hover:border-primary hover:text-primary">{labels.more} {list.length}<ArrowDown className="h-4 w-4" /></button>
          </div>
        )}
      </div>
      <Dialog open={!!current} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          aria-describedby={undefined}
          className="max-w-[min(92vw,44rem)] border-border bg-background p-3 sm:p-4"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
            if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          }}
        >
          {current && (<>
            <DialogTitle className="sr-only">{current.name}</DialogTitle>
            <div className="relative">
              <img key={current.src} src={current.src} alt={current.name} className="max-h-[78vh] w-full rounded-lg object-contain" />
              <button type="button" onClick={() => step(-1)} aria-label={labels.prev} className={`${nav} left-2`}><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => step(1)} aria-label={labels.next} className={`${nav} right-2`}><ChevronRight className="h-5 w-5" /></button>
            </div>
            <p className="px-1 pt-2 font-display text-lg font-bold">{groups[current.gi]?.title}{current.tag && <span className="text-primary"> · {current.tag}</span>}<span className="ml-3 text-sm font-normal tabular-nums text-muted-foreground">{(open ?? 0) + 1} / {list.length}</span></p>
          </>)}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Training({ c }: { c: SportsCopy }) {
  const t = c.training;
  return (
    <section id="training" className="border-t border-border mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Head n="05" strong={t.strong} accent={t.accent} text={t.degree} />
      <div className="grid gap-12 border-t border-border pt-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h3 className="mb-5 font-display text-2xl font-bold">{t.courses}</h3>
          <ul className="space-y-3 text-muted-foreground">{t.list.map((course) => <li key={course} className="border-l border-primary/40 pl-4">{course}</li>)}</ul>
        </div>
        <div>
          <h3 className="mb-5 font-display text-2xl font-bold">{t.tools}</h3>
          <ul className="flex flex-wrap gap-2">{["Photoshop", "Illustrator", "After Effects", "Premiere", "CapCut", "Blender"].map((tool) => <li key={tool} className="rounded-full border border-border px-4 py-2 text-sm font-bold">{tool}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Closing({ c, mail, resume }: { c: SportsCopy; mail: string; resume: string }) {
  const k = c.closing;
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <h2 className="font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">{k.strong} <em className="serif-accent">{k.accent}</em></h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">{k.text}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="secondary" className="h-auto rounded-full px-6 py-3 font-bold"><a href={mail}>{c.email}<ArrowRight /></a></Button>
          <Button asChild size="lg" variant="secondary" className="h-auto rounded-full px-6 py-3 font-bold"><a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><MessageCircle />{k.whatsapp}</a></Button>
          <Button asChild size="lg" variant="secondary" className="h-auto rounded-full px-6 py-3 font-bold"><a href={resume} download>{c.hero.resume}<Download /></a></Button>
        </div>
      </div>
    </section>
  );
}
