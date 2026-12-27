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
export function StatNumber({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCursorWeight(ref);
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

/** Bloco de números da home: visualizações e curtidas, lado a lado, contando juntas. */
export function ViewsCounter() {
  const { t, language } = useLanguage();
  const element = useRef<HTMLDivElement>(null);
  const progress = useCountUp(element);
  const views = countAtProgress(progress, THUMBNAIL_STATS.views);
  const likes = countAtProgress(progress, THUMBNAIL_STATS.likes);
  const size = "text-5xl sm:text-6xl lg:text-7xl";

  return (
    <div ref={element} className="relative w-full" role="img" aria-label={statsLabel(t, language === "en" ? "en" : "pt")}>
      <div aria-hidden className="pointer-events-none absolute left-0 top-1/2 h-40 w-64 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div aria-hidden className="relative grid grid-cols-2 gap-6">
        <Stat value={compactViews(views, language === "en" ? "en" : "pt")} label="Visualizações" size={size} />
        <Stat value={compactLikes(likes)} label="Curtidas" size={size} />
      </div>
      <p aria-hidden className="relative mt-4 text-xs text-muted-foreground">
        {language === "en" ? `On ${THUMBNAIL_STATS.videos} videos with my thumbnails · ${THUMBNAIL_STATS.asOf.en}` : `Em ${THUMBNAIL_STATS.videos} vídeos com minhas thumbnails · ${THUMBNAIL_STATS.asOf.pt}`}
      </p>
    </div>
  );
}
