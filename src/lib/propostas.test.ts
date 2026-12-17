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

  it("aceita plano sob medida e permite indicá-lo pelo nome", () => {
    const dir = mkdtempSync(join(tmpdir(), "prop-"));
    const arq = join(dir, "x.md");
    const cab = (extra: string) => `---\nslug: teste-sob\nnomeCliente: Canal\napelido: Ana\n${extra}---\n\nTexto.\n`;
    writeFileSync(arq, cab("planoIndicado: jb\nplanoSobMedida:\n  nome: JB\n  itens: [30 thumbnails]\n  preco: 900\n"));
    const { dados } = lerProposta(arq);
    expect(dados.planoSobMedida).toMatchObject({ nome: "JB", preco: 900 });
    expect(dados.planoIndicado).toBe("jb");
    writeFileSync(arq, cab("planoIndicado: jb\n"));
    expect(() => lerProposta(arq)).toThrow(/planoIndicado/);
    writeFileSync(arq, cab("planoSobMedida:\n  nome: JB\n  itens: []\n  preco: 900\n"));
    expect(() => lerProposta(arq)).toThrow(/planoSobMedida/);
  });

  it("lê a proposta de site da Maracayá", () => {
    const p = lerProposta("propostas/maracaya-dez26.md");
    expect(p.dados.tipo).toBe("site");
    expect(p.dados.planos.map((x: { nome: string }) => x.nome)).toEqual(["Essencial", "Completo", "Manutenção"]);
    expect(p.dados.planoIndicado).toBe("essencial");
    expect(p.dados.prints[0].src).toBe("/media/propostas/maracaya-dez26/print-topo.webp");
    expect(paragrafos(p.dados.texto)).toHaveLength(3);
  });

  it("recusa campos de site numa proposta de thumbs e site sem pacotes", () => {
    const dir = mkdtempSync(join(tmpdir(), "prop-"));
    const arq = join(dir, "x.md");
    writeFileSync(arq, "---\nslug: teste-site\nnomeCliente: Loja\napelido: Ana\nforaDoEscopo: [Fotos]\n---\n\nTexto.\n");
    expect(() => lerProposta(arq)).toThrow(/tipo: site/);
    writeFileSync(arq, "---\nslug: teste-site\ntipo: site\nnomeCliente: Loja\napelido: Ana\n---\n\nTexto.\n");
    expect(() => lerProposta(arq)).toThrow(/planos/);
  });

  it("aceita idioma pt ou en e recusa outros", () => {
    const dir = mkdtempSync(join(tmpdir(), "prop-"));
    const arq = join(dir, "x.md");
    const cab = (idioma: string) => `---\nslug: teste-idioma\nnomeCliente: Canal\napelido: Chris\nidioma: ${idioma}\n---\n\nText.\n`;
    writeFileSync(arq, cab("en"));
    expect(lerProposta(arq).dados.idioma).toBe("en");
    writeFileSync(arq, cab("es"));
    expect(() => lerProposta(arq)).toThrow(/idioma/);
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
