import { useEffect, useState } from "react";

// Laboratório de fontes: só existe no ramo testes-fontes, nunca em produção.
// Abra qualquer página com ?fonte=b (a até l; g a l sem itálico) para trocar a combinação.
export const COMBOS = {
  a: { nome: "Atual", display: "Bricolage Grotesque", serif: "Instrument Serif", sans: "Archivo", q: "" },
  b: { nome: "Editorial", display: "Schibsted Grotesk", serif: "Newsreader", sans: "Inter", q: "family=Schibsted+Grotesk:wght@400..900&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Inter:wght@100..900" },
  c: { nome: "Suave", display: "Familjen Grotesk", serif: "Fraunces", sans: "DM Sans", q: "family=Familjen+Grotesk:wght@400..700&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=DM+Sans:opsz,wght@9..40,100..1000" },
  d: { nome: "Limpa", display: "Hanken Grotesk", serif: "Gloock", sans: "Geist", q: "family=Hanken+Grotesk:wght@100..900&family=Gloock&family=Geist:wght@100..900" },
  e: { nome: "Ousada", display: "Unbounded", serif: "Cormorant Garamond", sans: "Manrope", q: "family=Unbounded:wght@200..900&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Manrope:wght@200..800" },
  f: { nome: "Contemporânea", display: "Funnel Display", serif: "DM Serif Display", sans: "Plus Jakarta Sans", q: "family=Funnel+Display:wght@300..800&family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@200..800" },
  // Sem itálico: o destaque usa a própria fonte do título, com outro peso, largura ou tratamento.
  g: { hero: 0.9, nome: "Peso · atual", display: "Bricolage Grotesque", serif: "Bricolage Grotesque", sans: "Archivo", q: "", destaque: "peso", leve: [300, 560] },
  h: { hero: 0.86, nome: "Peso fino", display: "Inter Tight", serif: "Inter Tight", sans: "Inter", q: "family=Inter+Tight:wght@100..900&family=Inter:wght@100..900", destaque: "peso", leve: [200, 480] },
  i: { hero: 0.7, nome: "Largura", display: "Archivo", serif: "Archivo", sans: "Archivo", q: "family=Archivo:wdth,wght@62..125,100..900", destaque: "largura", leve: [300, 560] },
  j: { hero: 0.8, nome: "Marca-texto", display: "Schibsted Grotesk", serif: "Schibsted Grotesk", sans: "Inter", q: "family=Schibsted+Grotesk:wght@400..900&family=Inter:wght@100..900", destaque: "marca" },
  k: { hero: 0.86, nome: "Sublinhado", display: "Onest", serif: "Onest", sans: "Geist", q: "family=Onest:wght@100..900&family=Geist:wght@100..900", destaque: "sublinhado" },
  l: { hero: 0.62, nome: "Contorno", display: "Unbounded", serif: "Unbounded", sans: "Manrope", q: "family=Unbounded:wght@200..900&family=Manrope:wght@200..800", destaque: "contorno" },
} as const;
type Combo = { nome: string; display: string; serif: string; sans: string; q: string; destaque?: string; hero?: number; leve?: readonly [number, number] };

const ACENTO = ".serif-accent, :where(h1, h2, h3, p).font-display em, em.font-serif, span.font-serif.italic";
const CSS_DESTAQUE: Record<string, string> = {
  peso: `font-style: normal !important; letter-spacing: -0.03em !important; transition: font-variation-settings .2s;`,
  largura: `font-style: normal !important; letter-spacing: -0.02em !important; font-stretch: 125%; transition: font-variation-settings .2s;`,
  marca: `font-style: normal !important; font-weight: 800 !important; letter-spacing: -0.04em !important; color: #04110a !important; background: var(--color-primary); padding: 0 .14em; border-radius: .08em; -webkit-box-decoration-break: clone; box-decoration-break: clone;`,
  sublinhado: `font-style: normal !important; font-weight: 500 !important; letter-spacing: -0.03em !important; color: var(--color-foreground) !important; text-decoration: underline; text-decoration-color: var(--color-primary); text-decoration-thickness: .09em; text-underline-offset: .12em; text-decoration-skip-ink: none;`,
  // Contorno: o preenchimento na cor do fundo, pintado por cima do traço, esconde as linhas internas da fonte variável.
  contorno: `font-style: normal !important; font-weight: 700 !important; letter-spacing: -0.02em !important; color: var(--color-background) !important; -webkit-text-stroke: .05em var(--color-primary); paint-order: stroke fill;`,
};
type Id = keyof typeof COMBOS;

