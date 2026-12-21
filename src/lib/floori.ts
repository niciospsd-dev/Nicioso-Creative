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
  ratio: "16/9" | "4/5" | "9/16" | "1/1" | "3/2" | "1.91/1";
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
  { format: "ads", ratio: "4/5", title: "Ads", media: { kind: "image", src: m("ad-pets-change.webp"), alt: "Ad: Change begins here, flooring reimagined for pet lovers, with a scratched floor beside a new one" } },
  { format: "ads", ratio: "1.91/1", title: "Ads", media: { kind: "image", src: m("ad-room-compare.webp"), alt: "Ad: the same room shown with two floors, split by a comparison slider" } },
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

/** Anúncios UGC verticais (vídeos no próprio site). */
export const FLOORI_UGC: { src: string; poster: string; alt: string; label: string; ratio: "9/16" | "1/1" }[] = [
  { src: m("ugc-rugs-online.mp4"), poster: m("ugc-rugs-online.webp"), label: "Floori · Rug businesses", ratio: "9/16", alt: "Vertical UGC ad for Floori: a creator talks to rug businesses about selling rugs online, with captions" },
  { src: m("ugc-floori-news.mp4"), poster: m("ugc-floori-news.webp"), label: "Floori · News format", ratio: "1/1", alt: "Square ad for Floori in a breaking-news format, aimed at flooring and rug companies" },
  { src: m("ugc-jenny.mp4"), poster: m("ugc-jenny.webp"), label: "Kasa Bono", ratio: "9/16", alt: "Vertical UGC ad for Kasa Bono: a creator unboxes a flooring sample box and shows each sample, with captions" },
  { src: m("ugc-kody.mp4"), poster: m("ugc-kody.webp"), label: "Kasa Bono", ratio: "9/16", alt: "Vertical UGC ad for Kasa Bono: a creator shows flooring samples from a sample box, with captions" },
];

/**
 * "Flooring Image Refinement": 9 fotos de produto (pisos) com ajuste de cor feito na Floori.
 * Os originais sem edição não existem mais: o "antes" é uma simulação (saturação reduzida) e a página
 * diz isso de forma visível. Arquivos: refine-<id>.webp (1600), -sm (800) e -sim-before (simulação).
 */
export const FLOORI_REFINE = {
  title: "Flooring Image Refinement",
  text: "Nine flooring product images from my time at Floori. I worked on the color adjustments, with attention to color, tonal consistency across the set and how each finish reads as a product.",
  items: [
    { id: "hot-springs", name: "Hot Springs" },
    { id: "augusta", name: "Augusta" },
    { id: "ithaca", name: "Ithaca" },
    { id: "kahului", name: "Kahului" },
    { id: "fort-myers", name: "Fort Myers" },
    { id: "merced", name: "Merced" },
    { id: "myrtle-beach", name: "Myrtle Beach" },
    { id: "geneva", name: "Geneva" },
    { id: "artisan-touch", name: "Artisan Touch" },
  ],
};

export const refineSrc = (id: string, v: "" | "-sm" | "-sim-before" = "") => m(`refine-${id}${v}.webp`);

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
    title: "UI elements",
    text: "Interface elements designed for engagement and conversion.",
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

/** "What I can do for your team": cada linha liga o que já aparece no trabalho da Floori (visível nas
 *  peças desta página) ao que a equipe ganha. */
export const FLOORI_OFFER: { title: string; atFloori: string; forYou: string }[] = [
  {
    title: "Image and color work",
    atFloori: "Color adjustments on flooring product images, plus ads and flyers that bring product photos, people and device mockups into a single scene.",
    forYou: "Careful work on your images: color, tone, clean cut-outs and compositing that hold up when someone looks closely.",
  },
  {
    title: "Consistency across a series",
    atFloori: "Ad sets, an email series and flyer variations built on one system: same layout, new hook, audience or format.",
    forYou: "Files that stay consistent from the first to the last, following the spec every time, organized and ready to hand off.",
  },
  {
    title: "Assets for every placement",
    atFloori: "The same message adapted to display ads, social feeds, flyers, email headers and vertical video.",
    forYou: "Assets prepared for where they will be used, with the right size, crop and format for each application.",
  },
  {
    title: "Room visualization background",
    atFloori: "11 months designing for an AI room visualizer for flooring, surfaces and paint.",
    forYou: "I already know how floors, surfaces and rooms need to look on screen, and why visual accuracy matters to the customer.",
  },
  {
    title: "UI elements designed for engagement",
    atFloori: "Interface elements created with the marketing team, focused on engagement and conversion.",
    forYou: "Interface pieces that fit your product’s existing look and help people take the next step.",
  },
];

/** Por que eu: só fatos do currículo. */
export const FLOORI_WHY: { title: string; text: string }[] = [
  { title: "Remote-ready", text: "Worked remotely for a US-based SaaS company." },
  { title: "English communication", text: "Comfortable collaborating with international teams." },
  { title: "Design + video", text: "Static, motion and video from the same hands, with fewer handoffs." },
  { title: "Designer & journalist", text: "A journalism degree means I think in stories and clear messages." },
];
