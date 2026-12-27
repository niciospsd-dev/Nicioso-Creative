/*
 * Textos da página de design esportivo (/sports) em português, inglês e espanhol.
 * As galerias (GALLERIES) usam as artes de public/media.
 * Só fatos do currículo do dono: não acrescentar número, cargo ou idioma sem confirmação.
 */
export const SPORTS_LANGS = ["es", "en", "pt"] as const;
export type SportsLang = (typeof SPORTS_LANGS)[number];

/** Idioma pedido no link (?lang=es | en | pt ou pt-br | en-us). Sem pedido, espanhol. */
export function sportsLang(search: string): SportsLang {
  const value = new URLSearchParams(search).get("lang")?.slice(0, 2).toLowerCase();
  return SPORTS_LANGS.find((l) => l === value) ?? "es";
}

/* Galerias: artes por tipo, na ordem em que aparecem. "trends" vem primeiro. Os nomes são os
   arquivos em public/media (projetos "goias", "blog-da-raposa", "442fx" e recortes do mídia kit). */
const g = (names: string) => names.split(" ").map((n) => `goias/${n}`);
const r = (names: string) => names.split(" ").map((n) => `blog-da-raposa/${n}`);
const m = (names: string) => names.split(" ").map((n) => `sports/${n}`);
const f = (names: string) => names.split(" ").map((n) => `442fx/${n}`);

/** Artes da pilha do topo. */
export const PILE = ["sports/kaiki-100-jogos", "goias/campeao", "blog-da-raposa/cruzeiro-x-pattico2", "goias/vitoria-gta-vi", "blog-da-raposa/finalssima", "goias/como-treinar-seu-dragao", "blog-da-raposa/palmeiras-x-cruzeiro", "goias/minecraft"];

export const GALLERIES = {
  goias: {
    trends: g("vitoria-gta-vi one-piece vitoria-the-last minecraft como-treinar-seu-dragao vitoria-supernatural"),
    matchday: g("hoje-tem-verdao-torcida hoje-tem-verdao hoje-tem criciuma-x-goias volta-redonda-x-goias goias-x-novorizontino amanha-tem-verdao"),
    wins: g("campeao vitoria-esmeraldina olha-o-trem"),
    squad: g("anselmo-ramon bem-vindo-carille tadeu caito moraes"),
    sponsors: g("chef-ramon-cristal josidith coco-bambu leinertex-1 leinertex-2 sol-amanha-tem viva-sorte-camisa-fora tadeu-e-jaja"),
    dates: g("ayrton-senna nossa-senhora-aparecida contra-o-racismo"),
  },
  cruzeiro: {
    trends: [...r("crupiecearteleirao deadblue nacasadodrago labestia-x-la-calera"), ...m("tigrinho"), ...r("cruzeiro-x-botafogo-2")],
    matchday: [
      ...r("cruzeiro-x-pattico2 finalssima cruxcor cruzeiro-x-bocajr alianza-x-cruzeiro1 cruzeiroxcuiab cold-pereira-blog cru-x-gremio2 cruxflu cruzeiro-x-juventude cruzeiro-x-universidad-catlica-quito cruzeiro-x-internacional"),
      ...m("vitoria-leao"),
      ...m("jogos-com-profexo"),
      ...r("cruzeiro-x-bahia crufla-blog crugre2 cru-x-athletic cruzeiro-x-amrica capito-bolasie-x-amrica2"),
      ...m("pogba"),
      ...r("cru-zei-ro"),
    ],
    lineup: [...m("escalacao-botafogo"), ...r("matheus-pereira"), ...m("escalacao-lanus"), ...r("escala-cruxlibertad aa")],
    special: m("kaiki-100-jogos maestro-pereira camisas-2013-2025 prof-jardim"),
    phases: m("bola-em-jogo segundo-tempo fim-de-jogo"),
    goal: [...r("lvaro-barreal-azul"), ...m("gol-cold-pereira gol-contra")],
    signings: [...r("jonathan-jesus compra-do-professor anncio-lautarodaz dia-do-fico diniz"), ...m("cassio"), ...r("anncio-kaiojorge"), ...m("chico-da-costa gerson-ja-pensou")],
  },
  fx442: {
    worldcup: f("grande-final escalacao brasil-x-noruega hoje-tem-brasil craque-do-jogo alerta-brasil placar-final espanha-x-belgica franca-x-espanha"),
    sports: f("forcas-tadeu oscar-mao-santa giuliano"),
    esports: f("lol-futebol-capa g2-campeoes rafifa lol-futebol-2 lol-futebol-3 lol-futebol-4 lol-futebol-5"),
    column: f("saude-mental-capa namorados-capa amd-e-raafa blu-e-zap visao-do-psicologo visao-dos-jogadores"),
  },
} satisfies Record<string, Record<string, string[]>>;

