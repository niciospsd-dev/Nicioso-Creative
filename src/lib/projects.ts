import { arrumarProjeto } from "./projects-arranjo";
import { logoProjects } from "./logo-projects";

/** Uma imagem do projeto. `w`/`h` são as dimensões reais (evitam pulo de layout). */
export type ProjectImage = { src: string; w: number; h: number; alt: string; /** Marcada no editor: fica maior no mosaico. */ destaque?: boolean };

/** Bloco de imagens. O layout é escolhido pelo formato:
    - "full": peças 16:9 ou mais largas, na largura do conteúdo;
    - "grid2"/"grid3": peças de feed (1:1, 4:5) ou horizontais menores;
    - "grid4": stories (9:16);
    - "feed": muitas peças de feed (4:5), 4 por linha no computador;
    - "tiles": logos sobre quadrados escuros. */
export type ProjectBlock = {
  layout: "full" | "grid2" | "grid3" | "grid4" | "feed" | "tiles";
  images: ProjectImage[];
  caption?: string;
  /** Proporção fixa das células (ex.: "4/3"); a imagem preenche com recorte. */
  aspect?: "4/3" | "1/1";
};

export type Project = {
  slug: string;
  title: string;
  category: "Thumbnails" | "Logo" | "Identidade visual" | "Direção de arte" | "Social media";
  cover: string;
  coverAlt: string;
  summary: string;
  /** Página própria fora de /projetos (ex.: a página de thumbnails). */
  href?: "/thumbnails";
  /** Oculto do site por enquanto (não aparece na home, em /projetos nem tem página). */
  hidden?: boolean;
  /** Ainda sem material: aparece como "Em produção", sem link. */
  inProduction?: boolean;
  client?: string;
  year?: string;
  role?: string;
  /** Depoimento do cliente (texto real, enviado pelo dono). */
  /** Print do feedback do cliente (nomes censurados), com o texto em alt. */
  testimonial?: { image: string; w: number; h: number; alt: string };
  /** Prêmio ligado ao projeto, mostrado na ficha. */
  award?: string;
  paragraphs?: string[];
  blocks?: ProjectBlock[];
  /** Link de saída no fim do texto (ex.: ler as reportagens). */
  more?: { to: "/jornalismo"; label: string };
};

const media = (file: string) => `/media/${file}`;

