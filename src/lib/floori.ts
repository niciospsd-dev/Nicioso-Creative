/*
 * Conteúdo da página oculta /floori (Floori Experience), em inglês.
 *
 * Para adicionar um trabalho em "Selected Work": preencha `media` de um espaço reservado abaixo
 * (ou acrescente um item novo). Enquanto `media` estiver vazio, a página mostra o espaço reservado.
 * Arquivos em public/media/floori/ (ex.: media: { kind: "image", src: "/media/floori/post-01.webp", alt: "..." }).
 */

export type WorkFormat = "social" | "email" | "landing" | "ads" | "video" | "ui";

export const FORMAT_LABEL: Record<WorkFormat, string> = {
  social: "Social media",
  email: "Email marketing",
  landing: "Landing pages",
  ads: "Ads",
  video: "Video",
  ui: "UI",
};

export type WorkMedia =
  /** Imagem (webp/jpg/png). */
  | { kind: "image"; src: string; alt: string }
  /** Vídeo hospedado no site (mp4/webm). Toca mudo em loop; `poster` é a capa. */
  | { kind: "video"; src: string; poster?: string; alt: string }
  /** Vídeo do YouTube (só o id: youtube.com/watch?v=<id>). */
  | { kind: "youtube"; id: string; alt: string };

export type WorkItem = {
  format: WorkFormat;
  /** Proporção do quadro: 16:9 (vídeo, landing), 4:5 (feed), 9:16 (stories/reels), 1:1. */
  ratio: "16/9" | "4/5" | "9/16" | "1/1";
  title?: string;
  caption?: string;
  media?: WorkMedia;
};

/** Espaços reservados: um por formato, em proporções variadas. Troque/adicione à vontade. */
export const FLOORI_WORK: WorkItem[] = [
  { format: "video", ratio: "16/9" },
  { format: "social", ratio: "4/5" },
  { format: "landing", ratio: "16/9" },
  { format: "email", ratio: "9/16" },
  { format: "ads", ratio: "1/1" },
  { format: "ui", ratio: "4/5" },
  { format: "video", ratio: "9/16" },
  { format: "social", ratio: "1/1" },
];

/** Áreas de atuação (só o que foi de fato feito na Floori). */
export const FLOORI_EXPERTISE: { title: string; text: string; tags: string[] }[] = [
  {
    title: "Campaign design",
    text: "Visual pieces for social media, email marketing and paid ads, built to work as one system across channels.",
    tags: ["Social media", "Email marketing", "Ads"],
  },
  {
    title: "Video editing",
    text: "Editing across formats, from short-form ads to long-form VSLs.",
    tags: ["Short-form ads", "VSLs"],
  },
  {
    title: "Landing pages & UI",
    text: "Landing page design and UI elements focused on engagement and conversion.",
    tags: ["Landing pages", "UI elements", "Conversion"],
  },
  {
    title: "Market research",
    text: "Supporting the marketing team with market and trend research.",
    tags: ["Market", "Trends"],
  },
];
