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

/** Números das thumbnails na home, fora da grade. Variantes em teste (?numeros=a|b):
    a = faixa de colunas entre o título e a grade (como placar, com fios finos);
    b = no cabeçalho da seção, ao lado do título. Contagem rápida quando aparece na tela. */
export function ThumbStats({ variante }: { variante: string }) {
  const { t, language } = useLanguage();
  const element = useRef<HTMLDivElement>(null);
  const progress = useCountUp(element, 1200);
  const lang = language === "en" ? "en" : "pt";
  const s = THUMBNAIL_STATS;
  const views = compactViews(countAtProgress(progress, s.views), lang);
  const likes = compactLikes(countAtProgress(progress, s.likes));
  const videos = String(countAtProgress(progress, s.videos));
  const placar = "font-display font-extrabold leading-[0.8] tracking-[-0.02em] tabular-nums [font-stretch:75%]";
  const rotulo = "text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground";
  const L = (pt: string, en: string) => (lang === "en" ? en : pt);

  if (variante === "b") {
    return (
      <div ref={element} role="img" aria-label={statsLabel(t, lang)} className="lg:text-right">
        <div aria-hidden>
          <span className={`${placar} block text-[6.5rem] text-primary sm:text-[8rem]`}>{views}</span>
          <p className={`${rotulo} mt-3`}>{L("Visualizações", "Views")}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="font-bold text-foreground">{likes}</span> {L("curtidas", "likes")} <span className="mx-2 text-border">|</span>
            <span className="font-bold text-foreground">{videos}</span> {L("vídeos", "videos")}
          </p>
        </div>
      </div>
    );
  }

  const itens = [
    { valor: views, rotulo: L("Visualizações", "Views"), principal: true },
    { valor: likes, rotulo: L("Curtidas", "Likes"), principal: false },
    { valor: videos, rotulo: L("Vídeos", "Videos"), principal: false },
  ];
  return (
    <div ref={element} role="img" aria-label={statsLabel(t, lang)} className="mb-10">
      <dl aria-hidden className="grid grid-cols-2 border-y border-border sm:grid-cols-[2fr_1fr_1fr]">
        {itens.map((it, i) => (
          <div key={it.rotulo} className={`flex flex-col justify-end py-6 ${it.principal ? "col-span-2 border-b border-border sm:col-span-1 sm:border-b-0 sm:pr-8" : "px-0 sm:px-8"} ${i === 2 ? "border-l border-border pl-6" : ""} ${i === 1 ? "sm:border-l sm:border-border" : ""}`}>
            <dd className={`${placar} ${it.principal ? "text-[6.5rem] text-primary sm:text-[8rem] lg:text-[10rem]" : "text-6xl text-foreground lg:text-7xl"}`}>{it.valor}</dd>
            <dt className={`${rotulo} mt-4`}>{it.rotulo}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
