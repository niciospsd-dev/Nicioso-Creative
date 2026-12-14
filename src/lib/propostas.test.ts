import { describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
// @ts-expect-error -- script Node em JavaScript, sem tipos
import { cifrar, imagensDaPasta, lerProposta } from "../../scripts/propostas.mjs";
import { abrirComSenha, expirou, paragrafos, trechos } from "./propostas";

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
    expect(p.dados.fotoCliente).toBe("/media/propostas/duda-lw9pbz/foto.webp");
  });

  it("encontra as imagens da pasta do cliente pelo nome", () => {
    const raiz = mkdtempSync(join(tmpdir(), "propostas-"));
    mkdirSync(join(raiz, "cliente-abc123"));
    for (const f of ["foto.jpg", "banner.png", "atual-10.webp", "atual-2.webp", "teste.webp", "teste-antes.webp", "notas.txt"])
      writeFileSync(join(raiz, "cliente-abc123", f), "");
    expect(imagensDaPasta("cliente-abc123", raiz)).toEqual({
      fotoCliente: "/media/propostas/cliente-abc123/foto.jpg",
      bannerCliente: "/media/propostas/cliente-abc123/banner.png",
      thumbsAtuais: ["/media/propostas/cliente-abc123/atual-2.webp", "/media/propostas/cliente-abc123/atual-10.webp"],
      thumbTeste: "/media/propostas/cliente-abc123/teste.webp",
      thumbTesteAntes: "/media/propostas/cliente-abc123/teste-antes.webp",
    });
    expect(imagensDaPasta("nao-existe", raiz)).toEqual({});
  });
});