// Só material real do Nicioso. Fotos de terceiros publicadas nas reportagens ficam de fora.
const allProjects: Project[] = [
  {
    slug: "thumbnails",
    title: "Thumbnails para YouTube",
    category: "Thumbnails",
    cover: media("projetos/capa-thumbnails.webp"),
    coverAlt: "Mosaico de thumbnails de Jovirone, Nicole Diretora, Sofia Espanha e Abelha",
    summary: "Thumbnails para criadores de conteúdo de games e eSports.",
    href: "/thumbnails",
  },
  {
    slug: "goias",
    title: "Goiás Esporte Clube",
    category: "Social media",
    cover: media("projetos/capa-goias.webp"),
    coverAlt: "Mosaico de artes do Goiás Esporte Clube",
    summary: "Artes para o perfil oficial do Goiás Esporte Clube, o Maior do Centro-Oeste.",
    client: "Goiás Esporte Clube",
    year: "2025–2026",
    role: "Designer gráfico",
    award: "Brand Bola Awards 2025: Melhor Social Media de Clube",
    paragraphs: [
      "De fevereiro de 2025 a fevereiro de 2026, fui designer gráfico do Goiás Esporte Clube, o Maior do Centro-Oeste. A equipe de marketing da qual fiz parte venceu o Brand Bola Awards 2025 como Melhor Social Media de Clube.",
      "Aqui está uma seleção das artes que criei para o perfil oficial do clube: dias de jogo, vitórias, chegadas de reforços, ativações de patrocinadores e datas especiais. Muitas delas trazem referências da cultura pop, de GTA a Minecraft.",
    ],
    blocks: [
      {
        layout: "feed",
        caption: "Hoje tem Verdão: dias de jogo",
        images: [
          { src: media("goias/hoje-tem-verdao-torcida.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão com a torcida: cada jogo, uma final" },
          { src: media("goias/hoje-tem-verdao.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão: jogadores no túnel" },
          { src: media("goias/hoje-tem.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão" },
          { src: media("goias/criciuma-x-goias.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão: Criciúma x Goiás" },
          { src: media("goias/volta-redonda-x-goias.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão: Volta Redonda x Goiás" },
          { src: media("goias/goias-x-novorizontino.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão: Goiás x Novorizontino" },
          { src: media("goias/amanha-tem-verdao.webp"), w: 1080, h: 1350, alt: "Amanhã tem Verdão" },
          { src: media("goias/one-piece.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão com referência a One Piece" },
          { src: media("goias/minecraft.webp"), w: 1080, h: 1350, alt: "Hoje tem Verdão no estilo Minecraft" }
        ],
      },
      {
        layout: "feed",
        caption: "Vitórias e conquistas",
        images: [
          { src: media("goias/campeao.webp"), w: 1080, h: 1350, alt: "Arte de campeão com o elenco e o troféu" },
          { src: media("goias/vitoria-esmeraldina.webp"), w: 1080, h: 1350, alt: "Vitória Esmeraldina" },
          { src: media("goias/vitoria-gta-vi.webp"), w: 1080, h: 1350, alt: "Vitória do Verdão com referência a GTA VI" },
          { src: media("goias/vitoria-the-last.webp"), w: 1080, h: 1350, alt: "Vitória do Verdão com referência a The Last of Us" },
          { src: media("goias/vitoria-supernatural.webp"), w: 1080, h: 1350, alt: "Vitória com referência a Supernatural" },
          { src: media("goias/olha-o-trem.webp"), w: 1080, h: 1350, alt: "Olha o trem: jogadores sobre uma locomotiva" }
        ],
      },
      {
        layout: "feed",
        caption: "Elenco e chegadas",
        images: [
          { src: media("goias/anselmo-ramon.webp"), w: 1080, h: 1350, alt: "Chegada de Anselmo Ramon" },
          { src: media("goias/bem-vindo-carille.webp"), w: 1080, h: 1350, alt: "Bem-vindo, Fábio Carille" },
          { src: media("goias/caito.webp"), w: 1080, h: 1350, alt: "Arte do jogador Caito" },
          { src: media("goias/moraes.webp"), w: 1080, h: 1350, alt: "Arte do jogador Moraes" },
          { src: media("goias/tadeu.webp"), w: 1080, h: 1350, alt: "Arte do goleiro Tadeu no trono" },
          { src: media("goias/como-treinar-seu-dragao.webp"), w: 1080, h: 1350, alt: "Como Treinar Seu Dragão com jogadores do Goiás" }
        ],
      },
      {
        layout: "feed",
        caption: "Ativações de patrocinadores",
        images: [
          { src: media("goias/chef-ramon-cristal.webp"), w: 1080, h: 1350, alt: "Receita do gol: ativação Cristal com Anselmo Ramon" },
          { src: media("goias/josidith.webp"), w: 1080, h: 1350, alt: "Fala, Verdão: ativação Ovos Josidith" },
          { src: media("goias/coco-bambu.webp"), w: 1080, h: 1350, alt: "Anota mais uma: ativação Coco Bambu" },
          { src: media("goias/leinertex-1.webp"), w: 1080, h: 1350, alt: "Ativação Leinertex: jogador pintor" },
          { src: media("goias/leinertex-2.webp"), w: 1080, h: 1350, alt: "Ativação Leinertex: jogador artista" },
          { src: media("goias/sol-amanha-tem.webp"), w: 1080, h: 1350, alt: "Amanhã tem Verdão: ativação Sol" },
          { src: media("goias/viva-sorte-camisa-fora.webp"), w: 1080, h: 1350, alt: "Camisa de fora de casa com Viva Sorte" },
          { src: media("goias/tadeu-e-jaja.webp"), w: 1080, h: 1350, alt: "Tadeu e Jajá com caixas da Viva Sorte" }
        ],
      },
      {
        layout: "feed",
        caption: "Datas e causas",
        images: [
          { src: media("goias/ayrton-senna.webp"), w: 1080, h: 1350, alt: "Homenagem a Ayrton Senna" },
          { src: media("goias/nossa-senhora-aparecida.webp"), w: 1080, h: 1350, alt: "Nossa Senhora Aparecida, a nossa padroeira" },
          { src: media("goias/contra-o-racismo.webp"), w: 1080, h: 1350, alt: "Juntos contra o racismo: Dia Internacional contra a Discriminação Racial" }
        ],
      },
    ],
  },
  {
    slug: "dia-a-dia-atacadista",
    title: "Dia a Dia Atacadista",
    category: "Social media",
    cover: media("projetos/capa-dia-a-dia.webp"),
    coverAlt: "Mascote do Dia a Dia Atacadista sobre a fachada da loja",
    summary: "Campanhas sazonais e ações comerciais do Dia a Dia Atacadista nas redes sociais.",
    client: "Dia a Dia Atacadista",
    year: "2026–hoje",
    role: "Designer gráfico",
    paragraphs: [
      "Desde janeiro de 2026, sou designer gráfico do Dia a Dia Atacadista. Crio as campanhas sazonais e as ações comerciais da rede: key visuals, peças para redes sociais e desdobramentos em diferentes formatos.",
    ],
    blocks: [
      {
        layout: "feed",
        caption: "Copa do Mundo",
        images: [
          { src: media("dia-a-dia/convocacao.webp"), w: 1080, h: 1350, alt: "Convocação oficial para a Copa" },
          { src: media("dia-a-dia/camisa-10.webp"), w: 1080, h: 1350, alt: "O camisa 10 na remoção de manchas" },
          { src: media("dia-a-dia/xerife.webp"), w: 1080, h: 1350, alt: "O xerife e capitão na blindagem" },
          { src: media("dia-a-dia/muralha.webp"), w: 1080, h: 1350, alt: "A muralha: camisa 1 de confiança" },
          { src: media("dia-a-dia/dez-a-zero.webp"), w: 1080, h: 1350, alt: "O hexa da limpeza: 10 x 0" },
          { src: media("dia-a-dia/brasilia.webp"), w: 1080, h: 1350, alt: "Brasília no nosso dia a dia" },
          { src: media("dia-a-dia/cara-de-brasilia.webp"), w: 1080, h: 1350, alt: "A cara de Brasília" },
          { src: media("dia-a-dia/regulamento.webp"), w: 1080, h: 1350, alt: "Entenda o regulamento" },
          { src: media("dia-a-dia/cerveja-gratis.webp"), w: 1080, h: 1440, alt: "Domingo é dia de cerveja grátis" }
        ],
      },
      {
        layout: "feed",
        caption: "Minha linguagem do amor",
        images: [
          { src: media("dia-a-dia/linguagem-do-amor-1.webp"), w: 1080, h: 1350, alt: "Minha linguagem do amor" },
          { src: media("dia-a-dia/linguagem-do-amor-2.webp"), w: 1080, h: 1350, alt: "Minha linguagem do amor" },
          { src: media("dia-a-dia/linguagem-do-amor-3.webp"), w: 1080, h: 1350, alt: "Minha linguagem do amor" },
          { src: media("dia-a-dia/linguagem-do-amor-4.webp"), w: 1080, h: 1350, alt: "Minha linguagem do amor" },
          { src: media("dia-a-dia/linguagem-do-amor-5.webp"), w: 1080, h: 1350, alt: "Minha linguagem do amor" },
          { src: media("dia-a-dia/linguagem-do-amor-6.webp"), w: 1080, h: 1350, alt: "Minha linguagem do amor" }
        ],
      },
      {
        layout: "feed",
        caption: "Campanhas e ofertas",
        images: [
          { src: media("dia-a-dia/acai.webp"), w: 1080, h: 1440, alt: "O que não pode faltar no seu açaí" },
          { src: media("dia-a-dia/pizza-oficial.webp"), w: 1080, h: 1440, alt: "É oficial: pizza no DD Express" },
          { src: media("dia-a-dia/pizza-1999.webp"), w: 1080, h: 1440, alt: "Pizza de calabresa por R$ 19,99" },
          { src: media("dia-a-dia/ressaca.webp"), w: 1080, h: 1350, alt: "3 dicas para aliviar a ressaca" },
          { src: media("dia-a-dia/margaritas.webp"), w: 1080, h: 1350, alt: "3 margaritas para fazer em casa" },
          { src: media("dia-a-dia/pescados.webp"), w: 1080, h: 1350, alt: "Qual peixe combina com a sua semana?" },
          { src: media("dia-a-dia/novidade.webp"), w: 1080, h: 1350, alt: "Tem novidade nas lojas do Dia a Dia" },
          { src: media("dia-a-dia/fanta.webp"), w: 1080, h: 1350, alt: "Novidade Fanta: de arrepiar" },
          { src: media("dia-a-dia/menos-preparo.webp"), w: 1080, h: 1350, alt: "Menos preparo, mais tempo" },
          { src: media("dia-a-dia/proxima-loja.webp"), w: 1080, h: 1350, alt: "Onde será a nossa próxima loja?" },
          { src: media("dia-a-dia/funcionamento-feriado.webp"), w: 1080, h: 1350, alt: "Comunicado de funcionamento no feriado" },
          { src: media("dia-a-dia/novo-horario.webp"), w: 1080, h: 1350, alt: "Novo horário de funcionamento em Goianésia" },
          { src: media("dia-a-dia/dia-do-nordestino.webp"), w: 1080, h: 1350, alt: "Dia do Nordestino: adivinhe o prato" },
          { src: media("dia-a-dia/anuidade-zero.webp"), w: 1080, h: 2025, alt: "Anuidade zero no cartão" }
        ],
      },
    ],
  },
  {
    slug: "afroparty",
    title: "AfroParty",
    category: "Identidade visual",
    cover: media("projetos/capa-afroparty.webp"),
    coverAlt: "Símbolo da AfroParty sobre fundo vermelho",
    summary: "Identidade visual de uma marca que celebra a cultura, a beleza e a resistência do povo negro.",
    client: "AfroParty",
    role: "Identidade visual",
    testimonial: {
      image: media("afroparty/feedback.webp"),
      w: 1080,
      h: 1080,
      alt: "Mensagem da cliente: Caramba Vini, estou emocionada em ver essa arte! É realmente da maneira que sonhamos. A maneira como você expressou a Afroparty foi incrível, de uma maneira elegante, sexy e trazendo a negritude!",
    },
    paragraphs: [
      "Desenvolvi a identidade visual da AfroParty, uma marca que celebra a cultura, a beleza e a resistência do povo negro. Mais do que uma marca, a AfroParty é um espaço de expressão, onde identidade, representatividade e diversidade se encontram.",
      "O conceito visual nasceu da analogia entre o cabelo afro e a bola de disco: assim como os pequenos espelhos refletem luz e fazem tudo ao redor brilhar, cada fio de cabelo representa força, beleza e protagonismo. Uma celebração das raízes, das conquistas e do orgulho de ser quem somos.",
      "Toda a identidade foi pensada para transmitir essa energia, valorizar a estética afro e dar visibilidade a uma cultura que merece ocupar todos os espaços. Afinal, a festa só começa quando reconhecemos e celebramos quem somos!",
    ],
    blocks: [
      {
        layout: "full",
        images: [
          { src: media("afroparty/marca.webp"), w: 1920, h: 1080, alt: "Marca AfroParty sobre fundo vermelho" }
        ],
      },
      {
        layout: "grid2",
        images: [
          { src: media("afroparty/simbolo.webp"), w: 1920, h: 1080, alt: "Símbolo: rosto com cabelo afro em forma de bola de disco" },
          { src: media("afroparty/manifesto.webp"), w: 1920, h: 1080, alt: "É a revolta, a festa e a presença" },
          { src: media("afroparty/quem-somos.webp"), w: 1920, h: 1080, alt: "Quem somos" },
          { src: media("afroparty/brilho.webp"), w: 1920, h: 1080, alt: "AfroParty é o brilho que nunca deixaram acender" },
          { src: media("afroparty/grito.webp"), w: 1920, h: 1080, alt: "AfroParty é o grito alto de quem foi silenciado" },
          { src: media("afroparty/tipografia-cores.webp"), w: 1920, h: 1080, alt: "Tipografia e cores da identidade" }
        ],
      },
      {
        layout: "full",
        images: [
          { src: media("afroparty/versoes.webp"), w: 1920, h: 1080, alt: "Versões da marca: horizontal, centralizada, reduzida e negativa" },
          { src: media("afroparty/aplicacoes.webp"), w: 1920, h: 1080, alt: "Aplicações da marca em bolsas, camisa e lenço" }
        ],
      },
      {
        layout: "grid3",
        aspect: "4/3",
        images: [
          { src: media("afroparty/bolsas.webp"), w: 1920, h: 1559, alt: "Mockup de bolsas com o símbolo" },
          { src: media("afroparty/camisa.webp"), w: 1920, h: 1280, alt: "Mockup de camisa polo com etiqueta" },
          { src: media("afroparty/lenco.webp"), w: 1920, h: 1326, alt: "Mockup de lenço estampado" }
        ],
      },
    ],
  },
  {
    slug: "dueto-podcast",
    title: "Dueto Podcast",
    category: "Identidade visual",
    cover: media("projetos/capa-dueto.webp"),
    coverAlt: "Logo do Dueto Podcast sobre fundo azul",
    summary: "Identidade visual e manual de marca do Dueto Podcast, sobre comunicação e publicidade.",
    client: "Dueto Podcast",
    year: "2026",
    role: "Identidade visual",
    paragraphs: [
      "Identidade visual e manual de marca do Dueto Podcast, apresentado por Lívio Andaló e Márcio Dattoli, que reúne convidados referência em publicidade, marketing e comunicação.",
      "O símbolo une o balão de conversa, que representa o encontro de ideias, às ondas sonoras, que remetem à voz e às histórias de cada episódio. O manual reúne logo, cores, tipografia, grafismo, regras de uso e aplicações.",
    ],
    blocks: [
      {
        layout: "full",
        images: [
          { src: media("dueto/pagina-01.webp"), w: 1920, h: 1080, alt: "Capa do manual de marca" }
        ],
      },
      {
        layout: "grid2",
        images: [
          { src: media("dueto/pagina-03.webp"), w: 1920, h: 1080, alt: "Introdução" },
          { src: media("dueto/pagina-04.webp"), w: 1920, h: 1080, alt: "Quem somos: Lívio Andaló e Márcio Dattoli" },
          { src: media("dueto/pagina-05.webp"), w: 1920, h: 1080, alt: "Missão, visão e valores" },
          { src: media("dueto/pagina-06.webp"), w: 1920, h: 1080, alt: "Personalidade e promessa" },
          { src: media("dueto/pagina-07.webp"), w: 1920, h: 1080, alt: "Conceito da marca" },
          { src: media("dueto/pagina-08.webp"), w: 1920, h: 1080, alt: "Logo do Dueto Podcast" },
          { src: media("dueto/pagina-09.webp"), w: 1920, h: 1080, alt: "Área de proteção e versões do logo" },
          { src: media("dueto/pagina-10.webp"), w: 1920, h: 1080, alt: "Paleta de cores" },
          { src: media("dueto/pagina-11.webp"), w: 1920, h: 1080, alt: "Tipografia: Cookie Resans e Archivo" },
          { src: media("dueto/pagina-12.webp"), w: 1920, h: 1080, alt: "Grafismo" },
          { src: media("dueto/pagina-13.webp"), w: 1920, h: 1080, alt: "Sistema de usos" },
          { src: media("dueto/pagina-14.webp"), w: 1920, h: 1080, alt: "Usos incorretos" },
          { src: media("dueto/pagina-15.webp"), w: 1920, h: 1080, alt: "Aplicação em redes sociais" },
          { src: media("dueto/pagina-16.webp"), w: 1920, h: 1080, alt: "Aplicação em canecas" },
          { src: media("dueto/pagina-17.webp"), w: 1920, h: 1080, alt: "Aplicação em microfone" },
          { src: media("dueto/pagina-18.webp"), w: 1920, h: 1080, alt: "Aplicação no YouTube" },
          { src: media("dueto/pagina-19.webp"), w: 1920, h: 1080, alt: "Aplicação em capa de episódio" },
          { src: media("dueto/pagina-20.webp"), w: 1920, h: 1080, alt: "Aplicação em relógio inteligente" },
          { src: media("dueto/pagina-21.webp"), w: 1920, h: 1080, alt: "Ícone do aplicativo" },
          { src: media("dueto/pagina-22.webp"), w: 1920, h: 1080, alt: "Aplicação em caderno" }
        ],
      },
    ],
  },
  {
    slug: "queimada-dos-publicitarios",
    title: "Queimada dos Publicitários",
    category: "Identidade visual",
    cover: media("projetos/capa-queimada-2.webp"),
    coverAlt: "Identidade visual 2026 da Queimada dos Publicitários",
    summary: "Identidade visual 2026 da Queimada dos Publicitários, construída a partir da brasilidade.",
    client: "Queimada dos Publicitários",
    year: "2026",
    role: "Identidade visual",
    paragraphs: [
      "Identidade visual da 4ª edição da Queimada dos Publicitários, construída a partir da brasilidade: o Brasil com S, o suco do Brasil.",
      "A identidade ganhou tipografia, cores, padrões e elementos próprios e foi aplicada em todo o evento: arena, pórtico, bandeiras, tendas, camisetas, troféu, medalhas e brindes.",
    ],
    blocks: [
      {
        layout: "grid3",
        images: [
          { src: media("queimada/slide-1.webp"), w: 1080, h: 1440, alt: "Identidade visual 2026 da Queimada dos Publicitários" },
          { src: media("queimada/slide-2.webp"), w: 1080, h: 1440, alt: "Tipografia Squid Boy e cores" },
          { src: media("queimada/slide-3.webp"), w: 1080, h: 1440, alt: "Padrões e elementos" }
        ],
      },
      {
        layout: "grid3",
        images: [
          { src: media("queimada/slide-4.webp"), w: 1080, h: 1440, alt: "Aplicações no evento: arena, pórtico e bandeiras" },
          { src: media("queimada/slide-5.webp"), w: 1080, h: 1440, alt: "Camisetas e bonés do evento" },
          { src: media("queimada/slide-6.webp"), w: 1080, h: 1440, alt: "Troféu de campeão e medalha" },
          { src: media("queimada/slide-7.webp"), w: 1080, h: 1440, alt: "Placas e tendas do evento" },
          { src: media("queimada/slide-8.webp"), w: 1080, h: 1440, alt: "Recovery e brindes" },
          { src: media("queimada/slide-9.webp"), w: 1080, h: 1440, alt: "Obrigado" }
        ],
      },
      {
        layout: "grid2",
        images: [
          { src: media("queimada/foto-1.webp"), w: 1920, h: 1080, alt: "Foto do evento com a identidade aplicada" },
          { src: media("queimada/foto-2.webp"), w: 1920, h: 1081, alt: "Foto do evento com a identidade aplicada" },
          { src: media("queimada/foto-3.webp"), w: 1920, h: 1081, alt: "Foto do evento com a identidade aplicada" },
          { src: media("queimada/foto-4.webp"), w: 1920, h: 1081, alt: "Foto do evento com a identidade aplicada" },
          { src: media("queimada/foto-5.webp"), w: 1920, h: 1081, alt: "Foto do evento com a identidade aplicada" }
        ],
      },
      {
        layout: "grid4",
        images: [
          { src: media("queimada/evento-01.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-02.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-03.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-04.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-05.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-06.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-07.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-08.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-09.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-10.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-11.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-12.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-13.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-14.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" },
          { src: media("queimada/evento-15.webp"), w: 1080, h: 1919, alt: "Identidade aplicada no evento" }
        ],
      },
    ],
  },
  {
    slug: "ogef",
    title: "Ogef",
    category: "Direção de arte",
    cover: media("projetos/capa-ogef.webp"),
    coverAlt: "Camiseta Ogef sobre grama de Minecraft",
    summary: "Campanha da camiseta Ogef que leva as fotos do mundo real para dentro do Minecraft.",
    client: "Ogef",
    role: "Direção de arte",
    paragraphs: [
      "Campanha da camiseta “Trabalhando porque não fiz um canal de Minecraft em 2012.”, da Ogef.",
      "As fotos feitas na rua viraram cenas do Minecraft: o cenário é trocado pelo jogo e o modelo continua o mesmo. Abaixo, cada foto original ao lado da montagem final.",
    ],
    blocks: [
      {
        layout: "feed",
        caption: "Da foto ao Minecraft",
        images: [
          { src: media("ogef/hero-original.webp"), w: 1080, h: 1350, alt: "Retrato: foto original" },
          { src: media("ogef/hero-minecraft.webp"), w: 1080, h: 1350, alt: "Retrato: montagem com Minecraft" },
          { src: media("ogef/camara-original.webp"), w: 1080, h: 1350, alt: "Câmara: foto original" },
          { src: media("ogef/camara-minecraft.webp"), w: 1080, h: 1350, alt: "Câmara: montagem com Minecraft" },
          { src: media("ogef/warden-original.webp"), w: 1080, h: 1350, alt: "Warden: foto original" },
          { src: media("ogef/warden-minecraft.webp"), w: 1080, h: 1350, alt: "Warden: montagem com Minecraft" },
          { src: media("ogef/casa-original.webp"), w: 1080, h: 1350, alt: "Casa automática: foto original" },
          { src: media("ogef/casa-minecraft.webp"), w: 1080, h: 1350, alt: "Casa automática: montagem com Minecraft" },
          { src: media("ogef/fogo-original.webp"), w: 1080, h: 1350, alt: "Fogo: foto original" },
          { src: media("ogef/fogo-minecraft.webp"), w: 1080, h: 1350, alt: "Fogo: montagem com Minecraft" },
          { src: media("ogef/machado-original.webp"), w: 1080, h: 1350, alt: "Machado: foto original" },
          { src: media("ogef/machado-minecraft.webp"), w: 1080, h: 1350, alt: "Machado: montagem com Minecraft" },
          { src: media("ogef/por-do-sol-original.webp"), w: 1080, h: 1350, alt: "Pôr do sol: foto original" },
          { src: media("ogef/por-do-sol-minecraft.webp"), w: 1080, h: 1350, alt: "Pôr do sol: montagem com Minecraft" },
          { src: media("ogef/camisa.webp"), w: 1080, h: 1350, alt: "Camiseta Ogef sobre grama de Minecraft" }
        ],
      },
    ],
  },
  {
    slug: "blog-da-raposa",
    title: "Blog da Raposa",
    category: "Social media",
    cover: media("projetos/capa-blog-da-raposa.webp"),
    coverAlt: "Mosaico de artes do Blog da Raposa sobre o Cruzeiro",
    summary: "Artes de dias de jogo, anúncios e notícias do Cruzeiro para o Blog da Raposa.",
    client: "Blog da Raposa",
    paragraphs: [
      "Artes para o Blog da Raposa, sobre o Cruzeiro: dias de jogo, gols, anúncios de reforços, escalações e notícias.",
    ],
    blocks: [
      {
        layout: "feed",
        caption: "Dias de jogo",
        images: [
          { src: media("blog-da-raposa/cruzeiro-x-pattico2.webp"), w: 1080, h: 1350, alt: "Dia de clássico: Cruzeiro x Atlético" },
          { src: media("blog-da-raposa/crupiecearteleirao.webp"), w: 1080, h: 1350, alt: "Zêro Piece: em busca do título sul-americano" },
          { src: media("blog-da-raposa/cruzeiro-x-bocajr.webp"), w: 1080, h: 1385, alt: "Hoje é dia de Sula: Cruzeiro x Boca Juniors" },
          { src: media("blog-da-raposa/alianza-x-cruzeiro1.webp"), w: 1080, h: 1350, alt: "Hoje é dia de Sula: Alianza x Cruzeiro" },
          { src: media("blog-da-raposa/cruzeiro-x-universidad-catlica-quito.webp"), w: 1080, h: 1350, alt: "Hoje é dia de Sula: Cruzeiro x Universidad Católica" },
          { src: media("blog-da-raposa/labestia-x-la-calera.webp"), w: 1080, h: 1350, alt: "La Bestia: Cruzeiro x Unión La Calera" },
          { src: media("blog-da-raposa/finalssima.webp"), w: 1080, h: 1350, alt: "Finalíssima" },
          { src: media("blog-da-raposa/nacasadodrago.webp"), w: 1080, h: 1350, alt: "Na casa do Dragão" },
          { src: media("blog-da-raposa/cruzeiro-x-botafogo-2.webp"), w: 1080, h: 1385, alt: "Cruzeiro x Botafogo" },
          { src: media("blog-da-raposa/cruzeiro-x-juventude.webp"), w: 1080, h: 1385, alt: "Cruzeiro x Juventude" },
          { src: media("blog-da-raposa/cruzeiroxcuiab.webp"), w: 1000, h: 1350, alt: "Cruzeiro x Cuiabá" },
          { src: media("blog-da-raposa/cruzeiro-x-internacional.webp"), w: 1080, h: 1385, alt: "Hoje é dia de Cruzeiro: Cruzeiro x Internacional" },
          { src: media("blog-da-raposa/cruzeiro-x-bahia.webp"), w: 1080, h: 1350, alt: "Cruzeiro x Bahia no celular de um torcedor" },
          { src: media("blog-da-raposa/cruzeiro-x-amrica.webp"), w: 1080, h: 1350, alt: "Cruzeiro x América: tudo está em jogo" },
          { src: media("blog-da-raposa/cru-x-athletic.webp"), w: 1080, h: 1350, alt: "Cruzeiro x Athletic" },
          { src: media("blog-da-raposa/cru-x-gremio2.webp"), w: 1080, h: 1350, alt: "Cruzeiro x Grêmio" },
          { src: media("blog-da-raposa/cruxcor.webp"), w: 1080, h: 1350, alt: "Cruzeiro x Corinthians: a finalíssima no jornal" },
          { src: media("blog-da-raposa/cruxflu.webp"), w: 1080, h: 1350, alt: "Cruzeiro x Fluminense" },
          { src: media("blog-da-raposa/crufla-blog.webp"), w: 1080, h: 1350, alt: "Cruzeiro x Flamengo" },
          { src: media("blog-da-raposa/palmeiras-x-cruzeiro.webp"), w: 1080, h: 1385, alt: "Dia de Cruzeiro: Palmeiras x Cruzeiro" },
          { src: media("blog-da-raposa/deadblue.webp"), w: 1080, h: 1385, alt: "Hoje tem Cruzeiro" },
          { src: media("blog-da-raposa/cru-zei-ro.webp"), w: 1080, h: 1350, alt: "Cru-Zei-Ro!" },
          { src: media("blog-da-raposa/capito-bolasie-x-amrica2.webp"), w: 1080, h: 1350, alt: "Capitão Bolasie: Cruzeiro x América" },
          { src: media("blog-da-raposa/cold-pereira-blog.webp"), w: 1080, h: 1350, alt: "Cold Pereira" },
          { src: media("blog-da-raposa/lvaro-barreal-azul.webp"), w: 1080, h: 1350, alt: "É gol de Álvaro Barreal" },
          { src: media("blog-da-raposa/crugre2.webp"), w: 1080, h: 1385, alt: "Cruzeiro x Grêmio: o técnico e as cartas" }
        ],
      },
      {
        layout: "feed",
        caption: "Anúncios, escalações e notícias",
        images: [
          { src: media("blog-da-raposa/anncio-kaiojorge.webp"), w: 1080, h: 1080, alt: "Anúncio de Kaio Jorge" },
          { src: media("blog-da-raposa/anncio-lautarodaz.webp"), w: 1080, h: 1080, alt: "Anúncio de Lautaro Díaz: o currículo" },
          { src: media("blog-da-raposa/jonathan-jesus.webp"), w: 1080, h: 1080, alt: "Anúncio de Jonathan Jesus" },
          { src: media("blog-da-raposa/matheus-pereira.webp"), w: 1080, h: 1080, alt: "Matheus Pereira: funcionário do mês" },
          { src: media("blog-da-raposa/dia-do-fico.webp"), w: 1080, h: 1080, alt: "Dia do Fico no jornal do Blog da Raposa" },
          { src: media("blog-da-raposa/aa.webp"), w: 1080, h: 1080, alt: "Quem joga? Escalação" },
          { src: media("blog-da-raposa/escala-cruxlibertad.webp"), w: 1080, h: 1080, alt: "Escalação: Cruzeiro x Libertad" },
          { src: media("blog-da-raposa/compra-do-professor.webp"), w: 1080, h: 1350, alt: "A compra do professor" },
          { src: media("blog-da-raposa/diniz.webp"), w: 1080, h: 1350, alt: "Fernando Diniz, de funcionário a técnico" }
        ],
      },
    ],
  },
  {
    slug: "pedro-reis",
    title: "Pedro Reis",
    category: "Social media",
    cover: media("projetos/capa-pedro-reis.webp"),
    coverAlt: "Mosaico de artes de Pedro Reis sobre o Cruzeiro",
    summary: "Artes de mercado da bola, números e especiais do Cruzeiro para Pedro Reis.",
    client: "Pedro Reis",
    paragraphs: [
      "Artes para Pedro Reis, a Voz Celeste: mercado da bola, números e rankings da história do Cruzeiro e especiais.",
    ],
    blocks: [
      {
        layout: "feed",
        caption: "Mercado da bola",
        images: [
          { src: media("pedro-reis/j-pensou-jhonarias.webp"), w: 1080, h: 1350, alt: "Já pensou? Jhon Arias" },
          { src: media("pedro-reis/kenyarroyo.webp"), w: 1080, h: 1350, alt: "Possível transferência: Keny Arroyo" },
          { src: media("pedro-reis/luissinisterra.webp"), w: 1080, h: 1350, alt: "Possível transferência: Luis Sinisterra" },
          { src: media("pedro-reis/niservillarreal.webp"), w: 1080, h: 1350, alt: "Contratado: Néiser Villarreal" },
          { src: media("pedro-reis/possveltransferncia-chico.webp"), w: 1080, h: 1350, alt: "Possível transferência: Chico da Costa" },
          { src: media("pedro-reis/possveltransferncia-lucas-verssimo.webp"), w: 1080, h: 1350, alt: "Possível transferência: Lucas Veríssimo" },
          { src: media("pedro-reis/possveltransferncia-vito.webp"), w: 1080, h: 1350, alt: "Possível transferência: Vitor Vitão" },
          { src: media("pedro-reis/valentn-gmez2.webp"), w: 1080, h: 1350, alt: "Possível transferência: Valentín Gómez" },
          { src: media("pedro-reis/dinneno.webp"), w: 1080, h: 1350, alt: "De saída? Dinenno" },
          { src: media("pedro-reis/kaiojorge.webp"), w: 1080, h: 1350, alt: "Kaio Jorge no velho oeste" }
        ],
      },
      {
        layout: "feed",
        caption: "Números e rankings",
        images: [
          { src: media("pedro-reis/maisjogos2.webp"), w: 1080, h: 1350, alt: "Mais jogos no elenco" },
          { src: media("pedro-reis/estrangeiros.webp"), w: 1080, h: 1350, alt: "Estrangeiros com mais jogos" },
          { src: media("pedro-reis/maioresvendas2.webp"), w: 1080, h: 1350, alt: "Maiores vendas da história" },
          { src: media("pedro-reis/maiscaras.webp"), w: 1080, h: 1350, alt: "Contratações mais caras" },
          { src: media("pedro-reis/valoresdocabuloso2.webp"), w: 1080, h: 1350, alt: "Jogadores mais valiosos" },
          { src: media("pedro-reis/maiorescampees.webp"), w: 1080, h: 1350, alt: "Os maiores campeões" },
          { src: media("pedro-reis/maiorespblicos1.webp"), w: 1080, h: 1350, alt: "Maiores públicos da temporada" },
          { src: media("pedro-reis/boladeprata.webp"), w: 1080, h: 1350, alt: "Oito Bolas de Prata" },
          { src: media("pedro-reis/cruzeironobrasileiro.webp"), w: 1080, h: 1350, alt: "Cruzeiro no Brasileirão" },
          { src: media("pedro-reis/aproveitamento.webp"), w: 1080, h: 1350, alt: "Aproveitamento em casa e fora" },
          { src: media("pedro-reis/2013-2025.webp"), w: 1080, h: 1350, alt: "Camisas 01, 09 e 10 de 2013 a 2025" }
        ],
      },
      {
        layout: "feed",
        caption: "Especiais",
        images: [
          { src: media("pedro-reis/100jogos-kaiki.webp"), w: 1080, h: 1350, alt: "100 jogos de Kaiki" },
          { src: media("pedro-reis/maestropereira2.webp"), w: 1080, h: 1350, alt: "Maestro Pereira" },
          { src: media("pedro-reis/prof-jardim.webp"), w: 1080, h: 1350, alt: "Professor Jardim no quadro tático" },
          { src: media("pedro-reis/jogoscompofex.webp"), w: 1080, h: 1440, alt: "Jogos com o Pofexô" },
          { src: media("pedro-reis/v2-pedro-reis-a-voz-celeste.webp"), w: 1080, h: 1350, alt: "A Voz Celeste: Pedro Reis é celeste" }
        ],
      },
    ],
  },
  {
    slug: "442fx",
    title: "442FX",
    category: "Social media",
    cover: media("projetos/capa-442fx.webp"),
    coverAlt: "Mosaico de posts da 442FX",
    summary: "Posts da 442FX sobre futebol, Copa do Mundo, eSports e as reportagens da Coluna 442.",
    client: "442FX",
    year: "2026–hoje",
    role: "Diretor criativo e jornalista",
    paragraphs: [
      "Na 442FX, onde sou diretor criativo e jornalista desde 2026, crio os posts do perfil: Copa do Mundo e Seleção, futebol, eSports e as peças das reportagens da Coluna 442.",
    ],
    blocks: [
      {
        layout: "feed",
        caption: "Copa do Mundo e Seleção",
        images: [
          { src: media("442fx/escalacao.webp"), w: 1080, h: 1350, alt: "Escalação da Seleção Brasileira" },
          { src: media("442fx/brasil-x-noruega.webp"), w: 1080, h: 1440, alt: "Hoje tem Brasil: Brasil x Noruega" },
          { src: media("442fx/hoje-tem-brasil.webp"), w: 1080, h: 1440, alt: "Hoje tem Brasil" },
          { src: media("442fx/craque-do-jogo.webp"), w: 1080, h: 1350, alt: "Craque do jogo: Matheus Cunha" },
          { src: media("442fx/alerta-brasil.webp"), w: 1080, h: 1440, alt: "Alerta extremo: o Brasil ganhou" },
          { src: media("442fx/placar-final.webp"), w: 1080, h: 1350, alt: "Placar final: Brasil x Haiti" },
          { src: media("442fx/espanha-x-belgica.webp"), w: 1080, h: 1440, alt: "Espanha x Bélgica no fliperama" },
          { src: media("442fx/franca-x-espanha.webp"), w: 1080, h: 1440, alt: "França x Espanha" },
          { src: media("442fx/grande-final.webp"), w: 1080, h: 1440, alt: "A grande final: Messi como Odisseu" }
        ],
      },
      {
        layout: "feed",
        caption: "E se LoL fosse futebol?",
        images: [
          { src: media("442fx/lol-futebol-capa.webp"), w: 1080, h: 1350, alt: "E se LoL fosse futebol? Capa" },
          { src: media("442fx/lol-futebol-2.webp"), w: 1080, h: 1350, alt: "LOUD e Palmeiras, paiN e São Paulo" },
          { src: media("442fx/lol-futebol-3.webp"), w: 1080, h: 1350, alt: "Keyd e Fluminense, RED Canids e Cruzeiro" },
          { src: media("442fx/lol-futebol-4.webp"), w: 1080, h: 1350, alt: "Fúria e Corinthians, Leviatán e Bragantino" },
          { src: media("442fx/lol-futebol-5.webp"), w: 1080, h: 1350, alt: "Los Grandes e Flamengo, Fluxo e Vasco" }
        ],
      },
      {
        layout: "feed",
        caption: "Coluna 442",
        images: [
          { src: media("442fx/namorados-capa.webp"), w: 1080, h: 1440, alt: "Especial Dia dos Namorados: Muito além do GG" },
          { src: media("442fx/amd-e-raafa.webp"), w: 1080, h: 1440, alt: "AMD e Raafa" },
          { src: media("442fx/blu-e-zap.webp"), w: 1080, h: 1440, alt: "Blu e Zap" },
          { src: media("442fx/saude-mental-capa.webp"), w: 1080, h: 1440, alt: "Saúde mental em jogo" },
          { src: media("442fx/visao-do-psicologo.webp"), w: 1080, h: 1440, alt: "Visão do psicólogo: Bruno Garcia" },
          { src: media("442fx/visao-dos-jogadores.webp"), w: 1080, h: 1440, alt: "Visão dos jogadores: Yungher e Siduzord" }
        ],
      },
      {
        layout: "feed",
        caption: "Esportes e eSports",
        images: [
          { src: media("442fx/forcas-tadeu.webp"), w: 1080, h: 1440, alt: "Forças, Tadeu!" },
          { src: media("442fx/oscar-mao-santa.webp"), w: 1080, h: 1350, alt: "Mão Santa: Oscar Schmidt" },
          { src: media("442fx/giuliano.webp"), w: 1080, h: 1440, alt: "Pôster com jogadores do futebol brasileiro" },
          { src: media("442fx/g2-campeoes.webp"), w: 1080, h: 1350, alt: "G2 campeões do First Stand 2026" },
          { src: media("442fx/rafifa.webp"), w: 1080, h: 1440, alt: "Rafifa" },
          { src: media("442fx/agenda-outubro.webp"), w: 1080, h: 1440, alt: "Agenda de outubro" },
          { src: media("442fx/aniversario-imbizita.webp"), w: 1080, h: 1440, alt: "Dia do Bolo: aniversário de Imbizita" }
        ],
      },
    ],
  },
  {
    slug: "maracaya",
    title: "Maracayá",
    category: "Identidade visual",
    cover: media("projetos/capa-maracaya.webp"),
    coverAlt: "Símbolo M da Maracayá sobre fundo laranja",
    summary: "Identidade visual da hamburgueria Maracayá: é para quem tem fome selvagem.",
    client: "Maracayá",
    role: "Identidade visual",
    paragraphs: [
      "Identidade visual da Maracayá, uma hamburgueria para quem tem fome selvagem.",
      "O projeto reúne marca, símbolo, cores, tipografia e padronagem de onça, aplicados em embalagens, uniformes e nos posts das redes sociais.",
    ],
    blocks: [
      {
        layout: "full",
        images: [
          { src: media("maracaya/marca.webp"), w: 1920, h: 1080, alt: "Marca Maracayá: é para quem tem fome selvagem" }
        ],
      },
      {
        layout: "grid2",
        images: [
          { src: media("maracaya/paleta.webp"), w: 1920, h: 1080, alt: "Símbolo e paleta de cores" },
          { src: media("maracaya/tipografia.webp"), w: 1920, h: 1080, alt: "Tipografia: Skynrd, Citrus Gothic e Azo Sans" },
          { src: media("maracaya/rugido-que-sacia.webp"), w: 1920, h: 1080, alt: "Rugido que sacia" },
          { src: media("maracaya/sabor-selvagem.webp"), w: 1920, h: 1080, alt: "Sabor selvagem: padronagem de onça" },
          { src: media("maracaya/fome-de-maracaya.webp"), w: 1920, h: 1080, alt: "Fome de Maracayá" },
          { src: media("maracaya/uniformes.webp"), w: 1920, h: 1080, alt: "Uniformes: avental e camisa polo" }
        ],
      },
      {
        layout: "grid3",
        aspect: "4/3",
        images: [
          { src: media("maracaya/batatas.webp"), w: 1920, h: 1080, alt: "Embalagens de batata nas três cores" },
          { src: media("maracaya/batata-preta.webp"), w: 1920, h: 1391, alt: "Embalagem de batata preta" },
          { src: media("maracaya/saco-de-papel.webp"), w: 1920, h: 1080, alt: "Sacos de papel com padronagem" },
          { src: media("maracaya/sacola-e-caixa.webp"), w: 1920, h: 1280, alt: "Sacola e caixa de hambúrguer" },
          { src: media("maracaya/papel-de-bandeja.webp"), w: 1920, h: 1280, alt: "Papel de bandeja com padronagem" },
          { src: media("maracaya/cartao.webp"), w: 1920, h: 1280, alt: "Cartão que acompanha o pedido" }
        ],
      },
      {
        layout: "feed",
        images: [
          { src: media("maracaya/avental.webp"), w: 1080, h: 1620, alt: "Atendente com avental" },
          { src: media("maracaya/camisa-polo.webp"), w: 1080, h: 1350, alt: "Camisa polo com o símbolo M" },
          { src: media("maracaya/caprichado.webp"), w: 1080, h: 1350, alt: "Post: Caprichado" },
          { src: media("maracaya/palavras.webp"), w: 1080, h: 1350, alt: "Um burger vale mais que palavras" },
          { src: media("maracaya/delivery.webp"), w: 1080, h: 1350, alt: "Peça pelo delivery" },
          { src: media("maracaya/emergencia.webp"), w: 1080, h: 1350, alt: "Quebre em caso de emergência" },
          { src: media("maracaya/fome-braba.webp"), w: 1080, h: 1350, alt: "Fome braba, sabor da selva" },
          { src: media("maracaya/e-amanha.webp"), w: 1080, h: 1350, alt: "É amanhã!" },
          { src: media("maracaya/chamado-da-fome.webp"), w: 1080, h: 1350, alt: "Dia 1: o chamado da fome selvagem" },
          { src: media("maracaya/ticket.webp"), w: 1080, h: 1350, alt: "Dia 3: o ticket da transformação" },
          { src: media("maracaya/convite.webp"), w: 1080, h: 1350, alt: "Dia 4: o convite selvagem" },
          { src: media("maracaya/fidelidade.webp"), w: 1080, h: 1350, alt: "Fidelidade selvagem" },
          { src: media("maracaya/sorteio.webp"), w: 1080, h: 1350, alt: "Um ano de burger grátis" }
        ],
      },
    ],
  },
  {
    slug: "logos",
    hidden: true,
    title: "Logo Design",
    category: "Logo",
    cover: media("projetos/capa-logos.webp"),
    coverAlt: "Os nove logos do portfólio em grade",
    summary: "Toda história começa com um sinal. Identidades que traduzem a essência de uma marca.",
    role: "Criação de logo",
    paragraphs: [
      "Toda história começa com um sinal. Identidades que traduzem a essência de uma marca.",
      "Nomes e histórias de cada projeto chegam em breve.",
    ],
    blocks: [
      {
        layout: "tiles",
        images: logoProjects.map((p) => ({ src: p.imageUrl ?? "", w: 300, h: 140, alt: p.name })),
      },
    ],
  },
];

/** Projetos visíveis no site (ocultos ficam fora da home, de /projetos e das páginas). */
export const projects = allProjects.filter((p) => !p.hidden);

export const PROJECT_CATEGORIES = [...new Set(projects.map((p) => p.category))];

/** Projetos com página própria em /projetos/$slug. */
export const projectPages = projects.filter((p) => !p.href && !p.inProduction);

export function findProject(slug: string) {
  const p = projectPages.find((p) => p.slug === slug);
  return p && arrumarProjeto(p);
}

export function nextProject(slug: string) {
  const i = projectPages.findIndex((p) => p.slug === slug);
  return projectPages.length > 1 ? projectPages[(i + 1) % projectPages.length] : undefined;
}
