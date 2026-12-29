import { expect, it } from "vitest";
import { portfolioClients, portfolioInfluencers, portfolioTeams } from "./clients";

it("lists the teams, marking the ones made through Ingresso S.A.", () => {
  expect(portfolioTeams.map((client) => client.name)).toEqual(["Goiás Esporte Clube", "Atlético Goianiense", "Vila Nova"]);
  expect(portfolioTeams.filter((client) => client.via).map((client) => client.via)).toEqual(["Ingresso S.A", "Ingresso S.A"]);
});

it("preserves the eight companies and agencies in the owner's requested order", () => {
  expect(portfolioClients.map((client) => client.name)).toEqual([
    "DO.IT", "Due", "Level 8", "Ingresso S.A",
    "Floori.io", "Kasabono", "OléMidia", "Ogef",
  ]);
});

it("preserves the five influencers in the owner's requested order", () => {
  expect(portfolioInfluencers.map((client) => client.name)).toEqual([
    "Jovirone", "Clayver!", "Sofia Espanha", "Abelha", "Nicole Diretora",
  ]);
});