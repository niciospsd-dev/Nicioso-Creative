import { describe, expect, it } from "vitest";
import { findProject } from "./projects";
import { SPORTS_COPY, sportsLang } from "./sports";

describe("Sports design page", () => {
  it("opens in Spanish unless the link asks for another language", () => {
    expect(sportsLang("")).toBe("es");
    expect(sportsLang("?lang=pt-BR")).toBe("pt");
    expect(sportsLang("?lang=en-US")).toBe("en");
    expect(sportsLang("?lang=fr")).toBe("es");
  });
  it("names every gallery group in every language", () => {
    for (const copy of Object.values(SPORTS_COPY)) {
      expect(copy.goias.groups).toHaveLength(findProject("goias")!.blocks!.length);
      expect(copy.cruzeiro.groups).toHaveLength(findProject("blog-da-raposa")!.blocks!.length);
    }
  });
});
