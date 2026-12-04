import { expect, it } from "vitest";
import { portfolioClients, portfolioInfluencers } from "./clients";

it("preserves the nine clients in the owner's requested order", () => {
  expect(portfolioClients.map((client) => client.name)).toEqual([
    "Goiás Esporte Clube", "DO.IT", "Due", "Level 8", "Ingresso S.A",
    "Floori.io", "Kasabono", "OléMidia", "Ogef",
  ]);
});

it("preserves the five influencers in the owner's requested order", () => {
  expect(portfolioInfluencers.map((client) => client.name)).toEqual([
    "Jovirone", "Clayver!", "Sofia Espanha", "Abelha", "Nicole Diretora",
  ]);
});