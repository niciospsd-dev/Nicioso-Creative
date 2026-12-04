import { expect, test } from "vitest";
import { SINGLE_THUMBNAIL, THUMBNAIL_PLANS } from "./thumbnail-plans";
import { translate } from "./translations";

const brl = (s: string) => Number(s.replace(/[^\d,]/g, "").replace(",", "."));

test("planos Ouro, Diamante e Desafiante com os valores informados pelo dono", () => {
  expect(THUMBNAIL_PLANS.map((p) => [p.name, p.price])).toEqual([["Ouro", "R$ 190"], ["Diamante", "R$ 350"], ["Desafiante", "R$ 625"]]);
  expect(SINGLE_THUMBNAIL.price).toBe("R$ 45");
  expect(THUMBNAIL_PLANS.filter((p) => p.highlight).map((p) => p.id)).toEqual(["diamante"]);
});

test("preço por thumb e economia batem com as contas", () => {
  expect(brl("R$ 190") / 5).toBe(38);
  expect(brl("R$ 350") / 10).toBe(35);
  expect(Math.round(brl("R$ 625") / 15)).toBe(42);
  expect(Math.round((1 - 35 / brl(SINGLE_THUMBNAIL.price)) * 100)).toBe(22);
});

test("todos os textos dos planos têm versão em inglês", () => {
  for (const p of THUMBNAIL_PLANS) for (const s of [p.name, p.tagline, p.priceNote, ...(p.includes ? [p.includes] : []), ...p.features, p.whatsappMessage]) {
    expect(translate(s, "en"), s).not.toBe(s);
  }
});