export function FontLab() {
  const [id, setId] = useState<Id>("a");
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("fonte");
    if (q && q in COMBOS) setId(q as Id);
  }, []);
  // Destaque por peso: a palavra inteira engrossa perto do cursor, sem passar do peso da parte forte.
  useEffect(() => {
    const c: Combo = COMBOS[id];
    document.getElementById("font-lab-css")?.remove();
    if (!c.destaque) return;
    const st = document.createElement("style");
    st.id = "font-lab-css";
    // Marca-texto e contorno só nos títulos; em parágrafos o destaque vira verde mais forte, para não perder leitura.
    const soTitulo = c.destaque === "marca" || c.destaque === "contorno";
    st.textContent = (soTitulo
      ? `:is(h1, h2, h3) :is(${ACENTO}) { ${CSS_DESTAQUE[c.destaque]} } p :is(${ACENTO}), p${ACENTO.split(",")[0]} { font-style: normal !important; font-weight: 600 !important; }`
      : `${ACENTO} { ${CSS_DESTAQUE[c.destaque]} }`)
      + (c.hero ? ` h1 :is(${ACENTO}) { font-size: ${c.hero}em; }` : "");
    document.head.append(st);
    if (!c.leve || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [min, max] = c.leve;
    const extra = c.destaque === "largura" ? ', "wdth" 125' : "";
    let px = -9999, py = -9999, frame = 0;
    const pinta = () => {
      frame = 0;
      for (const el of document.querySelectorAll<HTMLElement>(ACENTO)) {
        const r = el.getBoundingClientRect();
        const dx = Math.max(r.left - px, 0, px - r.right), dy = Math.max(r.top - py, 0, py - r.bottom);
        const t = Math.max(0, 1 - Math.hypot(dx, dy) / 220);
        el.style.fontVariationSettings = `"wght" ${(min + (max - min) * t * t * (3 - 2 * t)).toFixed(0)}${extra}`;
      }
    };
    const mover = (e: PointerEvent) => { if (e.pointerType === "touch") return; px = e.clientX; py = e.clientY; if (!frame) frame = requestAnimationFrame(pinta); };
    const agenda = () => { if (!frame) frame = requestAnimationFrame(pinta); };
    window.addEventListener("pointermove", mover, { passive: true });
    window.addEventListener("scroll", agenda, { passive: true });
    pinta();
    const obs = setInterval(pinta, 1500); // pega títulos que entram depois (troca de rota)
    return () => {
      window.removeEventListener("pointermove", mover); window.removeEventListener("scroll", agenda); clearInterval(obs); cancelAnimationFrame(frame);
      for (const el of document.querySelectorAll<HTMLElement>(ACENTO)) el.style.fontVariationSettings = "";
    };
  }, [id]);
  useEffect(() => {
    const c = COMBOS[id];
    document.getElementById("font-lab")?.remove();
    if (id === "a") return;
    if (c.q) {
      const link = document.createElement("link");
      link.id = "font-lab";
      link.rel = "stylesheet";
      link.href = `https://fonts.googleapis.com/css2?${c.q}&display=swap`;
      document.head.append(link);
    }
    const r = document.documentElement.style;
    r.setProperty("--font-display", `"${c.display}", sans-serif`);
    r.setProperty("--font-serif", `"${c.serif}", serif`);
    r.setProperty("--font-sans", `"${c.sans}", sans-serif`);
    return () => { r.removeProperty("--font-display"); r.removeProperty("--font-serif"); r.removeProperty("--font-sans"); };
  }, [id]);
  return (
    <div className="fixed bottom-3 left-3 right-3 z-[100] flex w-max max-w-[calc(100vw-1.5rem)] gap-1 overflow-x-auto rounded-full border border-white/15 bg-black/80 p-1 text-xs text-white backdrop-blur">
      {(Object.keys(COMBOS) as Id[]).map((k) => (
        <button key={k} type="button" title={`${COMBOS[k].display} + ${COMBOS[k].serif} + ${COMBOS[k].sans}`}
          onClick={() => { setId(k); const u = new URL(location.href); u.searchParams.set("fonte", k); history.replaceState(null, "", u); }}
          className={`shrink-0 rounded-full px-3 py-1.5 ${id === k ? "bg-primary text-black" : "hover:bg-white/10"}`}>
          {k.toUpperCase()}<span className="hidden sm:inline"> · {COMBOS[k].nome}</span>
        </button>
      ))}
    </div>
  );
}