/** Etiqueta das artes de trend: a referência usada. */
export const TREND_TAGS: Record<string, Partial<Record<SportsLang, string>> & { en: string }> = {
  "goias/vitoria-gta-vi": { en: "GTA VI" },
  "goias/one-piece": { en: "One Piece" },
  "goias/vitoria-the-last": { en: "The Last of Us" },
  "goias/minecraft": { en: "Minecraft" },
  "goias/como-treinar-seu-dragao": { en: "How to Train Your Dragon", es: "Cómo entrenar a tu dragón", pt: "Como Treinar o Seu Dragão" },
  "goias/vitoria-supernatural": { en: "Supernatural" },
  "blog-da-raposa/crupiecearteleirao": { en: "One Piece" },
  "blog-da-raposa/deadblue": { en: "Deadpool" },
  "blog-da-raposa/nacasadodrago": { en: "House of the Dragon", es: "La casa del dragón", pt: "A Casa do Dragão" },
  "blog-da-raposa/labestia-x-la-calera": { en: "Naruto" },
  "sports/tigrinho": { en: "Jogo do Tigrinho" },
  "blog-da-raposa/cruzeiro-x-botafogo-2": { en: "Spider-Man", es: "Spider-Man", pt: "Homem-Aranha" },
};

const pt = {
  meta: "Design esportivo · Nicioso",
  nav: { work: "O que fiz", goias: "Goiás EC", cruzeiro: "Cruzeiro", fx442: "442FX" },
  email: "Enviar e-mail",
  subject: "Vaga de designer",
  hero: {
    strong: "Design",
    accent: "esportivo.",
    lead: "Fui designer do Goiás Esporte Clube e faço artes para torcida.",
    leadAccent: "Agora quero fazer pelo seu clube.",
    cta: "Vamos conversar",
    see: "Ver as artes",
    resume: "Currículo (PDF)",
    facts: [["Clube", "Goiás Esporte Clube"], ["Período", "fev/2025 – fev/2026"], ["Prêmio", "Brand Bola Awards 2025"], ["Formação", "Jornalismo · UnB"]],
    stack: "Artes esportivas",
  },
  marquee: ["Dias de jogo", "Vitórias", "Contratações", "Patrocinadores", "Telão no estádio", "Sócio-torcedor", "Ingressos"],
  did: {
    strong: "O que fiz",
    accent: "no clube.",
    text: "De fevereiro de 2025 a fevereiro de 2026, no Goiás. A equipe de marketing da qual fiz parte venceu o Brand Bola Awards 2025 como Melhor Social Media de Clube.",
    cards: [
      { title: "Dias de jogo e resultados", text: "Artes de “hoje tem”, vitórias e conquistas para as redes do clube, muitas com referências da cultura pop." },
      { title: "Elenco e contratações", text: "Anúncios de reforços, chegada de treinador e peças de jogadores." },
      { title: "Patrocinadores", text: "Ativações de marcas parceiras dentro da linguagem do clube." },
      { title: "Além do feed", text: "Telão nos dias de jogo, sócio-torcedor, ingressos, pautas para redes e TV Goiás e apoio aos demais setores." },
    ],
  },
  goias: {
    strong: "Goiás",
    accent: "Esporte Clube.",
    text: "Seleção das artes que criei para o perfil oficial do clube, separadas por tipo.",
    trends: "Artes que pegaram carona em filmes, séries e games, falaram a língua da torcida e tiveram bom desempenho.",
  },
  cruzeiro: {
    strong: "Cruzeiro,",
    accent: "pela torcida.",
    text: "Artes para o Blog da Raposa (2024–2025) e para a Central La Bestia, projeto meu e de um amigo. Há também peças para Pedro Reis. Nenhum é canal oficial do clube.",
    trends: "Artes que surfaram em assuntos do momento, tiveram bom alcance e mostram o peso das tendências.",
  },
  fx442: {
    strong: "442FX,",
    accent: "esporte e eSports.",
    text: "Sou cofundador da 442FX e crio os posts do perfil: Copa do Mundo, futebol, eSports e a Coluna 442.",
  },
  groups: { trends: "Trends", matchday: "Matchday", wins: "Vitórias e conquistas", lineup: "Escalação e MVP", special: "Especiais", phases: "Tempos da partida", goal: "Arte de gol", signings: "Contratações", squad: "Elenco e chegadas", sponsors: "Patrocinadores", dates: "Datas e causas", worldcup: "Copa do Mundo", sports: "Futebol e ídolos", esports: "eSports", column: "Coluna 442" },
  training: {
    strong: "Formação",
    accent: "e ferramentas.",
    courses: "Cursos",
    tools: "Ferramentas",
    degree: "Bacharel em Jornalismo pela Universidade de Brasília (2025).",
    list: ["Sports Marketing · Northwestern University, Coursera (2025)", "Motion Sports: After Effects (2025)", "Design esportivo: matchdays e flyers (2024)", "Iluminação no design esportivo (2024)"],
  },
  closing: {
    strong: "Seu clube,",
    accent: "no próximo jogo.",
    text: "Matchday, resultado, contratação, patrocinador e telão: posso cuidar da arte da temporada inteira.",
    whatsapp: "WhatsApp",
  },
  gallery: { all: "Todas", filter: "Filtrar por tema", more: "Ver todas", open: "Ampliar", prev: "Anterior", next: "Próxima" },
};

