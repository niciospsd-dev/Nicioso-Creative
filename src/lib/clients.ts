export interface PortfolioClient {
  name: string;
  logoUrl?: string;
  /** Largura ÷ altura do logo já recortado (sem margem transparente), usada para igualar o tamanho visual. */
  ratio?: number;
  /** Rosto recortado com contorno verde (influenciadores). */
  photoUrl?: string;
  /** Trabalho feito por meio de uma agência (aparece com * e nota). */
  via?: string;
}

// Times. Escudos oficiais (Wikimedia Commons e arquivos enviados pelo dono) convertidos para branco, com os detalhes vazados.
export const portfolioTeams: PortfolioClient[] = [
  { name: "Goiás Esporte Clube", logoUrl: "/media/clientes/goias-esporte-clube.webp", ratio: 1.003 },
  { name: "Atlético Goianiense", logoUrl: "/media/clientes/atletico-goianiense.webp", ratio: 0.597, via: "Ingresso S.A" },
  { name: "Vila Nova", logoUrl: "/media/clientes/vila-nova.webp", ratio: 0.848, via: "Ingresso S.A" },
  { name: "Remo", logoUrl: "/media/clientes/remo.webp", ratio: 0.906, via: "Ingresso S.A" },
  { name: "Gama", logoUrl: "/media/clientes/gama.webp", ratio: 0.629, via: "Dia a Dia Atacadista" },
];

/** Notas dos trabalhos feitos por meio de outra empresa: um * por nota, na ordem em que aparecem. */
export const VIA_NOTAS = [
  { via: "Ingresso S.A", texto: "Via agência Ingresso S.A." },
  { via: "Dia a Dia Atacadista", texto: "Via Dia a Dia Atacadista" },
] as const;

export function marcaVia(via?: string): string {
  const i = VIA_NOTAS.findIndex((n) => n.via === via);
  return i < 0 ? "" : "*".repeat(i + 1);
}

// Logos recortados das artes originais (public/media/*-cliente-*), sem margem transparente.
export const portfolioClients: PortfolioClient[] = [
  { name: "DO.IT", logoUrl: "/media/clientes/do-it.png", ratio: 0.715 },
  { name: "Due", logoUrl: "/media/clientes/due.png", ratio: 2.985 },
  { name: "Level 8", logoUrl: "/media/clientes/level-8.png", ratio: 4.469 },
  { name: "Ingresso S.A", logoUrl: "/media/clientes/ingresso-s-a.png", ratio: 7.143 },
  { name: "Floori.io", logoUrl: "/media/clientes/floori-io.png", ratio: 1.231 },
  { name: "Kasabono", logoUrl: "/media/clientes/kasabono.png", ratio: 8.421 },
  { name: "OléMidia", logoUrl: "/media/clientes/olemidia.png", ratio: 1.396 },
  { name: "Ogef", logoUrl: "/media/clientes/ogef.webp", ratio: 1.937 },
];

// Rostos enviados pelo dono, já recortados com contorno verde (só margens aparadas e otimizados).
export const portfolioInfluencers: PortfolioClient[] = [
  { name: "Jovirone", photoUrl: "/media/influenciadores/jovirone.webp" },
  { name: "Clayver!", photoUrl: "/media/influenciadores/clayver.webp" },
  { name: "Sofia Espanha", photoUrl: "/media/influenciadores/sofia-espanha.webp" },
  { name: "Abelha", photoUrl: "/media/influenciadores/abelha.webp" },
  { name: "Nicole Diretora", photoUrl: "/media/influenciadores/nicole-diretora.webp" },
];