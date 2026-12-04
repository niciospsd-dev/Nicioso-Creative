/** Planos de thumbnail da página /thumbnails.
    PREÇOS E DETALHES AGUARDANDO O DONO: não inventar valores, prazos, revisões ou quantidades.
    Enquanto `price` for null, o card mostra "Sob consulta" (coerente com "Orçamentos sem compromisso"). */
export type ThumbnailPlan = {
  id: string;
  name: string;
  description: string;
  price: string | null;
  priceNote?: string;
  features: string[];
  highlight?: string;
  whatsappMessage: string;
};

export const THUMBNAIL_PLANS: ThumbnailPlan[] = [
  {
    id: "avulsa",
    name: "Avulsa",
    description: "Uma thumb pensada para um vídeo específico.",
    price: null,
    features: ["1 thumbnail", "Feita à mão, sem IA generativa", "Pensada para funcionar pequena no feed"],
    whatsappMessage: "Olá, Nicioso! Tenho interesse no plano Avulsa de thumbnail.",
  },
  {
    id: "pacote",
    name: "Pacote",
    description: "Várias thumbs de uma vez, com a mesma identidade.",
    price: null,
    features: ["Mais de uma thumbnail", "Visual consistente entre os vídeos", "Feitas à mão, sem IA generativa"],
    whatsappMessage: "Olá, Nicioso! Tenho interesse no plano Pacote de thumbnails.",
  },
  {
    id: "parceria",
    name: "Parceria",
    description: "Thumbs recorrentes para quem publica sempre.",
    price: null,
    features: ["Thumbnails recorrentes", "Identidade do canal acompanhada de perto", "Feitas à mão, sem IA generativa"],
    highlight: "Para canais ativos",
    whatsappMessage: "Olá, Nicioso! Tenho interesse no plano Parceria de thumbnails.",
  },
];
