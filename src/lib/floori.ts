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

const m = (f: string) => `/media/floori/${f}`;

/** VSL em destaque (YouTube, não listado) e o vídeo secundário ao lado. */
export const FLOORI_FEATURED_VIDEO = { id: "lPnKFUa4PmQ", title: "VSL · 4 Easy Steps", caption: "Video sales letter edited at Floori." };
export const FLOORI_SECOND_VIDEO = { id: "gHKupHPkPBo", title: "VSL · Brazilian market", caption: "Portuguese-language VSL." };

/**
 * Peças estáticas da galeria (abrem ampliadas). Sem `media`, o item vira um espaço reservado
 * ("Coming soon"), útil para formatos que ainda vão chegar (email, landing, UI).
 */
export const FLOORI_WORK: WorkItem[] = [
  { format: "ads", ratio: "1/1", title: "Google Ads", media: { kind: "image", src: m("google-merced.webp"), alt: "Google display ad: Loved by pets" } },
  { format: "ads", ratio: "1/1", title: "Meta Ads", media: { kind: "image", src: m("meta-08.webp"), alt: "Meta ad: Designed for pets" } },
  { format: "social", ratio: "1/1", title: "Social media", media: { kind: "image", src: m("social-thanksgiving.webp"), alt: "Thanksgiving social post: Thanksgiving is always better together" } },
  { format: "ads", ratio: "1/1", title: "Google Ads", media: { kind: "image", src: m("google-ithaca.webp"), alt: "Google display ad: For your family" } },
  { format: "ads", ratio: "1/1", title: "Meta Ads", media: { kind: "image", src: m("meta-15.webp"), alt: "Meta ad: Redeem your 5% off" } },
  { format: "ads", ratio: "1/1", title: "Google Ads", media: { kind: "image", src: m("google-geneva.webp"), alt: "Google display ad: Install. Enjoy. Repeat." } },
  { format: "ads", ratio: "1/1", title: "Meta Ads", media: { kind: "image", src: m("meta-04.webp"), alt: "Meta ad: Try before you buy, free shipping on samples" } },
  { format: "ads", ratio: "1/1", title: "Google Ads", media: { kind: "image", src: m("google-myrtle-beach.webp"), alt: "Google display ad: Flat-rate $199 USA ship" } },
];

/** Pesquisa de mercado (deck em PDF, 56 páginas): só as páginas feitas por mim e uma de análise. */
export const FLOORI_RESEARCH = {
  title: "Top 50 Rug Ads",
  subtitle: "A guide to creating high-impact campaigns",
  text: "A research guide I built analyzing 50 rug ads across Facebook and Instagram: engagement, audience, the features behind each ad, the top hooks and best practices for carousels.",
  /** Usado na captação de leads da Floori. */
  role: "Lead generation",
  roleText: "Built as Floori's gated lead-generation content: market insight valuable enough to open the conversation with sales.",
  stats: [
    { value: 50, label: "Ads analyzed" },
    { value: 56, label: "Pages" },
    { value: 2, label: "Platforms" },
    { value: 5, label: "Top hooks" },
  ],
  /** Os 5 "top hooks" do guia (página Top Hooks). */
  hooks: [
    "Our rug is NOT like other rugs",
    "My husband almost didn’t let me buy this, until…",
    "The rug of your dreams has arrived",
    "I’m obsessed with rugs.com",
    "The best invention for your home",
  ],
  slides: [
    { src: m("research-01.webp"), alt: "Cover: Top 50 Rug Ads, a guide to creating high-impact campaigns" },
    { src: m("research-02.webp"), alt: "Ad analysis page: engagement metrics, audience and ad features" },
    { src: m("research-03.webp"), alt: "Top hooks: five opening lines used by the best rug ads" },
    { src: m("research-04.webp"), alt: "Carousel ads: five best practices" },
    { src: m("research-05.webp"), alt: "Closing page: Floori AI Room Visualizer for rug e-commerce" },
  ],
};

/** Fora da Floori: edições recentes (vídeos verticais hospedados no site, 9:16, em português). */
export const RECENT_EDITS: { src: string; poster: string; alt: string }[] = [
  { src: m("edit-01.mp4"), poster: m("edit-01.webp"), alt: "Vertical video edit with animated captions: a streamer talking to camera" },
  { src: m("edit-02.mp4"), poster: m("edit-02.webp"), alt: "Vertical video edit with captions: a creator reviewing a product on camera" },
  { src: m("edit-03.mp4"), poster: m("edit-03.webp"), alt: "Vertical video edit with captions: a speaker on stage at an event" },
];

/** Áreas de atuação (só o que foi de fato feito na Floori). */
/** `bg`: imagem real do tópico, mostrada desfocada atrás do cartão. */
export const FLOORI_EXPERTISE: { title: string; text: string; tags: string[]; bg: string }[] = [
  {
    title: "Campaign design",
    text: "Visual pieces for social media, email marketing and paid ads, built to work as one system across channels.",
    tags: ["Social media", "Email marketing", "Ads"],
    bg: m("meta-08.webp"),
  },
  {
    title: "Video editing",
    text: "Editing across formats, from short-form ads to long-form VSLs.",
    tags: ["Short-form ads", "VSLs"],
    bg: m("vsl-cover.webp"),
  },
  {
    title: "Landing pages & UI",
    text: "Landing page design and UI elements focused on engagement and conversion.",
    tags: ["Landing pages", "UI elements", "Conversion"],
    bg: m("research-05.webp"),
  },
  {
    title: "Market research",
    text: "Supporting the marketing team with market and trend research.",
    tags: ["Market", "Trends"],
    bg: m("research-02.webp"),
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
