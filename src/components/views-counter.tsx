import { T, useLanguage } from "@/components/language-provider";
import { useEffect, useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import { useCursorWeight } from "@/hooks/use-cursor-weight";
import { compactLikes, compactViews, countAtProgress, millions, thousands, THUMBNAIL_STATS } from "@/lib/thumbnail-stats";

/** Progresso 0→1 da contagem, disparado uma vez ao aparecer na tela (direto em 1 com movimento reduzido). */
export function useCountUp(ref: RefObject<HTMLElement | null>, duration = 2200) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setProgress(1); return; }
      const start = performance.now();
      const tick = (time: number) => {
        const p = Math.min((time - start) / duration, 1);
        setProgress(p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.25 });
    observer.observe(node);
    // Ao imprimir (ou salvar em PDF) mostra o número final, mesmo sem ter rolado até aqui.
    const onPrint = () => { observer.disconnect(); cancelAnimationFrame(frame); flushSync(() => setProgress(1)); };
    window.addEventListener("beforeprint", onPrint);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("beforeprint", onPrint); };
  }, [ref, duration]);
  return progress;
}

/** Texto acessível com os números completos, usado no lugar dos dígitos animados. */
export function statsLabel(_t: (s: string) => string, language: "pt" | "en") {
  const s = THUMBNAIL_STATS;
  return language === "en"
    ? `${millions(s.views, "en")} million views and ${thousands(s.likes)}K likes on ${s.videos} videos, ${s.asOf.en}`
    : `${millions(s.views, "pt")} milhões de visualizações e ${thousands(s.likes)} mil curtidas em ${s.videos} vídeos, ${s.asOf.pt}`;
}

/** Número de estatística: letras que engordam perto do cursor, como o título do topo. */
export function StatNumber({ text, className = "", heavy = false }: { text: string; className?: string; heavy?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCursorWeight(ref, heavy ? 650 : 200, 800);
  return (
    <span ref={ref} aria-hidden className={`block whitespace-nowrap font-display leading-none tracking-tight text-primary tabular-nums ${className}`}>
      {Array.from(text).map((ch, i) => <span key={i} data-c className="hero-char inline-block">{ch}</span>)}
    </span>
  );
}

/** Um par número + rótulo, com o mesmo visual para views, curtidas e vídeos. */
export function Stat({ value, label, size, labelClassName = "" }: { value: string; label: string; size: string; labelClassName?: string }) {
  return (
    <div className="min-w-0">
      <StatNumber text={value} className={size} />
      <p className={`mt-3 text-xs font-bold uppercase tracking-wide text-muted-foreground sm:text-sm ${labelClassName}`}><T text={label} /></p>
    </div>
  );
}

/** Contador mecânico: cada dígito rola de 0 até o valor final quando o bloco aparece. */
function Odometer({ text, start, className = "" }: { text: string; start: boolean; className?: string }) {
  return (
    <span aria-hidden className={`inline-flex font-display leading-none tracking-tight tabular-nums ${className}`}>
      {Array.from(text).map((ch, i) => {
        const d = Number.parseInt(ch, 10);
        if (Number.isNaN(d)) return <span key={i}>{ch}</span>;
        return (
          <span key={i} className="relative inline-block h-[1em] overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-[2200ms] ease-[cubic-bezier(.2,.9,.1,1)] motion-reduce:transition-none"
              style={{ transform: `translateY(-${start ? d + 10 : 0}em)`, transitionDelay: `${i * 120}ms` }}
            >
              {Array.from({ length: 20 }, (_, k) => <span key={k} className="h-[1em]">{k % 10}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Bloco de números da home. Variantes em teste (?views=a|b|c): placa verde, contador mecânico, letreiro. */
export function ViewsCounter() {
  const { t, language } = useLanguage();
  const element = useRef<HTMLDivElement>(null);
  const progress = useCountUp(element);
  const [variante, setVariante] = useState("a");
  useEffect(() => setVariante(new URLSearchParams(location.search).get("views") ?? "a"), []);
  const lang = language === "en" ? "en" : "pt";
  const s = THUMBNAIL_STATS;
  const viewsFinal = compactViews(s.views, lang);
  const likesFinal = compactLikes(s.likes);
  const data = lang === "en" ? s.asOf.en : s.asOf.pt;

  if (variante === "b") {
    // contador mecânico + frase editorial
    return (
      <div ref={element} className="relative w-full" role="img" aria-label={statsLabel(t, lang)}>
        <div aria-hidden className="pointer-events-none absolute -left-6 top-4 h-48 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div aria-hidden className="relative">
          <p className="text-lg text-muted-foreground sm:text-xl">{lang === "en" ? "My thumbnails have already added up to" : "Minhas thumbnails já somam"}</p>
          <Odometer start={progress > 0} text={viewsFinal} className="mt-2 text-[5rem] font-extrabold text-foreground sm:text-8xl lg:text-[8.5rem] [&>span:last-child]:text-primary" />
          <p className="mt-2 font-serif text-3xl italic text-primary sm:text-4xl">{lang === "en" ? "views" : "de visualizações"}</p>
          <p className="mt-5 text-sm text-muted-foreground">{lang === "en" ? `${likesFinal} likes · ${s.videos} videos · ${data}` : `${likesFinal} curtidas · ${s.videos} vídeos · ${data}`}</p>
        </div>
      </div>
    );
  }

  if (variante === "c") {
    // letreiro: o número corre pela faixa, sem parar
    const item = (
      <span className="flex shrink-0 items-center gap-6 pr-6">
        <span className="font-display text-7xl font-extrabold text-primary sm:text-8xl">{viewsFinal}</span>
        <span className="font-display text-7xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_var(--color-primary)] sm:text-8xl">{lang === "en" ? "VIEWS" : "VIEWS"}</span>
        <span className="text-5xl text-primary">✱</span>
      </span>
    );
    return (
      <div ref={element} className="relative w-full overflow-hidden" role="img" aria-label={statsLabel(t, lang)}>
        <div aria-hidden className="-mx-6 sm:-mx-7">
          <div className="flex w-max animate-[marquee_14s_linear_infinite] motion-reduce:animate-none">{item}{item}{item}{item}</div>
        </div>
        <div aria-hidden className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="text-sm font-bold uppercase tracking-[0.16em]">{lang === "en" ? "Views on videos with my thumbnails" : "Visualizações em vídeos com minhas thumbnails"}</p>
          <p className="text-sm text-muted-foreground">{lang === "en" ? `${likesFinal} likes · ${s.videos} videos · ${data}` : `${likesFinal} curtidas · ${s.videos} vídeos · ${data}`}</p>
        </div>
      </div>
    );
  }

  // placa verde: o bloco inteiro vira o destaque, número escuro sobre o verde
  const views = countAtProgress(progress, s.views);
  return (
    <div ref={element} data-placa className="relative w-full" role="img" aria-label={statsLabel(t, lang)}>
      <div aria-hidden className="relative">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/70">{lang === "en" ? "Views on videos with my thumbnails" : "Visualizações em vídeos com minhas thumbnails"}</p>
        <StatNumber heavy text={compactViews(views, lang)} className="mt-3 text-[5rem] !text-primary-foreground sm:text-8xl lg:text-[8.5rem]" />
        <p className="mt-4 text-sm font-medium text-primary-foreground/75">{lang === "en" ? `${likesFinal} likes · ${s.videos} videos · ${data}` : `${likesFinal} curtidas · ${s.videos} vídeos · ${data}`}</p>
      </div>
    </div>
  );
}
