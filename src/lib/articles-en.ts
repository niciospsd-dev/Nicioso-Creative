import saudeMental from "./articles-en/saude-mental.html?raw";
import namorados from "./articles-en/namorados.html?raw";
import maternidade from "./articles-en/maternidade.html?raw";
import grafite from "./articles-en/grafite-sobradinho.html?raw";

/** Versões em inglês das reportagens (tradução automática feita a partir do original em português).
    O corpo mantém exatamente a mesma estrutura, imagens e links do original; o site sinaliza a tradução com um asterisco. */
export type ArticleTranslation = { bodyHtml: string; coverAlt: string; coverCaption?: string };

export const ARTICLES_EN: Record<string, ArticleTranslation> = {
  "saude-mental": {
    bodyHtml: saudeMental,
    coverAlt: "Mental health at play — Yungher, Bruno Garcia and Siduzord",
    coverCaption: "Image: 442FX | Photo: Reproduction/Instagram (@brunogarciapsi, @renansiduzord and @yungherr)",
  },
  namorados: {
    bodyHtml: namorados,
    coverAlt: "Beyond the GG — couples in Brazilian esports",
    coverCaption: "Image: 442FX | Photo: Reproduction/Instagram/X (@raafa, @amd22k, @bluvlr and @zapvlr)",
  },
  maternidade: {
    bodyHtml: maternidade,
    coverAlt: "No pause: the challenges of motherhood in esports — Tayhuhu",
    coverCaption: "Image: 442FX | Photo: Reproduction/Instagram (@tayhuhu)",
  },
  "grafite-sobradinho": {
    bodyHtml: grafite,
    coverAlt: "Jahsa contributing his art to the mural",
    coverCaption: "Jahsa contributing his art to the mural. (credit: Vinicios Alexander)",
  },
};
