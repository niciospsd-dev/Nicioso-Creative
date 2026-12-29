import type { CSSProperties, ReactNode } from "react";
import type { ProjectBlock, ProjectImage } from "@/lib/projects";

/*
 * Mosaico das páginas de projeto, usado também na prévia do editor (/projetos-editor).
 * Linhas justificadas: cada linha soma 100% da largura e as peças da linha têm a mesma altura
 * (largura proporcional ao formato). Nada é cortado e não sobra fundo.
 * Peça em destaque: ocupa cerca de 2/3 da linha, com as duas (ou três) peças vizinhas empilhadas ao lado;
 * as larguras são calculadas para as alturas baterem exatamente.
 */
const PADRAO: Record<ProjectBlock["layout"], { celular: number[]; tela: number[] }> = {
  full: { celular: [1], tela: [1] },
  grid2: { celular: [1], tela: [2] },
  grid3: { celular: [2], tela: [3] },
  grid4: { celular: [2], tela: [4] },
  feed: { celular: [2, 1, 2, 2], tela: [3, 4, 2, 4, 3] },
  tiles: { celular: [3], tela: [3] },
};

const pct = (n: number) => Math.floor(n * 1000) / 1000;

/** Larguras (%) das peças de um trecho sem destaques, em linhas que seguem o padrão. */
function larguras(formatos: number[], padrao: number[], linhaInicial: number): { w: number[]; n: number[]; linhas: number } {
  const linhas: number[][] = [];
  let i = 0, linha = linhaInicial;
  while (i < formatos.length) {
    let n = padrao[linha % padrao.length] ?? 1;
    const resto = formatos.length - i;
    if (resto - n === 1 && n > 1) n = resto <= 4 ? resto : n - 1; // evita uma peça sozinha no fim
    if (resto < n) n = resto;
    linhas.push(Array.from({ length: n }, (_, k) => i + k));
    i += n; linha++;
  }
  if (linhas.length > 1 && linhas.at(-1)!.length === 1 && Math.max(...padrao) > 1) {
    const ultima = linhas.pop()!; linhas.at(-1)!.push(...ultima);
  }
  const w: number[] = [], n: number[] = [];
  for (const l of linhas) {
    const soma = l.reduce((t, k) => t + (formatos[k] ?? 1), 0);
    for (const k of l) { w[k] = pct(((formatos[k] ?? 1) / soma) * 100); n[k] = l.length; }
  }
  return { w, n, linhas: linhas.length };
}

type Trecho =
  | { tipo: "linhas"; idx: number[] }
  | { tipo: "trio"; destaque: number; lado: number[]; destaqueAntes: boolean };

/** Divide o bloco em trechos: linhas comuns e trios (destaque + duas peças empilhadas). */
export function trechos(images: ProjectImage[], layout: ProjectBlock["layout"]): Trecho[] {
  const aceitaDestaque = layout !== "tiles" && layout !== "full";
  const out: Trecho[] = [];
  let atual: number[] = [];
  const fecha = () => { if (atual.length) out.push({ tipo: "linhas", idx: atual }); atual = []; };
  let k = 0;
  while (k < images.length) {
    const img = images[k]!;
    if (aceitaDestaque && img.destaque) {
      const depois = [k + 1, k + 2].filter((j) => j < images.length && !images[j]!.destaque);
      if (depois.length === 2) { fecha(); out.push({ tipo: "trio", destaque: k, lado: [k + 1, k + 2], destaqueAntes: true }); k += 3; continue; }
      if (atual.length >= 2) {
        const lado = atual.splice(-2);
        fecha(); out.push({ tipo: "trio", destaque: k, lado, destaqueAntes: false }); k += 1; continue;
      }
    }
    atual.push(k); k++;
  }
  fecha();
  // Uma peça sozinha entre destaques não ocupa a linha inteira: vai para a linha anterior
  // ou entra na coluna lateral de um destaque vizinho (três empilhadas).
  for (let i = 0; i < out.length; i++) {
    const t = out[i]!;
    if (t.tipo !== "linhas" || t.idx.length !== 1 || !aceitaDestaque) continue;
    const antes = out[i - 1], depois = out[i + 1];
    if (antes?.tipo === "linhas") antes.idx.push(...t.idx);
    else if (depois?.tipo === "trio" && depois.lado.length < 3) { depois.lado.unshift(...t.idx); depois.destaqueAntes = false; }
    else if (antes?.tipo === "trio" && antes.lado.length < 3) antes.lado.push(...t.idx);
    else continue;
    out.splice(i, 1); i--;
  }
  return out;
}

