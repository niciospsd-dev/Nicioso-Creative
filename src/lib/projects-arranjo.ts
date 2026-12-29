/*
 * Ordem e destaques das artes de cada projeto. O padrão é a ordem de projects.ts; o que o dono muda
 * no editor (/projetos-editor) fica em projects-arranjo.json, por bloco ("goias.0", "goias.1"...).
 * Arte nova que não está na lista entra no fim; a que saiu do projeto é ignorada.
 */
import saved from "./projects-arranjo.json";
import type { Project, ProjectBlock } from "./projects";

export type ArranjoBloco = { ordem?: string[]; destaques?: string[] };
export type Arranjo = Record<string, ArranjoBloco>;
export const ARRANJO_SALVO: Arranjo = saved as Arranjo;

export const chaveBloco = (slug: string, bloco: number) => `${slug}.${bloco}`;

export function arrumarBloco(block: ProjectBlock, a: ArranjoBloco | undefined): ProjectBlock {
  if (!a) return block;
  const porSrc = new Map(block.images.map((i) => [i.src, i]));
  const primeiras = [...new Set(a.ordem ?? [])].flatMap((s) => (porSrc.has(s) ? [porSrc.get(s)!] : []));
  const resto = block.images.filter((i) => !primeiras.includes(i));
  const dest = new Set(a.destaques ?? []);
  return { ...block, images: [...primeiras, ...resto].map(({ destaque: _, ...i }) => (dest.has(i.src) ? { ...i, destaque: true } : i)) };
}

export function arrumarProjeto<P extends Pick<Project, "slug" | "blocks">>(p: P, arranjo: Arranjo = ARRANJO_SALVO): P {
  if (!p.blocks) return p;
  return { ...p, blocks: p.blocks.map((b, i) => arrumarBloco(b, arranjo[chaveBloco(p.slug, i)])) };
}
