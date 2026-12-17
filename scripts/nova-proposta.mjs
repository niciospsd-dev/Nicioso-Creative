// Cria propostas/<link>.md com os campos para preencher e mostra o link final.
// Uso: bun run nova-proposta "Nome do cliente" [link]
// Link padrão: nome + mês e ano (ex.: /p/duda-dez26). Dá para escolher outro: bun run nova-proposta "Duda" duda-thumbs
import { existsSync, writeFileSync } from "node:fs";

const SITE = "https://nicioso.com";
const nome = (process.argv[2] ?? "").trim();
const linkEscolhido = (process.argv[3] ?? "").trim();
if (!nome) {
  console.error('Uso: bun run nova-proposta "Nome do cliente" [link]');
  process.exit(1);
}

const limpar = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const [ano, mes] = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit" }).format(new Date()).split("-");
const base = limpar(linkEscolhido) || `${limpar(nome.split(/\s+/)[0] ?? "") || "cliente"}-${MESES[Number(mes) - 1]}${String(ano).slice(2)}`;
if (base.length < 3) {
  console.error("O link precisa ter pelo menos 3 letras.");
  process.exit(1);
}
// Se já existir, numera: duda-dez26, duda-dez26-2, ...
let slug = base;
for (let n = 2; existsSync(`propostas/${slug}.md`); n++) slug = `${base}-${n}`;

// Validade padrão: 15 dias a partir de hoje (horário de Brasília).
const validade = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(
  new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
);

const arquivo = `propostas/${slug}.md`;
writeFileSync(
  arquivo,
  `---
slug: ${slug}
# Nome do canal ou da marca, como deve aparecer na proposta.
nomeCliente: ${nome.trim()}
# Como chamar a pessoa no texto ("Apelido, por que essa proposta é para você?").
apelido: ${nome.split(/\s+/)[0]}
# Só para referência (não aparece na página).
canal: https://www.youtube.com/@
# Último dia válido (AAAA-MM-DD). Depois disso a página mostra "proposta expirou".
validade: ${validade}
# Plano indicado (ouro, diamante ou desafiante) e o motivo, numa frase.
planoIndicado: diamante
motivoPlano: Pelo seu ritmo de X vídeos por mês, o Diamante cobre todos os vídeos com folga.
# Idioma da página: pt (padrão) ou en (cliente de fora do Brasil).
# idioma: en
# Opcional: senha simples para abrir a proposta.
# senha: troque-esta-senha
#
# Imagens: coloque em public/media/propostas/${slug}/ com estes nomes (webp, jpg ou png):
#   foto        foto do cliente
#   banner      banner do canal
#   atual-1..4  thumbs atuais do canal
#   teste       a thumb que você fez para o cliente
#   teste-antes a thumb original que a de teste refaz (opcional)
#
# Opcional: thumbs dos cases (arquivos de public/media/thumbs, sem .webp). Sem isto: Jovirone, Nicole e Sofia.
# cases:
#   - titulo: Jovirone
#     legenda: League of Legends
#     thumbs: [jovirone-01, jovirone-07, jovirone-08]
---

Primeiro parágrafo: o que o canal já tem de bom. Use **negrito** e *itálico* para destacar.

Segundo parágrafo: o problema (o que a identidade atual não está entregando).

Terceiro parágrafo: o que a proposta faz por isso.
`,
);

console.log(`\nProposta criada: ${arquivo}`);
console.log(`Imagens em: public/media/propostas/${slug}/`);
console.log(`Válida até: ${validade}`);
console.log(`Link (depois de publicar): ${SITE}/p/${slug}\n`);