export type SportsCopy = typeof pt;

const en: SportsCopy = {
  meta: "Sports design · Nicioso",
  nav: { work: "What I did", goias: "Goiás EC", cruzeiro: "Cruzeiro", fx442: "442FX" },
  email: "Email me",
  subject: "Designer position",
  hero: {
    strong: "Sports",
    accent: "design.",
    lead: "I was a designer at Goiás Esporte Clube and I create art for fans.",
    leadAccent: "Now I want to do it for your club.",
    cta: "Let’s talk",
    see: "See the work",
    resume: "Résumé (PDF)",
    facts: [["Club", "Goiás Esporte Clube (Brazil)"], ["Period", "Feb 2025 – Feb 2026"], ["Award", "Brand Bola Awards 2025"], ["Degree", "Journalism · UnB"]],
    stack: "Sports artwork",
  },
  marquee: ["Matchdays", "Results", "Signings", "Sponsors", "Stadium screens", "Membership", "Ticketing"],
  did: {
    strong: "What I did",
    accent: "at the club.",
    text: "From February 2025 to February 2026, at Goiás. The marketing team I was part of won the Brand Bola Awards 2025 for Best Club Social Media.",
    cards: [
      { title: "Matchdays and results", text: "Matchday, victory and title artwork for the club’s social media, often with pop culture references." },
      { title: "Squad and signings", text: "New signings, the head coach announcement and player artwork." },
      { title: "Sponsors", text: "Partner brand activations in the club’s own visual language." },
      { title: "Beyond the feed", text: "Stadium screens on matchdays, fan membership, ticketing, ideas for social media and TV Goiás, and support to other departments." },
    ],
  },
  goias: {
    strong: "Goiás",
    accent: "Esporte Clube.",
    text: "A selection of the artwork I created for the club’s official profile, sorted by type.",
    trends: "Artwork that rode on films, series and games, spoke the fans’ language and performed well.",
  },
  cruzeiro: {
    strong: "Cruzeiro,",
    accent: "for the fans.",
    text: "Artwork for Blog da Raposa (2024–2025) and for Central La Bestia, a project I run with a friend. There are also pieces for Pedro Reis. None of these are official club channels.",
    trends: "Artwork that rode the topics of the moment, reached well and shows how much trends matter.",
  },
  fx442: {
    strong: "442FX,",
    accent: "sports and esports.",
    text: "I co-founded 442FX and create its posts: World Cup, football, esports and the Coluna 442 features.",
  },
  groups: { trends: "Trends", matchday: "Matchday", wins: "Wins and titles", lineup: "Lineup and MVP", special: "Specials", phases: "Match phases", goal: "Goal graphics", signings: "Signings", squad: "Squad and arrivals", sponsors: "Sponsors", dates: "Dates and causes", worldcup: "World Cup", sports: "Football and idols", esports: "Esports", column: "Coluna 442" },
  training: {
    strong: "Training",
    accent: "and tools.",
    courses: "Courses",
    tools: "Tools",
    degree: "Bachelor’s degree in Journalism, University of Brasília (2025).",
    list: ["Sports Marketing · Northwestern University, Coursera (2025)", "Motion Sports: After Effects (2025)", "Sports design: matchday graphics and flyers (2024)", "Lighting for sports design (2024)"],
  },
  closing: {
    strong: "Your club,",
    accent: "next matchday.",
    text: "Matchday, result, signing, sponsor and stadium screen: I can handle the artwork for the whole season.",
    whatsapp: "WhatsApp",
  },
  gallery: { all: "All", filter: "Filter by theme", more: "Show all", open: "Open", prev: "Previous", next: "Next" },
};

