import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import { WeightText } from "@/components/portfolio";
import { compactLikes, compactViews, countAtProgress, THUMBNAIL_STATS } from "@/lib/thumbnail-stats";
import { StatNumber, statsLabel, useCountUp } from "@/components/views-counter";
import { FEATURED_VIDEO_URL, youtubeEmbedUrl } from "@/lib/featured-video";

/** Faixa verde própria para o vídeo, separada do feed e do restante da página. */
export function FeaturedVideo() {
  const embed = youtubeEmbedUrl(FEATURED_VIDEO_URL);
  return (
    <section className="grain relative border-y border-border bg-primary text-primary-foreground" aria-labelledby="video-title">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 id="video-title" className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text="Por que a thumb importa?" /></h2>
        <p className="mb-10 mt-4 max-w-xl text-lg text-primary-foreground/80"><T text="Antes do play, é a thumb que decide se alguém vai assistir." /></p>
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-primary-foreground/15 bg-background text-foreground shadow-2xl shadow-black/30">
          {embed ? (
            <iframe src={embed} title="Vídeo em destaque" className="h-full w-full" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-muted-foreground">
              <Play className="h-12 w-12" strokeWidth={1.25} aria-hidden />
              <span className="text-xs uppercase tracking-[0.2em]"><T text="vídeo em breve" /></span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function ViewsHighlight() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const progress = useCountUp(ref, 2000);
  const views = countAtProgress(progress, THUMBNAIL_STATS.views);
  const likes = countAtProgress(progress, THUMBNAIL_STATS.likes);
  const size = "text-[24vw] tracking-[-0.05em] sm:text-[12vw] lg:text-[10rem]";
  return (
    <section ref={ref} aria-label={statsLabel(t, language === "en" ? "en" : "pt")}>
      <div aria-hidden className="grid gap-10 sm:grid-cols-2 sm:gap-8">
        <div>
          <StatNumber text={compactViews(views, language === "en" ? "en" : "pt")} className={size} />
          <p className="mt-5 max-w-sm text-lg text-muted-foreground sm:text-xl"><T text="visualizações em vídeos que levam minhas thumbnails." /></p>
        </div>
        <div>
          <StatNumber text={compactLikes(likes)} className={size} />
          <p className="mt-5 max-w-sm text-lg text-muted-foreground sm:text-xl"><T text="curtidas de quem parou para assistir." /></p>
        </div>
      </div>
      <p aria-hidden className="mt-10 text-sm text-muted-foreground">
        {language === "en" ? `${THUMBNAIL_STATS.videos} videos with my thumbnails · ${THUMBNAIL_STATS.asOf.en}` : `${THUMBNAIL_STATS.videos} vídeos com thumbnails minhas · ${THUMBNAIL_STATS.asOf.pt}`}
      </p>
    </section>
  );
}

/* Simulação do feed do YouTube: as artes no tamanho real em que aparecem.
   Títulos e números ficam como barras neutras para não inventar dados dos vídeos.
   As thumbs se revezam nos espaços (pausa ao passar o mouse, parada com movimento reduzido). */
function TextSkeleton({ channel, compact = false }: { channel: string; compact?: boolean }) {
  return (
    <div className="min-w-0 flex-1 pt-0.5">
      <div className={`rounded-full bg-foreground/15 ${compact ? "h-2.5 w-[92%]" : "h-3 w-[90%]"}`} />
      <div className={`mt-2 rounded-full bg-foreground/15 ${compact ? "h-2.5 w-[60%]" : "h-3 w-[62%]"}`} />
      <p key={channel} className={`feed-swap truncate text-muted-foreground ${compact ? "mt-2 text-[11px]" : "mt-2.5 text-xs"}`}>{channel}</p>
      <div className={`rounded-full bg-foreground/10 ${compact ? "mt-1.5 h-2 w-1/3" : "mt-1.5 h-2.5 w-2/5"}`} />
    </div>
  );
}

type FeedItem = { name: string; imageUrl: string };
const HOME_SLOTS = 4;
const LIST_SLOTS = 4;
const SWAP_MIN_MS = 500;
const SWAP_MAX_MS = 1600;

/** Mantém N espaços preenchidos com itens do acervo e troca um espaço aleatório,
    em intervalos aleatórios, por uma thumb que não está à vista. */
function useRotatingSlots(pool: FeedItem[], slots: number, paused: boolean) {
  const [shown, setShown] = useState(() => pool.slice(0, slots).map((_, i) => i));
  useEffect(() => {
    if (paused || pool.length <= slots || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const tick = () => {
      if (!document.hidden) {
        setShown((cur) => {
          const free = pool.map((_, i) => i).filter((i) => !cur.includes(i));
          const copy = [...cur];
          copy[Math.floor(Math.random() * slots)] = free[Math.floor(Math.random() * free.length)]!;
          return copy;
        });
      }
      id = window.setTimeout(tick, SWAP_MIN_MS + Math.random() * (SWAP_MAX_MS - SWAP_MIN_MS));
    };
    id = window.setTimeout(tick, Math.random() * SWAP_MAX_MS);
    return () => window.clearTimeout(id);
  }, [paused, pool.length, slots]);
  return shown.map((i) => pool[i]!).filter(Boolean);
}

export function FeedPreview({ pool }: { pool: FeedItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.15 });
    io.observe(node);
    return () => io.disconnect();
  }, []);
  const paused = hovering || !visible;
  // Ordem diferente para a lista lateral, para os dois blocos não mostrarem as mesmas thumbs.
  const listPool = [...pool.slice(Math.floor(pool.length / 2)), ...pool.slice(0, Math.floor(pool.length / 2))];
  const home = useRotatingSlots(pool, HOME_SLOTS, paused);
  const list = useRotatingSlots(listPool, LIST_SLOTS, paused);
  if (!pool.length) return null;
  const lift = "relative transition-transform duration-300 ease-out hover:z-10 hover:scale-[1.06] motion-reduce:transition-none motion-reduce:hover:scale-100";
  return (
    <section ref={ref} className="border-y border-border bg-card/50" aria-labelledby="feed-title">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 id="feed-title" className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text="Como aparece no feed" /></h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground"><T text="A thumb precisa funcionar pequena. Estas são as mesmas artes no tamanho em que aparecem no YouTube." /></p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
          <div className="min-w-0">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary"><T text="Página inicial" /></p>
            <ul className="grid gap-x-4 gap-y-7 rounded-2xl border border-border bg-background/70 p-4 sm:grid-cols-2 sm:p-6">
              {home.map((p, slot) => (
                <li key={slot} className={`min-w-0 max-w-[360px] ${lift}`}>
                  <div className="overflow-hidden rounded-xl bg-card">
                    <img key={p.imageUrl} src={p.imageUrl} alt={`Thumbnail — ${p.name}`} decoding="async" className="feed-swap aspect-video w-full object-cover" />
                  </div>
                  <div className="mt-3 flex gap-3">
                    <span aria-hidden key={p.name} className="feed-swap flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">{p.name.charAt(0)}</span>
                    <TextSkeleton channel={p.name} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary"><T text="Vídeos sugeridos" /></p>
            <ul className="space-y-3 rounded-2xl border border-border bg-background/70 p-4">
              {list.map((p, slot) => (
                <li key={slot} className={`flex gap-2.5 ${lift} origin-left`}>
                  <div className="w-[168px] shrink-0 overflow-hidden rounded-lg bg-card">
                    <img key={p.imageUrl} src={p.imageUrl} alt="" decoding="async" className="feed-swap aspect-video w-full object-cover" />
                  </div>
                  <TextSkeleton channel={p.name} compact />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-xs text-muted-foreground/80"><T text="Simulação em tamanho real. Títulos e números dos vídeos foram omitidos." /></p>
      </div>
    </section>
  );
}
