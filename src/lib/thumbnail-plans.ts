/** Planos mensais de thumbnail da página /thumbnails (valores e condições definidos pelo dono). */
export type ThumbnailPlan = {
  id: string;
  name: string;
  /** Linha curta abaixo do nome (ex.: "Para começar"). */
  tagline: string;
  /** Preço mensal já formatado. */
  price: string;
  /** Linha abaixo do preço (preço por thumb, economia). */
  priceNote: string;
  /** Plano anterior incluído ("Tudo do Ouro, e mais:"). */
  includes?: string;
  features: string[];
  highlight?: boolean;
  whatsappMessage: string;
  /** Depois do preço (padrão "/mês"; vazio para pagamento único). */
  unit?: string;
  /** Valor cheio já formatado, mostrado riscado acima do preço (propostas). */
  fullPrice?: string;
  /** Texto do botão (padrão "Quero este plano"). */
  cta?: string;
};

export const THUMBNAIL_PLANS: ThumbnailPlan[] = [
  {
    id: "ouro",
    name: "Ouro",
    tagline: "Para começar",
    price: "R$ 190",
    priceNote: "R$ 38 por thumbnail",
    features: [
      "5 thumbnails por mês",
      "1 rodada de ajustes por peça",
      "Identidade visual padronizada para o canal",
      "Arquivos otimizados para YouTube (1280×720, até 2 MB)",
      "Entrega em até 72h",
    ],
    whatsappMessage: "Olá, Nicioso! Tenho interesse no plano Ouro de thumbnails.",
  },
  {
    id: "diamante",
    name: "Diamante",
    tagline: "Mais popular",
    price: "R$ 350",
    priceNote: "R$ 35 por thumbnail · economize 22% em relação à avulsa",
    includes: "Tudo do Ouro, e mais:",
    features: [
      "10 thumbnails por mês",
      "Entrega em até 48h, com prioridade na fila",
      "Direção criativa: sugestão de conceito, texto e enquadramento para cada vídeo",
    ],
    highlight: true,
    whatsappMessage: "Olá, Nicioso! Tenho interesse no plano Diamante de thumbnails.",
  },
  {
    id: "desafiante",
    name: "Desafiante",
    tagline: "Estratégia e performance",
    price: "R$ 625",
    priceNote: "~R$ 42 por thumbnail · testes A/B e análise inclusos",
    includes: "Tudo do Diamante, e mais:",
    features: [
      "15 thumbnails por mês",
      "2 rodadas de ajustes por peça",
      "Entrega em até 24h, com prioridade máxima",
      "2 testes A/B por mês, com variações extras que não contam nas 15",
      "Relatório mensal com os resultados e recomendações para os próximos vídeos",
    ],
    whatsappMessage: "Olá, Nicioso! Tenho interesse no plano Desafiante de thumbnails.",
  },
];

export const SINGLE_THUMBNAIL = {
  price: "R$ 45",
  whatsappMessage: "Olá, Nicioso! Quero uma thumbnail avulsa.",
};

/** "Como funciona": termos que valem para todos os planos. */
export const PLAN_TERMS: { title: string; text: string; icon: "ajuste" | "prazo" | "fidelidade" | "ab" }[] = [
  { icon: "ajuste", title: "Ajuste", text: "Mudanças pontuais de texto, cor, posição ou troca de imagem. Mudar o conceito inteiro conta como uma nova thumbnail." },
  { icon: "prazo", title: "Prazos", text: "Contados a partir do envio do briefing e do material (título, prints ou frames do vídeo)." },
  { icon: "fidelidade", title: "Fidelidade", text: "Nenhuma. Dá pra cancelar a qualquer momento, avisando antes da próxima cobrança." },
  { icon: "ab", title: "Testes A/B", text: "Eu crio as variações e analiso os resultados. O teste roda no próprio YouTube, pela ferramenta “Testar e comparar”, no canal do cliente." },
];
