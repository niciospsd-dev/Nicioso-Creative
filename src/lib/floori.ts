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

/** "What I can do for your team": cada linha liga o que foi feito na Floori ao que a empresa ganha. */
export const FLOORI_OFFER: { title: string; atFloori: string; forYou: string }[] = [
  {
    title: "Campaigns that feel like one brand",
    atFloori: "Social media, email marketing and ad pieces.",
    forYou: "A consistent visual system across every channel, so each new campaign starts fast and stays on brand.",
  },
  {
    title: "Video that sells",
    atFloori: "Video editing, from short ads to VSLs.",
    forYou: "Videos edited for each placement and stage of the funnel, from the first scroll to the full pitch.",
  },
  {
    title: "Pages built to convert",
    atFloori: "Landing pages and UI elements focused on engagement and conversion.",
    forYou: "Pages and interface pieces where every visual choice serves the next click.",
  },
  {
    title: "Design backed by research",
    atFloori: "Market and trend research supporting the marketing team.",
    forYou: "Creative decisions grounded in what your market is doing and where it is heading.",
  },
];

/** Por que eu: só fatos do currículo. */
export const FLOORI_WHY: { title: string; text: string }[] = [
  { title: "Remote-ready", text: "Worked remotely for a US-based SaaS company." },
  { title: "Fluent in English", text: "Clear communication with international teams." },
  { title: "Design + video", text: "Static, motion and video from the same hands, with fewer handoffs." },
  { title: "Designer & journalist", text: "A journalism degree means I think in stories and clear messages." },
];
