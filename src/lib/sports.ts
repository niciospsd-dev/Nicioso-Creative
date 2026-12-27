/*
 * Textos da página de design esportivo (/sports) em português, inglês e espanhol.
 * As artes vêm dos projetos "goias" e "blog-da-raposa" (src/lib/projects.ts).
 * Só fatos do currículo do dono: não acrescentar número, cargo ou idioma sem confirmação.
 */
export const SPORTS_LANGS = ["es", "en", "pt"] as const;
export type SportsLang = (typeof SPORTS_LANGS)[number];

/** Idioma pedido no link (?lang=es | en | pt ou pt-br | en-us). Sem pedido, espanhol. */
export function sportsLang(search: string): SportsLang {
  const value = new URLSearchParams(search).get("lang")?.slice(0, 2).toLowerCase();
  return SPORTS_LANGS.find((l) => l === value) ?? "es";
}

const pt = {
  meta: "Design esportivo · Nicioso",
  nav: { work: "O que fiz", goias: "Goiás EC", cruzeiro: "Cruzeiro", training: "Formação", contact: "Contato" },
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
    text: "Seleção das artes que criei para o perfil oficial do clube.",
    groups: ["Dias de jogo", "Vitórias e conquistas", "Elenco e chegadas", "Patrocinadores", "Datas e causas"],
  },
  cruzeiro: {
    strong: "Cruzeiro,",
    accent: "pela torcida.",
    text: "Artes para páginas de torcedores do Cruzeiro, como o Blog da Raposa: clássicos, Copa Sul-Americana, escalações e anúncios. São páginas independentes, sem vínculo oficial com o clube.",
    groups: ["Dias de jogo", "Anúncios e notícias"],
  },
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
  nav: { work: "What I did", goias: "Goiás EC", cruzeiro: "Cruzeiro", training: "Training", contact: "Contact" },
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
    text: "A selection of the artwork I created for the club’s official profile.",
    groups: ["Matchdays", "Wins and titles", "Squad and signings", "Sponsors", "Dates and causes"],
  },
  cruzeiro: {
    strong: "Cruzeiro,",
    accent: "for the fans.",
    text: "Artwork for Cruzeiro fan pages, such as Blog da Raposa: derbies, Copa Sudamericana, lineups and announcements. These are independent pages, not official club channels.",
    groups: ["Matchdays", "Announcements and news"],
  },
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
  nav: { work: "Lo que hice", goias: "Goiás EC", cruzeiro: "Cruzeiro", training: "Formación", contact: "Contacto" },
  email: "Escríbeme",
  subject: "Puesto de diseñador",
  hero: {
    strong: "Diseño",
    accent: "deportivo.",
    lead: "Fui diseñador de Goiás Esporte Clube y creo piezas para hinchas.",
    leadAccent: "Ahora quiero hacerlo por tu club.",
    cta: "Conversemos",
    see: "Ver las piezas",
    resume: "CV en inglés (PDF)",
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
    text: "Una selección de las piezas que creé para el perfil oficial del club.",
    groups: ["Días de partido", "Victorias y títulos", "Plantel y fichajes", "Patrocinadores", "Fechas y causas"],
  },
  cruzeiro: {
    strong: "Cruzeiro,",
    accent: "desde la hinchada.",
    text: "Piezas para páginas de hinchas de Cruzeiro, como Blog da Raposa: clásicos, Copa Sudamericana, alineaciones y anuncios. Son páginas independientes, sin vínculo oficial con el club.",
    groups: ["Días de partido", "Anuncios y noticias"],
  },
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
