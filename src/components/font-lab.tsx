import { useEffect, useState } from "react";

// Laboratório de fontes: só existe no ramo testes-fontes, nunca em produção.
// Abra qualquer página com ?fonte=b (a, b, c, d, e, f) para trocar a combinação.
export const COMBOS = {
  a: { nome: "Atual", display: "Bricolage Grotesque", serif: "Instrument Serif", sans: "Archivo", q: "" },
  b: { nome: "Editorial", display: "Schibsted Grotesk", serif: "Newsreader", sans: "Inter", q: "family=Schibsted+Grotesk:wght@400..900&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Inter:wght@100..900" },
  c: { nome: "Suave", display: "Familjen Grotesk", serif: "Fraunces", sans: "DM Sans", q: "family=Familjen+Grotesk:wght@400..700&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=DM+Sans:opsz,wght@9..40,100..1000" },
  d: { nome: "Limpa", display: "Hanken Grotesk", serif: "Gloock", sans: "Geist", q: "family=Hanken+Grotesk:wght@100..900&family=Gloock&family=Geist:wght@100..900" },
  e: { nome: "Ousada", display: "Unbounded", serif: "Cormorant Garamond", sans: "Manrope", q: "family=Unbounded:wght@200..900&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Manrope:wght@200..800" },
  f: { nome: "Contemporânea", display: "Funnel Display", serif: "DM Serif Display", sans: "Plus Jakarta Sans", q: "family=Funnel+Display:wght@300..800&family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@200..800" },
} as const;
type Id = keyof typeof COMBOS;

export function FontLab() {
  const [id, setId] = useState<Id>("a");
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("fonte");
    if (q && q in COMBOS) setId(q as Id);
  }, []);
  useEffect(() => {
    const c = COMBOS[id];
    document.getElementById("font-lab")?.remove();
    if (!c.q) return;
    const link = document.createElement("link");
    link.id = "font-lab";
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${c.q}&display=swap`;
    document.head.append(link);
    const r = document.documentElement.style;
    r.setProperty("--font-display", `"${c.display}", sans-serif`);
    r.setProperty("--font-serif", `"${c.serif}", serif`);
    r.setProperty("--font-sans", `"${c.sans}", sans-serif`);
    return () => { r.removeProperty("--font-display"); r.removeProperty("--font-serif"); r.removeProperty("--font-sans"); };
  }, [id]);
  return (
    <div className="fixed bottom-3 left-3 z-[100] flex gap-1 rounded-full border border-white/15 bg-black/80 p-1 text-xs text-white backdrop-blur">
      {(Object.keys(COMBOS) as Id[]).map((k) => (
        <button key={k} type="button" title={`${COMBOS[k].display} + ${COMBOS[k].serif} + ${COMBOS[k].sans}`}
          onClick={() => { setId(k); const u = new URL(location.href); u.searchParams.set("fonte", k); history.replaceState(null, "", u); }}
          className={`rounded-full px-3 py-1.5 ${id === k ? "bg-primary text-black" : "hover:bg-white/10"}`}>
          {k.toUpperCase()} · {COMBOS[k].nome}
        </button>
      ))}
    </div>
  );
}
