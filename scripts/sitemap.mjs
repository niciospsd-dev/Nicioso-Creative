// Gera .output/public/sitemap.xml depois do build estático, a partir das páginas pré-renderizadas.
// Ficam de fora: páginas com noindex (ocultas, editores), a casca das propostas e páginas de erro.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = ".output/public";
const SITE = "https://nicioso.com";

function* html(dir) {
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) {
      if (nome !== "media" && nome !== "p" && !nome.startsWith("_")) yield* html(caminho);
    } else if (nome === "index.html") yield caminho;
  }
}

const urls = [];
for (const arquivo of html(ROOT)) {
  const conteudo = readFileSync(arquivo, "utf8");
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(conteudo)) continue;
  const pasta = relative(ROOT, arquivo).replace(/index\.html$/, "");
  urls.push(`${SITE}/${pasta}`);
}
urls.sort((a, b) => a.split("/").length - b.split("/").length || a.localeCompare(b));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(ROOT, "sitemap.xml"), xml);
console.log(`sitemap.xml: ${urls.length} páginas`);
