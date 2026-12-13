import { describe, expect, it } from "vitest";
// @ts-expect-error -- script Node em JavaScript, sem tipos
import { cifrar, lerProposta } from "../../scripts/propostas.mjs";
import { abrirComSenha, expirou, paragrafos, teclas, trechos } from "./propostas";

describe("propostas", () => {
  it("interpreta negrito, itálico e os dois", () => {
    expect(trechos("a **b** *c* ***d*** e")).toEqual([
      { texto: "a " },
      { texto: "b", negrito: true },
      { texto: " " },
      { texto: "c", italico: true },
      { texto: " " },
      { texto: "d", negrito: true, italico: true },
      { texto: " e" },
    ]);
  });

  it("separa parágrafos por linha em branco", () => {
    expect(paragrafos("um\ncontinua\n\ndois\n")).toEqual(["um continua", "dois"]);
  });

  it("gera uma tecla por letra", () => {
    expect(teclas("Dudahri")).toEqual(["D", "U", "D", "A", "H", "R", "I"]);
    expect(teclas("João S.")).toEqual(["J", "O", "Ã", "O", "S"]);
  });

  it("vale até o fim do dia da validade", () => {
    expect(expirou("2026-12-13", "2026-12-13")).toBe(false);
    expect(expirou("2026-12-13", "2026-12-14")).toBe(true);
    expect(expirou(undefined, "2030-01-01")).toBe(false);
  });

  it("abre com a senha certa e recusa a errada", async () => {
    const dados = { nomeCliente: "TESTE", apelido: "Teste", texto: "Olá" };
    const cifra = await cifrar(dados, "segredo");
    await expect(abrirComSenha(cifra, "segredo")).resolves.toEqual(dados);
    await expect(abrirComSenha(cifra, "errada")).rejects.toBeDefined();
  });

  it("lê a proposta de exemplo da Duda", () => {
    const p = lerProposta("propostas/duda-lw9pbz.md");
    expect(p.slug).toBe("duda-lw9pbz");
    expect(p.dados.nomeCliente).toBe("DUDAHRI");
    expect(paragrafos(p.dados.texto)).toHaveLength(3);
  });
});
