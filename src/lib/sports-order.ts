/*
 * Ordem das artes de /sports. O padrão está em GALLERIES (sports.ts); o que o dono muda no editor
 * (/sports-editor) fica em sports-order.json, uma lista de arquivos por chave ("goias.trends",
 * "goias.all", "capa"). Arte nova que não está na lista salva entra no fim; a que saiu é ignorada.
 */
import saved from "./sports-order.json";
import { GALLERIES, PILE } from "./sports";

export type Order = Record<string, string[]>;
export type Section = keyof typeof GALLERIES;
export const SAVED_ORDER: Order = saved;

export function applyOrder(files: string[], wanted: string[] | undefined): string[] {
  if (!wanted) return files;
  const first = [...new Set(wanted)].filter((f) => files.includes(f));
  return [...first, ...files.filter((f) => !first.includes(f))];
}

/** Lista de uma chave, já na ordem escolhida. */
export function listFor(key: string, order: Order = SAVED_ORDER): string[] {
  if (key === "capa") return applyOrder(PILE, order[key]);
  const [section, group] = key.split(".") as [Section, string];
  const groups: Record<string, string[]> = GALLERIES[section];
  if (group !== "all") return applyOrder(groups[group] ?? [], order[key]);
  // "Todas": sem escolha do dono, intercala os tipos (a primeira tela mostra um pouco de cada).
  const lists = Object.keys(groups).map((g) => listFor(`${section}.${g}`, order));
  const mixed = Array.from({ length: Math.max(...lists.map((l) => l.length)) }, (_, k) => lists.flatMap((l) => l[k] ?? [])).flat();
  return applyOrder(mixed, order[key]);
}

export function move<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  const [item] = next.splice(from, 1);
  if (item === undefined) return list;
  next.splice(Math.max(0, Math.min(to, next.length)), 0, item);
  return next;
}
