// Gera public/p-dados/<slug>.json a partir de propostas/<slug>.md (roda antes do build e do dev).
// Proposta com "senha" é gravada cifrada (AES-GCM + PBKDF2); proposta vencida é gravada sem o conteúdo.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { webcrypto as crypto } from "node:crypto";
import { load as lerYaml } from "js-yaml";

const ORIGEM = "propostas";
const DESTINO = "public/p-dados";
const ITERACOES = 250_000;
const SLUG = /^[a-z0-9-]{3,80}$/;
const MIDIA = "public/media/propostas";
const IMAGEM = /\.(webp|jpe?g|png)$/i;
const PLANOS = ["ouro", "diamante", "desafiante"];

/** Imagens da pasta do cliente (public/media/propostas/<slug>/), pelo nome do arquivo:
    foto, banner, atual-1..4, teste e teste-antes. O que estiver escrito no .md tem prioridade. */
export function imagensDaPasta(slug, raiz = MIDIA) {
  const pasta = join(raiz, slug);
  if (!existsSync(pasta)) return {};
  const arquivos = readdirSync(pasta).filter((f) => IMAGEM.test(f)).sort((a, b) => a.localeCompare(b, "pt", { numeric: true }));
  const url = (f) => `/media/propostas/${slug}/${f}`;
  const achar = (nome) => arquivos.find((f) => f.replace(IMAGEM, "").toLowerCase() === nome);
  const atuais = arquivos.filter((f) => /^atual-\d+$/i.test(f.replace(IMAGEM, "")));
  const out = {};
  if (achar("foto")) out.fotoCliente = url(achar("foto"));
  if (achar("banner")) out.bannerCliente = url(achar("banner"));
  if (atuais.length) out.thumbsAtuais = atuais.map(url);
  if (achar("teste")) out.thumbTeste = url(achar("teste"));
  if (achar("teste-antes")) out.thumbTesteAntes = url(achar("teste-antes"));
  if (achar("mockup")) out.mockupSite = url(achar("mockup"));
  return out;
}

