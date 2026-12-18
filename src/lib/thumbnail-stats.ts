/** Números dos vídeos que levam thumbs do Nicioso, informados pelo dono (print do painel).
    São valores fixos de uma data: não sugerem dados ao vivo. Atualize os quatro campos juntos. */
export const THUMBNAIL_STATS = {
  views: 5_020_000,
  likes: 430_660,
  videos: 170,
  asOf: { pt: "dados de 18/12/2026", en: "as of Dec 18, 2026" },
} as const;

export const THUMBNAIL_VIEW_MILESTONE = THUMBNAIL_STATS.views;

/** Valor animado (ease-out) a caminho do alvo; nunca passa do número informado. */
export function countAtProgress(progress: number, target: number = THUMBNAIL_VIEW_MILESTONE) {
  const bounded = Math.max(0, Math.min(1, progress));
  return Math.round(target * (1 - (1 - bounded) ** 3));
}

type Lang = "pt" | "en";
const locale = (lang: Lang) => (lang === "pt" ? "pt-BR" : "en-US");

/** 4_850_000 → "4,85" (pt) / "4.85" (en), em milhões, sempre com 2 casas. */
export function millions(value: number, lang: Lang) {
  return (value / 1_000_000).toLocaleString(locale(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 424_330 → "424" (milhares, arredondado para baixo para não inflar o número). */
export function thousands(value: number) {
  return String(Math.floor(value / 1000));
}

/** Formato compacto usado em todo o site: "4,85M" (pt) / "4.85M" (en) e "424K". */
export function compactViews(value: number, lang: Lang) {
  return `${millions(value, lang)}M`;
}
export function compactLikes(value: number) {
  return `${thousands(value)}K`;
}
