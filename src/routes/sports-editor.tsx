import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronsLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GALLERIES, SPORTS_COPY } from "@/lib/sports";
import { listFor, move, SAVED_ORDER, type Order, type Section } from "@/lib/sports-order";

/*
 * Editor da ordem das artes de /sports (página oculta, noindex). Sem servidor: o rascunho fica no
 * navegador e "Publicar" grava src/lib/sports-order.json no GitHub com o token do dono, o que dispara
 * a publicação automática. Sem o token, ninguém altera nada no site.
 */
export const Route = createFileRoute("/sports-editor")({
  head: () => ({ meta: [{ title: "Editor de ordem · Nicioso" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Editor,
});

const FILE_URL = "https://api.github.com/repos/niciospsd-dev/Nicioso-Creative/contents/src/lib/sports-order.json";
const DRAFT_KEY = "sports-order-draft";
const TOKEN_KEY = "sports-editor-token";
const SECTIONS: { id: Section | "capa"; label: string }[] = [
  { id: "goias", label: "Goiás" },
  { id: "cruzeiro", label: "Cruzeiro" },
  { id: "fx442", label: "442FX" },
  { id: "capa", label: "Capa (pilha do topo)" },
];
const NAMES = SPORTS_COPY.pt.groups;

const store = {
  get: (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } },
  set: (key: string, value: string) => { try { window.localStorage.setItem(key, value); } catch { /* armazenamento bloqueado */ } },
  remove: (key: string) => { try { window.localStorage.removeItem(key); } catch { /* idem */ } },
};

async function publish(token: string, draft: Order): Promise<Order> {
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };
  const read = await fetch(`${FILE_URL}?ref=main`, { headers, cache: "no-store" });
  if (!read.ok) throw new Error(String(read.status));
  const file = (await read.json()) as { sha: string; content: string };
  // Parte do que está no GitHub e troca só as listas mexidas aqui (não desfaz publicações anteriores).
  const merged: Order = { ...(JSON.parse(atob(file.content.replace(/\n/g, ""))) as Order), ...draft };
  const write = await fetch(FILE_URL, {
    method: "PUT",
    headers,
    body: JSON.stringify({ message: "Editor: nova ordem das artes em /sports", branch: "main", sha: file.sha, content: btoa(`${JSON.stringify(merged, null, 2)}\n`) }),
  });
  if (!write.ok) throw new Error(String(write.status));
  return merged;
}

function Editor() {
  const [section, setSection] = useState<Section | "capa">("goias");
  const [group, setGroup] = useState("all");
  const [base, setBase] = useState<Order>(SAVED_ORDER);
  const [draft, setDraft] = useState<Order>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setToken(store.get(TOKEN_KEY) ?? "");
    try { setDraft(JSON.parse(store.get(DRAFT_KEY) ?? "{}") as Order); } catch { /* rascunho inválido */ }
  }, []);

  const order: Order = { ...base, ...draft };
  const key = section === "capa" ? "capa" : `${section}.${group}`;
  const files = listFor(key, order);
  const changed = Object.keys(draft).length;

  const saveDraft = (next: Order) => {
    setDraft(next);
    store.set(DRAFT_KEY, JSON.stringify(next));
    setStatus("");
  };
  const reorder = (from: number, to: number) => {
    const next = move(files, from, to);
    saveDraft({ ...draft, [key]: next });
    setSelected(Math.max(0, Math.min(to, next.length - 1)));
  };
  const open = (s: Section | "capa", g = "all") => { setSection(s); setGroup(g); setSelected(null); };

  const send = async () => {
    setBusy(true);
    setStatus("Publicando…");
    try {
      const merged = await publish(token.trim(), draft);
      store.set(TOKEN_KEY, token.trim());
      setBase(merged);
      saveDraft({});
      setStatus("Publicado. O site atualiza em uns 2 minutos.");
    } catch (error) {
      const code = error instanceof Error ? error.message : "";
      setStatus(["401", "403", "404"].includes(code) ? "O GitHub recusou o token. Confira se ele vale para o repositório Nicioso-Creative com permissão de escrita em Contents." : "Não consegui publicar. Seu rascunho continua salvo; tente de novo.");
    } finally { setBusy(false); }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(draft)); setStatus("Ordem copiada. É só colar na conversa com o Claude."); }
    catch { setStatus("O navegador não deixou copiar."); }
  };

  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-bold transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`;
  const tool = "inline-flex items-center gap-1 rounded-full border border-border px-3 py-2 text-sm font-bold hover:border-primary disabled:opacity-40";

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 pb-40 pt-8 font-sans text-foreground sm:px-6">
      <h1 className="font-display text-4xl font-black">Ordem das artes</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">No computador, arraste a arte para o lugar novo. No celular, toque numa arte e depois no lugar onde ela deve ficar. <a href="/sports?lang=pt" target="_blank" className="font-bold text-primary underline">Ver a página</a></p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Seção">
        {SECTIONS.map((s) => <button key={s.id} type="button" aria-pressed={s.id === section} onClick={() => open(s.id)} className={chip(s.id === section)}>{s.label}</button>)}
      </div>
      {section !== "capa" && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Tipo">
          {["all", ...Object.keys(GALLERIES[section])].map((g) => (
            <button key={g} type="button" aria-pressed={g === group} onClick={() => open(section, g)} className={chip(g === group)}>{g === "all" ? "Todas" : NAMES[g as keyof typeof NAMES]}</button>
          ))}
        </div>
      )}
      {section !== "capa" && group === "all" && <p className="mt-4 text-sm text-muted-foreground">“Todas” é a primeira tela da galeria: as 8 primeiras aparecem sem clicar em “Ver todas”.</p>}

      <ul className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {files.map((file, i) => (
          <li key={file}>
            <button
              type="button"
              draggable
              aria-pressed={selected === i}
              aria-label={`Posição ${i + 1}: ${file.split("/")[1]}`}
              onDragStart={(e) => { e.dataTransfer.setData("text/plain", file); setDragging(i); }}
              onDragEnd={() => setDragging(null)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); if (dragging !== null) reorder(dragging, i); setDragging(null); }}
              onClick={() => { if (selected === null) setSelected(i); else if (selected === i) setSelected(null); else { reorder(selected, i); setSelected(null); } }}
              className={`relative block aspect-[4/5] w-full cursor-grab overflow-hidden rounded-lg border-2 bg-card ${selected === i ? "border-primary ring-2 ring-primary" : "border-transparent"} ${dragging === i ? "opacity-40" : ""}`}
            >
              <img src={`/media/${file}.webp`} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
              <span className="absolute left-1.5 top-1.5 rounded-full bg-background/90 px-2 py-0.5 text-xs font-bold tabular-nums">{i + 1}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-background/95 p-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2">
          {selected !== null && (<>
            <button type="button" className={tool} disabled={selected === 0} onClick={() => reorder(selected, 0)}><ChevronsLeft className="h-4 w-4" />Primeira</button>
            <button type="button" className={tool} disabled={selected === 0} onClick={() => reorder(selected, selected - 1)} aria-label="Uma posição antes"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" className={tool} disabled={selected === files.length - 1} onClick={() => reorder(selected, selected + 1)} aria-label="Uma posição depois"><ArrowRight className="h-4 w-4" /></button>
          </>)}
          <input type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="Token do GitHub" aria-label="Token do GitHub" autoComplete="off" className="w-44 min-w-0 rounded-full border border-border bg-card px-4 py-2 text-sm" />
          <Button className="rounded-full font-bold" disabled={!changed || !token.trim() || busy} onClick={send}>Publicar</Button>
          <button type="button" className={tool} disabled={!changed} onClick={copy}>Copiar ordem</button>
          <button type="button" className={tool} disabled={!changed} onClick={() => { saveDraft({}); setSelected(null); }}>Desfazer</button>
          <p className="w-full text-sm text-muted-foreground" role="status">{status || (changed ? "Mudanças salvas neste navegador, ainda não publicadas." : "Nenhuma mudança.")}</p>
        </div>
      </div>
    </main>
  );
}