export function lerProposta(arquivo) {
  const bruto = readFileSync(arquivo, "utf8").replace(/^﻿/, "");
  const m = bruto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${arquivo}: falta o cabeçalho entre linhas "---".`);
  const meta = lerYaml(m[1]) ?? {};
  const texto = m[2].trim();
  const erro = (msg) => new Error(`${arquivo}: ${msg}`);
  if (!SLUG.test(String(meta.slug ?? ""))) throw erro(`"slug" inválido (use só letras minúsculas, números e hífen).`);
  if (!meta.nomeCliente) throw erro(`falta "nomeCliente".`);
  if (!meta.apelido) throw erro(`falta "apelido".`);
  if (!texto) throw erro(`falta o texto personalizado (abaixo do cabeçalho).`);
  let validade;
  if (meta.validade) {
    validade = meta.validade instanceof Date ? meta.validade.toISOString().slice(0, 10) : String(meta.validade);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(validade)) throw erro(`"validade" deve estar no formato AAAA-MM-DD.`);
  }
  if (meta.planos != null) {
    if (!Array.isArray(meta.planos) || meta.planos.some((p) => !p?.nome || !Array.isArray(p.itens) || typeof p.preco !== "number"))
      throw erro(`"planos" precisa ser uma lista com nome, itens e preco (número).`);
  }
  if (meta.cases != null) {
    if (!Array.isArray(meta.cases) || meta.cases.some((c) => !c?.titulo || !Array.isArray(c.thumbs) || !c.thumbs.length))
      throw erro(`"cases" precisa ser uma lista com titulo e thumbs (nomes dos arquivos em public/media/thumbs).`);
  }
  if (meta.thumbsAtuais != null && (!Array.isArray(meta.thumbsAtuais) || !meta.thumbsAtuais.length))
    throw erro(`"thumbsAtuais" precisa ser uma lista de imagens (ex.: /media/propostas/cliente-atual-1.webp).`);
  if (meta.idioma != null && !["pt", "en"].includes(String(meta.idioma))) throw erro(`"idioma" deve ser pt ou en.`);
  const sob = meta.planoSobMedida;
  if (sob != null && (!sob.nome || !Array.isArray(sob.itens) || !sob.itens.length || typeof sob.preco !== "number"))
    throw erro(`"planoSobMedida" precisa de nome, itens e preco (número).`);
  const tipo = meta.tipo == null ? "thumbs" : String(meta.tipo).toLowerCase();
  if (!["thumbs", "site"].includes(tipo)) throw erro(`"tipo" deve ser thumbs ou site.`);
  const site = tipo === "site";
  if (site && !meta.planos?.length) throw erro(`proposta de site precisa de "planos" (os pacotes, com nome, itens e preco).`);
  const listaDe = (campo, ok, como) => {
    const v = meta[campo];
    if (v == null) return;
    if (!site) throw erro(`"${campo}" só vale para propostas de site (tipo: site).`);
    if (!Array.isArray(v) || !v.length || v.some((x) => !ok(x))) throw erro(`"${campo}" precisa ser uma lista ${como}.`);
  };
  const texto_ = (x) => typeof x === "string" && x.trim() !== "";
  listaDe("prints", (x) => texto_(x?.imagem), "com imagem (arquivo da pasta do cliente) e legenda");
  listaDe("diagnostico", (x) => texto_(x?.titulo) && Array.isArray(x.itens) && x.itens.length && x.itens.every((i) => texto_(i?.titulo)), "de grupos com titulo e itens (cada um com titulo)");
  listaDe("custo", (x) => texto_(x?.titulo), "de itens com titulo e texto");
  listaDe("escopo", (x) => texto_(x?.titulo), "de itens com titulo e texto");
  listaDe("foraDoEscopo", texto_, "de frases");
  listaDe("etapas", (x) => texto_(x?.titulo) && Array.isArray(x.itens), "de etapas com titulo, quando e itens");
  listaDe("custosFixos", (x) => texto_(x?.item) && texto_(String(x?.valor ?? "")), "com item, valor e quem paga");
  const indicaveis = [...(site ? meta.planos.map((p) => String(p.nome).toLowerCase()) : PLANOS), ...(sob ? [String(sob.nome).toLowerCase()] : [])];
  if (meta.planoIndicado != null && !indicaveis.includes(String(meta.planoIndicado).toLowerCase()))
    throw erro(`"planoIndicado" deve ser ${indicaveis.join(", ")}.`);
  const pasta = imagensDaPasta(String(meta.slug));
  const midia = (arquivo) => (String(arquivo).startsWith("/") ? String(arquivo) : `/media/propostas/${meta.slug}/${arquivo}`);
  const dados = {
    ...pasta,
    ...(site ? { tipo: "site" } : {}),
    nomeCliente: String(meta.nomeCliente),
    apelido: String(meta.apelido),
    ...(meta.idioma ? { idioma: String(meta.idioma) } : {}),
    ...(meta.fotoCliente ? { fotoCliente: String(meta.fotoCliente) } : {}),
    ...(meta.bannerCliente ? { bannerCliente: String(meta.bannerCliente) } : {}),
    texto,
    ...(meta.planos ? { planos: meta.planos } : {}),
    ...(sob ? { planoSobMedida: sob } : {}),
    ...(meta.cases ? { cases: meta.cases } : {}),
    ...(meta.thumbsAtuais ? { thumbsAtuais: meta.thumbsAtuais.map(String) } : {}),
    ...(meta.thumbTeste ? { thumbTeste: String(meta.thumbTeste) } : {}),
    ...(meta.thumbTesteAntes ? { thumbTesteAntes: String(meta.thumbTesteAntes) } : {}),
    ...(meta.planoIndicado ? { planoIndicado: String(meta.planoIndicado).toLowerCase() } : {}),
    ...(meta.motivoPlano ? { motivoPlano: String(meta.motivoPlano) } : {}),
    ...(meta.prints ? { prints: meta.prints.map((p) => ({ src: midia(p.imagem), ...(p.legenda ? { legenda: String(p.legenda) } : {}) })) } : {}),
    ...(meta.mockup ? { mockupSite: midia(meta.mockup) } : {}),
    ...(meta.diagnostico ? { diagnostico: meta.diagnostico } : {}),
    ...(meta.custo ? { custo: meta.custo } : {}),
    ...(meta.escopo ? { escopo: meta.escopo } : {}),
    ...(meta.foraDoEscopo ? { foraDoEscopo: meta.foraDoEscopo.map(String) } : {}),
    ...(meta.prazo ? { prazo: String(meta.prazo) } : {}),
    ...(meta.etapas ? { etapas: meta.etapas } : {}),
    ...(meta.custosFixos ? { custosFixos: meta.custosFixos.map((c) => ({ ...c, valor: String(c.valor) })) } : {}),
    ...(meta.pagamento ? { pagamento: String(meta.pagamento) } : {}),
    ...(meta.projeto ? { projeto: String(meta.projeto) } : {}),
  };
  return { slug: String(meta.slug), senha: meta.senha ? String(meta.senha) : "", validade, dados };
}

const b64 = (bytes) => Buffer.from(bytes).toString("base64");

export async function cifrar(dados, senha) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveKey"]);
  const chave = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: ITERACOES, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, chave, new TextEncoder().encode(JSON.stringify(dados)));
  return { salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)), iteracoes: ITERACOES };
}

const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export async function gerar() {
  rmSync(DESTINO, { recursive: true, force: true });
  mkdirSync(DESTINO, { recursive: true });
  // Nada desta pasta deve ir para buscadores, e alterações precisam aparecer na hora.
  writeFileSync(
    join(DESTINO, ".htaccess"),
    `<IfModule mod_headers.c>\n  Header set X-Robots-Tag "noindex, nofollow"\n  Header set Cache-Control "no-cache"\n</IfModule>\n`,
  );
  const arquivos = readdirSync(ORIGEM).filter((f) => f.endsWith(".md") && !f.startsWith("_") && f.toUpperCase() !== "LEIA-ME.MD");
  const vistos = new Set();
  for (const f of arquivos) {
    const p = lerProposta(join(ORIGEM, f));
    if (vistos.has(p.slug)) throw new Error(`Slug repetido: ${p.slug}`);
    vistos.add(p.slug);
    const expirada = !!p.validade && hoje > p.validade;
    const saida = { v: 1, slug: p.slug, ...(p.validade ? { validade: p.validade } : {}), ...(p.dados.idioma ? { idioma: p.dados.idioma } : {}), protegida: !!p.senha };
    if (expirada) saida.expirada = true;
    else if (p.senha) saida.cifra = await cifrar(p.dados, p.senha);
    else saida.dados = p.dados;
    writeFileSync(join(DESTINO, `${p.slug}.json`), JSON.stringify(saida));
  }
  console.log(`[propostas] ${vistos.size} proposta(s) gerada(s) em ${DESTINO}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  gerar().catch((e) => {
    console.error(`[propostas] ${e.message}`);
    process.exit(1);
  });
}
