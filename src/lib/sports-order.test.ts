import { describe, expect, it } from "vitest";
import { GALLERIES } from "./sports";
import { applyOrder, listFor, move } from "./sports-order";

describe("Ordem das artes", () => {
  it("keeps the chosen order, appends new art and ignores removed art", () => {
    expect(applyOrder(["a", "b", "c"], ["c", "x", "a"])).toEqual(["c", "a", "b"]);
  });
  it("moves one item", () => {
    expect(move([1, 2, 3], 2, 0)).toEqual([3, 1, 2]);
    expect(move([1, 2, 3], 0, 99)).toEqual([2, 3, 1]);
  });
  it("mixes every type in 'all' and follows the type order", () => {
    const all = listFor("goias.all", {});
    expect(all).toHaveLength(Object.values(GALLERIES.goias).flat().length);
    expect(listFor("goias.all", { "goias.trends": [GALLERIES.goias.trends[1]!] })[0]).toBe(GALLERIES.goias.trends[1]);
  });
});
