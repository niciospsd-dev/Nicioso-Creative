/**
 * Propostas comerciais em links não listados (/p/<slug>).
 *
 * Os dados de cada cliente ficam em /propostas/<slug>.md (fora do código do site). Antes do build,
 * `scripts/propostas.mjs` transforma cada arquivo em /p-dados/<slug>.json, e a página busca esse
 * arquivo no navegador. Assim nenhum slug entra no JavaScript do site nem em links internos.
 * Propostas com senha são gravadas cifradas (AES-GCM, chave derivada da senha com PBKDF2).
 */

export type Plano = {
  /** Nome sem o "Plano", que é acrescentado na página (ex.: "Save Room"). */
  nome: string;
  icone?: string;
  /** Linha antes dos itens (ex.: "Tudo do Save Room, e mais:"). */
  inclui?: string;
  itens: string[];
  /** Preço em reais (ex.: 190). */
  preco: number;
  /** Desconto em reais no pagamento à vista (ex.: 10). */
  descontoAVista?: number;
};

export type DadosProposta = {
  nomeCliente: string;
  apelido: string;
  fotoCliente?: string;
  /** Parágrafos separados por linha em branco; aceita **negrito** e *itálico*. */
  texto: string;
  planos?: Plano[];
};

/** Formato de /p-dados/<slug>.json, gerado por scripts/propostas.mjs. */
export type ArquivoProposta = {
  v: 1;
  slug: string;
  /** Último dia válido, AAAA-MM-DD (horário de Brasília). */
  validade?: string;
  expirada?: boolean;
} & (
  | { protegida: false; dados?: DadosProposta }
  | { protegida: true; cifra?: { salt: string; iv: string; data: string; iteracoes: number } }
);

export const CONTATO = {
  email: "contato@nicioso.com",
  whatsapp: "https://wa.me/5562992178210",
  whatsappTexto: "+55 (62) 99217-8210",
  instagram: "https://www.instagram.com/nicioso_/",
};

export const PLANOS_PADRAO: Plano[] = [
  {
    nome: "Save Room",
    icone: "/media/propostas/icone-save-room.webp",
    itens: [
      "5 thumbnails por mês",
      "1 rodada de ajustes por peça",
      "Identidade visual padronizada para o canal",
      "Arquivos otimizados para YouTube (1280×720, até 2 MB)",
      "Entrega em até 72h",
    ],
    preco: 190,
    descontoAVista: 10,
  },
  {
    nome: "S.T.A.R.S.",
    icone: "/media/propostas/icone-stars.webp",
    inclui: "Tudo do Save Room, e mais:",
    itens: [
      "10 thumbnails por mês",
      "Entrega em até 48h",
      "Direção criativa: sugestão de conceito, texto e enquadramento para cada vídeo",
    ],
    preco: 350,
    descontoAVista: 20,
  },
  {
    nome: "Umbrella",
    icone: "/media/propostas/icone-umbrella.webp",
    itens: [
      "15 thumbnails por mês",
      "2 rodadas de ajustes por peça",
      "Entrega em até 24h, com prioridade máxima",
      "2 testes A/B por mês, com variações extras que não contam nas 15",
      "Relatório mensal com os resultados e recomendações para os próximos vídeos",
    ],
    preco: 625,
    descontoAVista: 25,
  },
];

/** "Sobre mim": conteúdo fixo, igual ao da proposta em PDF. */
export const SOBRE = {
  intro:
    "Gosto de trabalhar numa fronteira entre o **Design** e o **Jornalismo**. No geral, eu gosto de *contar histórias*. Às vezes é por meio de uma arte, às vezes por meio de uma reportagem.",
  educacao: [{ periodo: "2021-2025", titulo: "Universidade de Brasília, UnB", detalhe: "Jornalismo - Bacharelado" }],
  experiencia: [
    { periodo: ["Jan. 2025", "Presente"], empresa: "442fx", cargo: "Diretor Criativo e Jornalista", local: "Brasília, Distrito Federal - Brasil | Remoto" },
    { periodo: ["Fev. 2026", "Presente"], empresa: "Dia a Dia Atacadista", cargo: "Designer Gráfico", local: "Brasília, Distrito Federal - Brasil | Presencial" },
    { periodo: ["Fev. 2025", "Fev. 2026"], empresa: "Goiás Esporte Clube", cargo: "Designer Gráfico", local: "Goiânia, Goiás - Brasil | Presencial" },
    { periodo: ["Abr. 2024", "Fev. 2025"], empresa: "Floori.io", cargo: "Designer Gráfico", local: "Dover, Delaware - USA | Remoto" },
  ],
  idiomas: [
    { lingua: "Português", nivel: "nativo" },
    { lingua: "Inglês", nivel: "fluente" },
  ],
  softwares: [
    { sigla: "Ps", nome: "Photoshop" },
    { sigla: "Ai", nome: "Illustrator" },
    { sigla: "Ae", nome: "After Effects" },
    { sigla: "Pr", nome: "Premiere" },
    { sigla: "Cc", nome: "CapCut" },
    { sigla: "Bl", nome: "Blender" },
  ],
  interesses: ["Esportes", "eSports", "Jogos", "Marcenaria", "Animes", "Resident Evil"],
  premiacao: {
    titulo: "Brand Bola Awards 2025: Social Media",
    texto: "Integrante da equipe de marketing do Goiás E.C., premiada como “Melhor Social Media de Clube”",
  },
};

