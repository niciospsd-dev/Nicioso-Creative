import { describe, expect, it } from "vitest";
import { articles } from "./articles";
import { ARTICLES_EN } from "./articles-en";

const srcs = (html: string) => [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
const count = (html: string, tag: string) => html.split(tag).length - 1;

describe("Tradução das reportagens", () => {
  it("toda reportagem tem versão em inglês", () => {
    for (const a of articles) expect(ARTICLES_EN[a.slug], a.slug).toBeDefined();
  });
  it("a tradução mantém a mesma estrutura, imagens e links do original", () => {
    for (const a of articles) {
      const en = ARTICLES_EN[a.slug]!.bodyHtml;
      expect(en.length, a.slug).toBeGreaterThan(200);
      expect(srcs(en), a.slug).toEqual(srcs(a.bodyHtml));
      for (const tag of ["<p", "<h2", "<figure", "<blockquote", "<cite", "<div"]) {
        expect(count(en, tag), `${a.slug} ${tag}`).toBe(count(a.bodyHtml, tag));
      }
    }
  });
});
