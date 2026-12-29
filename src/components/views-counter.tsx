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

/** Bloco de números da home, como um placar: visualizações em destaque, curtidas e vídeos embaixo.
    Os números contam rápido (1,2 s) quando o bloco aparece; dígitos de largura fixa para não tremer. */
export function ViewsCounter() {
  const { t, language } = useLanguage();
  const element = useRef<HTMLDivElement>(null);
  const progress = useCountUp(element, 1200);
  const lang = language === "en" ? "en" : "pt";
  const s = THUMBNAIL_STATS;
  const views = compactViews(countAtProgress(progress, s.views), lang);
  const likes = compactLikes(countAtProgress(progress, s.likes));
  const videos = String(countAtProgress(progress, s.videos));
  const data = s.asOf[lang].replace(/^(dados de|as of)\s*/i, "");
  const etiqueta = "flex items-center gap-2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground sm:text-[11px]";
  const placar = "font-display font-extrabold leading-[0.8] tracking-[-0.02em] tabular-nums [font-stretch:75%]";

  return (
    <div ref={element} className="flex h-full w-full flex-col" role="img" aria-label={statsLabel(t, lang)}>
      <div aria-hidden className="flex h-full flex-col">
        {/* faixa de cima, como a barra de um placar de transmissão */}
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 sm:px-7">
          <span className={etiqueta}><span className="h-1.5 w-1.5 bg-primary" /><span>Thumbnails<span className="hidden sm:inline"> · YouTube</span></span></span>
          <span className={`${etiqueta} tabular-nums`}><span className="hidden sm:inline">{lang === "en" ? "Updated " : "Atualizado "}</span>{data}</span>
        </div>

        <div className="flex flex-1 flex-col justify-end px-5 pb-5 pt-6 sm:px-7 sm:pt-7">
          <span className={etiqueta}>{lang === "en" ? "Total views" : "Visualizações"}</span>
          <span className={`${placar} mt-3 block text-[clamp(5.5rem,30vw,7.5rem)] text-primary sm:text-[10rem] lg:text-[12.5rem]`}>{views}</span>
        </div>

        {/* indicadores de apoio: menores, brancos, separados por fios */}
        <dl className="grid grid-cols-2 border-t border-border">
          {[
            { label: lang === "en" ? "Likes" : "Curtidas", value: likes },
            { label: lang === "en" ? "Videos" : "Vídeos", value: videos },
          ].map((item, i) => (
            <div key={item.label} className={`flex flex-col-reverse items-start gap-2 px-5 py-4 min-[400px]:flex-row min-[400px]:items-end min-[400px]:justify-between sm:px-7 ${i ? "border-l border-border" : ""}`}>
              <dt className={etiqueta}>{item.label}</dt>
              <dd className={`${placar} text-4xl text-foreground sm:text-5xl`}>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
