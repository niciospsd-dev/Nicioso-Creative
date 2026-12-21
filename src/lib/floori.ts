/*
 * Conteúdo da página oculta /floori (Floori Experience), em inglês.
 *
 * Para adicionar um trabalho em "Selected Work": preencha `media` de um espaço reservado abaixo
 * (ou acrescente um item novo). Enquanto `media` estiver vazio, a página mostra o espaço reservado.
 * Arquivos em public/media/floori/ (ex.: media: { kind: "image", src: "/media/floori/post-01.webp", alt: "..." }).
 */

export type WorkFormat = "social" | "email" | "ads" | "flyer" | "resource" | "video" | "ui";

export const FORMAT_LABEL: Record<WorkFormat, string> = {
  social: "Social media",
  email: "Email marketing",
  ads: "Ads",
  flyer: "Flyers",
  resource: "Resource cards",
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
  /** Proporção do quadro: 16:9 (vídeo), 4:5 (feed), 9:16 (stories/reels), 1:1. */
  ratio: "16/9" | "4/5" | "9/16" | "1/1" | "3/2";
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
 * ("Coming soon"), útil para formatos que ainda vão chegar (email, UI).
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
  { format: "flyer", ratio: "3/2", title: "Flyer", media: { kind: "image", src: m("flyer-01.webp"), alt: "Flyer: More profit this year? Use Floori to close more jobs on the first visit" } },
  { format: "flyer", ratio: "3/2", title: "Flyer", media: { kind: "image", src: m("flyer-02.webp"), alt: "Flyer: Increase your earnings with Floori, with a customer quote" } },
  { format: "flyer", ratio: "3/2", title: "Flyer", media: { kind: "image", src: m("flyer-03.webp"), alt: "Flyer: More profit this year? Use Floori to close more jobs on the first visit" } },
  { format: "flyer", ratio: "3/2", title: "Flyer", media: { kind: "image", src: m("flyer-04.webp"), alt: "Flyer: Increase your earnings with Floori, with a customer quote" } },
  { format: "flyer", ratio: "3/2", title: "Flyer", media: { kind: "image", src: m("flyer-05.webp"), alt: "Flyer: More profit this year? Use Floori to close more jobs on the first visit" } },
  { format: "flyer", ratio: "3/2", title: "Flyer", media: { kind: "image", src: m("flyer-06.webp"), alt: "Flyer: Increase your earnings with Floori, with a customer quote" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-01.webp"), alt: "Resource card: Stories templates" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-02.webp"), alt: "Resource card: Social media templates" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-03.webp"), alt: "Resource card: Door hanger templates" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-04.webp"), alt: "Resource card: Email/SMS templates" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-05.webp"), alt: "Resource card: Social media templates" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-06.webp"), alt: "Resource card: Video ads templates" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-07.webp"), alt: "Resource card: 20% discount on other SaaS partners" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-08.webp"), alt: "Resource card: 90-day SMS sequence" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-09.webp"), alt: "Resource card: Generate more hot B2B leads" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-10.webp"), alt: "Resource card: Website banner templates" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-11.webp"), alt: "Resource card: Guideline for flooring suppliers" } },
  { format: "resource", ratio: "1/1", title: "Resource card", media: { kind: "image", src: m("kit-12.webp"), alt: "Resource card: Newsletter template" } },
];

/** "Ugly ads": anúncios crus de propósito, mesma oferta reescrita para públicos e dores diferentes. */
export const FLOORI_UGLY: { src: string; hook: string; audience: string; alt: string }[] = [
  { src: m("ugly-01.webp"), hook: "Rising ad costs", audience: "Contractors", alt: "Ugly ad: Tired of Facebook ad costs rising for your job leads? Reduce your CPL with one line of code" },
  { src: m("ugly-02.webp"), hook: "Win more estimates", audience: "Epoxy", alt: "Ugly ad: Win more epoxy estimates on the first visit, guaranteed" },
  { src: m("ugly-03.webp"), hook: "Close on the first visit", audience: "Epoxy", alt: "Ugly ad: Wish you could close more epoxy jobs on the first visit?" },
  { src: m("ugly-04.webp"), hook: "Lower cost per lead", audience: "Epoxy", alt: "Ugly ad: Reduce your CPL for your epoxy leads, guaranteed with one line of code" },
  { src: m("ugly-05.webp"), hook: "Returns are killing you", audience: "Rug e-commerce", alt: "Ugly ad: Rug e-commerce companies, are returns killing your business?" },
  { src: m("ugly-06.webp"), hook: "Fewer returns", audience: "Rug e-commerce", alt: "Ugly ad: Rug e-commerce companies, wish you had fewer returns?" },
  { src: m("ugly-07.webp"), hook: "Stop getting shopped around", audience: "Epoxy", alt: "Ugly ad: Sell epoxy flooring? Tired of getting shopped around and not closing on the first visit?" },
  { src: m("ugly-08.webp"), hook: "A team that sells like you", audience: "Epoxy", alt: "Ugly ad: Sell epoxy flooring? Wish your sales guys could sell like you do?" },
  { src: m("ugly-09.webp"), hook: "Convert website leads", audience: "Epoxy", alt: "Ugly ad: Sell epoxy flooring? Convert more leads from your website with one line of code" },
];

/** E-mail marketing: um e-mail completo (rola dentro da moldura) e cabeçalhos de campanhas. */
export const FLOORI_EMAIL = {
  full: { src: m("email-helpdesk.webp"), alt: "Full email announcing the Floori Help Desk to customers, with step-by-step screenshots and a Send feedback button" },
  headers: [
    { src: m("email-visualizer.webp"), title: "Product update", alt: "Email header: Check the changes in the Visualizer" },
    { src: m("email-viral-flooring.webp"), title: "Education series", alt: "Email header: Learn how to create viral flooring ads" },
    { src: m("email-viral-rug.webp"), title: "Education series", alt: "Email header: Learn how to create viral rug ads" },
    { src: m("email-viral-epoxy.webp"), title: "Education series", alt: "Email header: Learn how to create viral epoxy ads" },
  ],
};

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
    title: "UI for conversion",
    text: "UI elements designed for engagement and conversion.",
    tags: ["UI elements", "Engagement", "Conversion"],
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
    title: "Interfaces built to convert",
    atFloori: "UI elements focused on engagement and conversion.",
    forYou: "Interface pieces where every visual choice serves the next click.",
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