export const VANTAGENS = [
  "Design com posicionamento estratégico",
  "Comunicação ágil e fácil",
  "Soluções criativas e “fora da caixa”",
  "Vivência real no universo dos jogos",
  "Perfil mais atrativo e autêntico",
  "Constância e mais presença online",
];

export const CITACAO = {
  texto: "Design é o primeiro estágio da paixão entre *seu consumidor e sua marca*",
  autora: "Flávia Barbieri",
};

export const OBJETIVO =
  "Criar thumbnails que se **destaquem no feed, aumentem a taxa de cliques** (CTR) e reforcem a **identidade visual do canal**, visando garantir que cada vídeo comunique sua proposta em segundos e atraia o público certo.";

export const ETAPAS = [
  { titulo: "Estratégia", itens: ["Análise do canal atual", "Estudo do nicho e concorrentes", "Levantamento de referências", "Definição de metas de CTR"] },
  { titulo: "Direção", itens: ["Conceito visual do canal", "Paleta e tipografia", "Padrão de enquadramento", "Tom das chamadas"] },
  { titulo: "Criação", itens: ["Briefing por vídeo", "Composição e tratamento", "Texto de impacto", "Variações para teste A/B"] },
  { titulo: "Gestão de marca", itens: ["Padronização por série", "Adaptação para Shorts e redes", "Suporte contínuo"] },
  { titulo: "Crescimento", itens: ["Análise de CTR e retenção", "Testes A/B recorrentes", "Otimização orientada a dados", "Evolução do visual do canal"] },
];

const thumb = (f: string) => `/media/thumbs/${f}.webp`;

/** Cases selecionados. Imagens provisórias tiradas da galeria do site até chegarem as definitivas. */
export const CASES = [
  {
    titulo: "Jovirone",
    legenda: "Thumbnails criadas para o streamer **Jovirone** no período de 2025 a 2026.",
    imagens: ["jovirone-01", "jovirone-02", "jovirone-03", "jovirone-04", "jovirone-05"].map(thumb),
  },
  {
    titulo: "Nicole",
    legenda: "Thumbnails criadas para a streamer **Nicole Diretora** no período de 2025 a 2026.",
    imagens: ["nicole-diretora-01", "nicole-diretora-02", "nicole-diretora-03", "nicole-diretora-04", "nicole-diretora-05"].map(thumb),
  },
  {
    titulo: "Outros jogos",
    legenda: "Thumbnails para diversos clientes como: Sofia Espanha, Abelha, Level8 e testes para a Cloud9.",
    imagens: ["sofia-espanha-01", "sofia-espanha-02", "abelha-01", "sofia-espanha-03", "abelha-02", "abelha-03"].map(thumb),
  },
];

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Data de hoje em Brasília, AAAA-MM-DD. */
export function hojeBrasilia(agora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(agora);
}

/** A proposta vale até o fim do dia da validade (horário de Brasília). */
export const expirou = (validade: string | undefined, hoje = hojeBrasilia()) => !!validade && hoje > validade;

export type Trecho = { texto: string; negrito?: boolean; italico?: boolean };

/** Divide um texto com **negrito**, *itálico* e ***os dois*** em trechos. Não interpreta HTML. */
export function trechos(md: string): Trecho[] {
  const out: Trecho[] = [];
  const re = /\*\*\*([^*]+)\*\*\*|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  for (let m = re.exec(md); m; m = re.exec(md)) {
    if (m.index > last) out.push({ texto: md.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ texto: m[1], negrito: true, italico: true });
    else if (m[2] !== undefined) out.push({ texto: m[2], negrito: true });
    else if (m[3] !== undefined) out.push({ texto: m[3], italico: true });
    last = m.index + m[0].length;
  }
  if (last < md.length) out.push({ texto: md.slice(last) });
  return out;
}

export const paragrafos = (md: string) => md.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);

/** Letras das teclas da capa: só letras e números, em maiúsculas. */
export const teclas = (nome: string) => [...nome.toLocaleUpperCase("pt-BR")].filter((c) => /[\p{L}\p{N}]/u.test(c));

const b64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

/** Abre uma proposta protegida. Senha errada → lança erro. */
export async function abrirComSenha(cifra: { salt: string; iv: string; data: string; iteracoes: number }, senha: string): Promise<DadosProposta> {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveKey"]);
  const chave = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: b64(cifra.salt), iterations: cifra.iteracoes, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const claro = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(cifra.iv) }, chave, b64(cifra.data));
  return JSON.parse(new TextDecoder().decode(claro)) as DadosProposta;
}

export const SLUG_VALIDO = /^[a-z0-9-]{3,80}$/;
