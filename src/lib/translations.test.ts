import { describe, expect, it } from "vitest";
import { resolveLanguage, translate } from "./translations";

describe("Language selection", () => {
  it("uses Portuguese unless English is explicitly selected", () => {
    expect(resolveLanguage(null)).toBe("pt");
    expect(resolveLanguage("fr")).toBe("pt");
    expect(resolveLanguage("en")).toBe("en");
  });
  it("keeps original Portuguese when switching back", () => {
    expect(translate("Diretor criativo e jornalista", "en")).toBe("Creative director and journalist");
    expect(translate("Diretor criativo e jornalista", "pt")).toBe("Diretor criativo e jornalista");
  });
  it("preserves company names and real project identifiers", () => {
    expect(translate("Goiás Esporte Clube", "en")).toBe("Goiás Esporte Clube");
    expect(translate("Projeto 01", "en")).toBe("Project 01");
  });
});