const es: SportsCopy = {
  meta: "Diseño deportivo · Nicioso",
  nav: { work: "Lo que hice", goias: "Goiás EC", cruzeiro: "Cruzeiro", fx442: "442FX" },
  email: "Escríbeme",
  subject: "Puesto de diseñador",
  hero: {
    strong: "Diseño",
    accent: "deportivo.",
    lead: "Fui diseñador de Goiás Esporte Clube y creo piezas para hinchas.",
    leadAccent: "Ahora quiero hacerlo por tu club.",
    cta: "Conversemos",
    see: "Ver las piezas",
    resume: "CV (PDF)",
    facts: [["Club", "Goiás Esporte Clube (Brasil)"], ["Periodo", "feb. 2025 – feb. 2026"], ["Premio", "Brand Bola Awards 2025"], ["Formación", "Periodismo · UnB"]],
    stack: "Piezas deportivas",
  },
  marquee: ["Días de partido", "Resultados", "Fichajes", "Patrocinadores", "Pantallas del estadio", "Socios", "Entradas"],
  did: {
    strong: "Lo que hice",
    accent: "en el club.",
    text: "De febrero de 2025 a febrero de 2026, en Goiás. El equipo de marketing del que formé parte ganó el Brand Bola Awards 2025 como Mejor Social Media de Club.",
    cards: [
      { title: "Días de partido y resultados", text: "Piezas de “hoy juega”, victorias y títulos para las redes del club, muchas con referencias de la cultura pop." },
      { title: "Plantel y fichajes", text: "Anuncios de refuerzos, llegada del entrenador y piezas de jugadores." },
      { title: "Patrocinadores", text: "Activaciones de marcas aliadas con el lenguaje visual del club." },
      { title: "Más allá del feed", text: "Pantallas del estadio en días de partido, programa de socios, entradas, propuestas para redes y TV Goiás y apoyo a las demás áreas." },
    ],
  },
  goias: {
    strong: "Goiás",
    accent: "Esporte Clube.",
    text: "Una selección de las piezas que creé para el perfil oficial del club, ordenadas por tipo.",
    trends: "Piezas que se apoyaron en películas, series y videojuegos, hablaron el idioma de la hinchada y tuvieron buen rendimiento.",
  },
  cruzeiro: {
    strong: "Cruzeiro,",
    accent: "desde la hinchada.",
    text: "Piezas para Blog da Raposa (2024–2025) y para Central La Bestia, un proyecto mío y de un amigo. También hay piezas para Pedro Reis. Ninguno es un canal oficial del club.",
    trends: "Piezas que aprovecharon temas del momento, tuvieron buen alcance y muestran el peso de las tendencias.",
  },
  fx442: {
    strong: "442FX,",
    accent: "deporte y eSports.",
    text: "Soy cofundador de 442FX y creo las publicaciones del perfil: Mundial, fútbol, eSports y los reportajes de la Coluna 442.",
  },
  groups: { trends: "Tendencias", matchday: "Día de partido", wins: "Victorias y títulos", lineup: "Alineación y MVP", special: "Especiales", phases: "Momentos del partido", goal: "Piezas de gol", signings: "Fichajes", squad: "Plantel y llegadas", sponsors: "Patrocinadores", dates: "Fechas y causas", worldcup: "Mundial", sports: "Fútbol e ídolos", esports: "eSports", column: "Coluna 442" },
  training: {
    strong: "Formación",
    accent: "y herramientas.",
    courses: "Cursos",
    tools: "Herramientas",
    degree: "Licenciado en Periodismo por la Universidad de Brasilia (2025).",
    list: ["Sports Marketing · Northwestern University, Coursera (2025)", "Motion Sports: After Effects (2025)", "Diseño deportivo: días de partido y flyers (2024)", "Iluminación en el diseño deportivo (2024)"],
  },
  closing: {
    strong: "Tu club,",
    accent: "en el próximo partido.",
    text: "Día de partido, resultado, fichaje, patrocinador y pantalla del estadio: puedo encargarme del diseño de toda la temporada.",
    whatsapp: "WhatsApp",
  },
  gallery: { all: "Todas", filter: "Filtrar por tema", more: "Ver todas", open: "Ampliar", prev: "Anterior", next: "Siguiente" },
};

export const SPORTS_COPY: Record<SportsLang, SportsCopy> = { pt, en, es };