export function ProjectMosaic({ block, eager = false, onOpen, ampliar = "Ampliar", sobre, alternar = false, eagerAte = 0, espaco = 0 }: {
  block: ProjectBlock;
  eager?: boolean;
  onOpen?: (k: number) => void;
  ampliar?: string;
  /** Conteúdo extra por cima de cada peça (ex.: nome do criador ao passar o mouse). */
  sobre?: (k: number) => ReactNode;
  /** Alterna o lado das peças em destaque (esquerda, direita, esquerda...). */
  alternar?: boolean;
  /** Carrega já as primeiras N peças (as de cima da página). */
  eagerAte?: number;
  /** Espaço entre as peças, em px (0 = coladas). As larguras descontam o espaço, então as alturas continuam batendo. */
  espaco?: number;
}) {
  const peca = (img: ProjectImage, k: number, extra = "") => (
    <button
      type="button"
      onClick={() => onOpen?.(k)}
      aria-label={`${ampliar}: ${img.alt}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${extra}`}
    >
      <img
        src={img.src}
        alt={img.alt}
        width={img.w}
        height={img.h}
        loading={eager || k < eagerAte ? "eager" : "lazy"}
        decoding="async"
        className={`block w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none ${block.layout === "tiles" ? "h-full object-contain p-[18%]" : "h-auto"}`}
      />
      {sobre?.(k)}
    </button>
  );

  if (block.layout === "tiles") {
    return (
      <ul className="grid grid-cols-3">
        {block.images.map((img, k) => <li key={img.src} className="min-w-0">{peca(img, k, "aspect-square")}</li>)}
      </ul>
    );
  }

  const fmt = (k: number) => block.images[k]!.w / block.images[k]!.h;
  let linhaCel = 0, linhaTela = 0, trios = 0;
  const g = espaco;
  // largura de uma peça numa linha de n peças: desconta os (n − 1) espaços
  const largura = (w: number, n: number) => (g ? `calc((100% - ${(n - 1) * g}px) * ${w / 100})` : `${w}%`);
  return (
    <div className="flex flex-col" style={{ gap: g }}>
      {trechos(block.images, block.layout).map((t) => {
        if (t.tipo === "trio") {
          // coluna lateral (largura s) e destaque (o resto) com a mesma altura, contando os espaços:
          // s·Σ(1/aᵢ) + (m − 1)·g = (100% − s − g)/a_d
          const ad = fmt(t.destaque);
          const K = t.lado.reduce((soma, j) => soma + 1 / fmt(j), 0) + 1 / ad;
          const m = t.lado.length;
          const larguraLado = g ? `calc((100% - ${g}px) * ${1 / (ad * K)} - ${((m - 1) * g) / K}px)` : `${pct((100 / ad) / K)}%`;
          const destaque = <div key="d" className="min-w-0 flex-1">{peca(block.images[t.destaque]!, t.destaque)}</div>;
          const lado = (
            <div key="l" className="flex min-w-0 shrink-0 flex-col" style={{ width: larguraLado, gap: g }}>
              {t.lado.map((j) => <div key={block.images[j]!.src}>{peca(block.images[j]!, j)}</div>)}
            </div>
          );
          const antes = alternar ? t.destaqueAntes === (trios++ % 2 === 0) : t.destaqueAntes;
          return <div key={`t${t.destaque}`} className="flex items-start" style={{ gap: g }}>{antes ? [destaque, lado] : [lado, destaque]}</div>;
        }
        const formatos = t.idx.map(fmt);
        const cel = larguras(formatos, PADRAO[block.layout].celular, linhaCel);
        const tela = larguras(formatos, PADRAO[block.layout].tela, linhaTela);
        linhaCel += cel.linhas; linhaTela += tela.linhas;
        return (
          <ul key={`l${t.idx[0]}`} className="flex flex-wrap" style={{ gap: g }}>
            {t.idx.map((k, j) => (
              <li key={block.images[k]!.src} className="w-[var(--wc)] min-w-0 sm:w-[var(--wt)]" style={{ "--wc": largura(cel.w[j]!, cel.n[j]!), "--wt": largura(tela.w[j]!, tela.n[j]!) } as CSSProperties}>
                {peca(block.images[k]!, k)}
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
