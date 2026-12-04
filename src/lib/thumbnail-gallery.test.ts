import { expect, test } from "vitest";
import { GALLERY_CREATORS, interleavedThumbs, publishedThumbs, THUMBNAILS_BY_CREATOR } from "./thumbnail-gallery";

test("galeria tem só thumbs reais enviadas, creditadas ao criador certo", () => {
  const count = (c: string) => THUMBNAILS_BY_CREATOR[c]?.length;
  expect(count("Jovirone")).toBe(10);
  expect(count("Nicole Diretora")).toBe(10);
  expect(count("Sofia Espanha")).toBe(10);
  expect(count("Abelha")).toBe(4);
  expect(count("Clayver!")).toBe(2);
  expect(count("Samuel Venâncio")).toBe(1);
  for (const [creator, list] of Object.entries(THUMBNAILS_BY_CREATOR)) {
    for (const thumb of list) expect(thumb.creator).toBe(creator);
  }
});

test("“Todas” alterna criadores, deixa testes por último e não repete nem perde thumbs", () => {
  const all = interleavedThumbs();
  expect(all.slice(0, 5).map((t) => t.creator)).toEqual(GALLERY_CREATORS.slice(0, 5));
  expect(new Set(all.map((t) => t.id)).size).toBe(all.length);
  expect(all.length).toBe(37);
  expect(all.at(-1)?.test).toBe(true);
});

test("a thumb de teste do Samuel nunca aparece como publicada", () => {
  expect(THUMBNAILS_BY_CREATOR["Samuel Venâncio"]?.every((t) => t.test)).toBe(true);
  expect(publishedThumbs().some((t) => t.test)).toBe(false);
  expect(publishedThumbs()).toHaveLength(36);
});
