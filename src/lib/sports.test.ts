import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { GALLERIES, SPORTS_COPY, sportsLang, TREND_TAGS } from "./sports";

describe("Sports design page", () => {
  it("opens in Spanish unless the link asks for another language", () => {
    expect(sportsLang("")).toBe("es");
    expect(sportsLang("?lang=pt-BR")).toBe("pt");
    expect(sportsLang("?lang=en-US")).toBe("en");
    expect(sportsLang("?lang=fr")).toBe("es");
  });
  it("points every gallery art to a real file, once", () => {
    const files = Object.values(GALLERIES).flatMap((gallery) => Object.values(gallery).flat());
    expect(files.filter((file) => !existsSync(`public/media/${file}.webp`))).toEqual([]);
    expect(new Set(files).size).toBe(files.length);
    expect(Object.keys(TREND_TAGS).sort()).toEqual([...GALLERIES.goias.trends, ...GALLERIES.cruzeiro.trends].sort());
    expect(Object.keys(SPORTS_COPY.es.groups)).toEqual(Object.keys(SPORTS_COPY.pt.groups));
  });
});
