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
  /** Linha curta abaixo do nome (ex.: "Para começar"). No plano em destaque vira a etiqueta. */
  tagline?: string;
  /** Plano em destaque (borda verde). Sem nenhum marcado, destaca o do meio quando são três. */
  destaque?: boolean;
  /** Linha antes dos itens (ex.: "Tudo do Save Room, e mais:"). */
  inclui?: string;
  itens: string[];
  /** Preço em reais (ex.: 190). */
  preco: number;
  /** Desconto em reais no pagamento à vista (ex.: 10). */
  descontoAVista?: number;
};

/** Grupo de thumbs da seção "Cases". `thumbs`: nomes dos arquivos em public/media/thumbs, sem o .webp. */
export type Case = {
  titulo: string;
  legenda?: string;
  thumbs: string[];
  /** Opcional: thumbs de antes do meu trabalho nesse canal (mostradas como "Antes" e "Depois"). */
  antes?: string[];
};

export type DadosProposta = {
  /** Nome do canal ou da marca, como aparece na proposta (ex.: "DUDAHRI"). */
  nomeCliente: string;
  apelido: string;
  fotoCliente?: string;
  /** Parágrafos separados por linha em branco; aceita **negrito** e *itálico*. */
  texto: string;
  planos?: Plano[];
  cases?: Case[];
  /** Opcional: banner do canal do cliente (prévia do canal no topo). */
  bannerCliente?: string;
  /** Opcional: thumbs atuais do canal do cliente (caminhos em /media/propostas/...). */
  thumbsAtuais?: string[];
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
    tagline: "Para começar",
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
    tagline: "Mais popular",
    destaque: true,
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
    tagline: "Estratégia e performance",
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

/** Cases padrão (canais de League of Legends primeiro). A primeira thumb de cada grupo sai em destaque. */
export const CASES_PADRAO: Case[] = [
  { titulo: "Jovirone", legenda: "League of Legends", thumbs: ["jovirone-01", "jovirone-07", "jovirone-08", "jovirone-10", "jovirone-05"] },
  { titulo: "Nicole Diretora", legenda: "League of Legends", thumbs: ["nicole-diretora-08", "nicole-diretora-01", "nicole-diretora-06", "nicole-diretora-02", "nicole-diretora-04"] },
  { titulo: "Sofia Espanha", legenda: "Valorant", thumbs: ["sofia-espanha-01", "sofia-espanha-06"] },
];

/** Nome de arquivo de public/media/thumbs (sem .webp) ou caminho completo começando com "/". */
export const thumbUrl = (arquivo: string) =>
  arquivo.startsWith("/") ? arquivo : `/media/thumbs/${arquivo.replace(/\.webp$/, "")}.webp`;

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
