// Cria propostas/<nome>-<código>.md com os campos para preencher e mostra o link final.
// Uso: bun run nova-proposta "Nome do cliente"
import { existsSync, writeFileSync } from "node:fs";
import { randomInt } from "node:crypto";

const SITE = "https://nicioso.com";
const nome = process.argv.slice(2).join(" ").trim();
if (!nome) {
  console.error('Uso: bun run nova-proposta "Nome do cliente"');
  process.exit(1);
}

const base =
  nome
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "cliente";
const ALFABETO = "abcdefghijklmnopqrstuvwxyz0123456789";
let slug;
do {
  slug = `${base}-${Array.from({ length: 6 }, () => ALFABETO[randomInt(ALFABETO.length)]).join("")}`;
} while (existsSync(`propostas/${slug}.md`));

const arquivo = `propostas/${slug}.md`;
writeFileSync(
  arquivo,
  `---
slug: ${slug}
# Nome do canal ou da marca, como deve aparecer na proposta.
nomeCliente: ${nome.trim()}
# Usado no título "Apelido, por que essa proposta é para você?".
apelido: ${nome.split(/\s+/)[0]}
# Foto do cliente: coloque o arquivo em public/media/propostas/ e ajuste o nome.
fotoCliente: /media/propostas/${slug}.webp
# Opcional: banner do canal (aparece na prévia do canal, no topo).
# bannerCliente: /media/propostas/${slug}-banner.webp
# Opcional: senha simples para abrir a proposta. Apague a linha para não pedir senha.
# senha: troque-esta-senha
# Opcional: último dia válido (AAAA-MM-DD). Depois disso a página mostra "proposta expirou".
# validade: 2027-01-31
# Opcional: 2 ou 3 thumbs atuais do canal do cliente (em public/media/propostas/), mostradas em "por que".
# thumbsAtuais:
#   - /media/propostas/${slug}-atual-1.webp
# Opcional: thumbs mostradas em "Cases" (arquivos de public/media/thumbs, sem o .webp).
# Sem esta parte, usa Jovirone, Nicole (LoL) e Sofia (Valorant). A primeira de cada grupo sai grande.
# cases:
#   - titulo: Jovirone
#     legenda: League of Legends
#     thumbs: [jovirone-01, jovirone-07, jovirone-08]
#     antes: [/media/propostas/jovirone-antes-1.webp]   # opcional: mostra "Antes" e "Depois"
# Opcional: planos só desta proposta. Sem esta parte, usa os planos da página de thumbs (Ouro, Diamante e Desafiante).
# planos:
#   - nome: Ouro
#     tagline: Para começar
#     destaque: false
#     itens:
#       - 5 thumbnails por mês
#     preco: 190
#     descontoAVista: 10
---

Primeiro parágrafo sobre o cliente. Use **negrito** e *itálico* quando quiser destacar.

Segundo parágrafo.

Terceiro parágrafo (opcional).
`,
);

console.log(`\nProposta criada: ${arquivo}`);
console.log(`Link (depois de publicar): ${SITE}/p/${slug}\n`);
