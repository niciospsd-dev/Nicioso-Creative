import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronsLeft, Eye, EyeOff, RotateCcw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectMosaic } from "@/components/project-mosaic";
import { projectPages } from "@/lib/projects";
import { ARRANJO_SALVO, arrumarBloco, chaveBloco, type Arranjo } from "@/lib/projects-arranjo";
import { move } from "@/lib/sports-order";

/*
 * Editor da ordem e dos destaques das artes das páginas de projeto (página oculta, noindex).
 * Sem servidor: o rascunho fica no navegador e "Publicar" grava src/lib/projects-arranjo.json no
 * GitHub com o token do dono (o mesmo do editor de /sports), o que dispara a publicação automática.
 */
export const Route = createFileRoute("/projetos-editor")({
  head: () => ({ meta: [{ title: "Organizar artes dos projetos · Nicioso" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Editor,
});

const FILE_URL = "https://api.github.com/repos/niciospsd-dev/Nicioso-Creative/contents/src/lib/projects-arranjo.json";
const DRAFT_KEY = "projetos-arranjo-draft";
const TOKEN_KEY = "sports-editor-token";
const PROJETOS = projectPages.filter((p) => (p.blocks ?? []).some((b) => b.images.length > 1));

const store = {
  get: (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } },
  set: (key: string, value: string) => { try { window.localStorage.setItem(key, value); } catch { /* armazenamento bloqueado */ } },
};

const base64 = (texto: string) => btoa(String.fromCharCode(...new TextEncoder().encode(texto)));
const deBase64 = (b64: string) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, "")), (c) => c.charCodeAt(0)));

async function publish(token: string, draft: Arranjo, slug: string): Promise<Arranjo> {
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };
  const read = await fetch(`${FILE_URL}?ref=main`, { headers, cache: "no-store" });
  if (!read.ok) throw new Error(String(read.status));
  const file = (await read.json()) as { sha: string; content: string };
  // Parte do que está no GitHub e troca só os blocos mexidos aqui (não desfaz publicações anteriores).
  const merged: Arranjo = { ...(JSON.parse(deBase64(file.content)) as Arranjo), ...draft };
  const write = await fetch(FILE_URL, {
    method: "PUT",
    headers,
    body: JSON.stringify({ message: `Editor: ordem e destaques das artes (${slug})`, branch: "main", sha: file.sha, content: base64(`${JSON.stringify(merged, null, 2)}\n`) }),
  });
  if (!write.ok) throw new Error(String(write.status));
  return merged;
}

function Editor() {
  const [slug, setSlug] = useState(PROJETOS[0]?.slug ?? "");
  const [base, setBase] = useState<Arranjo>(ARRANJO_SALVO);
  const [draft, setDraft] = useState<Arranjo>({});
  const [selected, setSelected] = useState<{ key: string; i: number } | null>(null);
  const [dragging, setDragging] = useState<{ key: string; i: number } | null>(null);
  const [preview, setPreview] = useState<Record<string, boolean>>({});
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setToken(store.get(TOKEN_KEY) ?? "");
    try { setDraft(JSON.parse(store.get(DRAFT_KEY) ?? "{}") as Arranjo); } catch { /* rascunho inválido */ }
  }, []);

  const arranjo: Arranjo = { ...base, ...draft };
  const projeto = PROJETOS.find((p) => p.slug === slug) ?? PROJETOS[0];
  const changed = Object.keys(draft).length;

  const saveDraft = (next: Arranjo) => { setDraft(next); store.set(DRAFT_KEY, JSON.stringify(next)); setStatus(""); };
  const setBloco = (key: string, ordem: string[], destaques: string[]) => saveDraft({ ...draft, [key]: { ordem, destaques } });

  const send = async () => {
    setBusy(true);
    setStatus("Publicando…");
    try {
      const merged = await publish(token.trim(), draft, Object.keys(draft).map((k) => k.split(".")[0]).filter((v, i, a) => a.indexOf(v) === i).join(", "));
      store.set(TOKEN_KEY, token.trim());
      setBase(merged);
      saveDraft({});
      setStatus("Publicado. O site atualiza em uns 2 minutos.");
    } catch (error) {
      const code = error instanceof Error ? error.message : "";
      setStatus(["401", "403", "404"].includes(code) ? "O GitHub recusou o token. Confira se ele vale para o repositório Nicioso-Creative com permissão de escrita em Contents." : "Não consegui publicar. Seu rascunho continua salvo; tente de novo.");
    } finally { setBusy(false); }
  };

  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-bold transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`;
  const tool = "inline-flex items-center gap-1 rounded-full border border-border px-3 py-2 text-sm font-bold hover:border-primary disabled:opacity-40";
  const sel = selected && projeto && selected.key.startsWith(`${projeto.slug}.`) ? selected : null;
  const selBloco = sel ? arrumarBloco(projeto!.blocks![Number(sel.key.split(".")[1])]!, arranjo[sel.key]) : null;
  const moverSel = (to: number) => {
    if (!sel || !selBloco) return;
    const srcs = move(selBloco.images.map((i) => i.src), sel.i, to);
    setBloco(sel.key, srcs, selBloco.images.filter((i) => i.destaque).map((i) => i.src));
    setSelected({ key: sel.key, i: Math.max(0, Math.min(to, srcs.length - 1)) });
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 pb-48 pt-8 font-sans text-foreground sm:px-6">
      <h1 className="font-display text-4xl font-black">Organizar artes dos projetos</h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Arraste as artes para mudar a ordem (no celular: toque numa arte e depois no lugar novo). A <Star className="inline h-4 w-4 fill-primary text-primary" /> deixa a arte em destaque: ela fica com cerca de 2/3 da linha, com as duas artes seguintes empilhadas ao lado, e vai para o leque do topo.
      </p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Projeto">
        {PROJETOS.map((p) => (
          <button key={p.slug} type="button" aria-pressed={p.slug === projeto?.slug} onClick={() => { setSlug(p.slug); setSelected(null); }} className={chip(p.slug === projeto?.slug)}>
            {p.title}{Object.keys(draft).some((k) => k.startsWith(`${p.slug}.`)) ? " •" : ""}
          </button>
        ))}
      </div>
      {projeto && <a href={`/projetos/${projeto.slug}`} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-bold text-primary underline">Ver a página publicada</a>}

      {projeto?.blocks?.map((original, bi) => {
        const key = chaveBloco(projeto.slug, bi);
        const bloco = arrumarBloco(original, arranjo[key]);
        if (bloco.images.length < 2) return null;
        const srcs = bloco.images.map((i) => i.src);
        const destaques = bloco.images.filter((i) => i.destaque).map((i) => i.src);
        const podeDestacar = bloco.layout !== "tiles" && bloco.layout !== "full";
        const reorder = (from: number, to: number) => { setBloco(key, move(srcs, from, to), destaques); setSelected(null); };
        return (
          <section key={key} className="mt-10 border-t border-border pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-2xl font-bold">{bloco.caption ?? `Bloco ${bi + 1}`}</h2>
              <span className="text-sm text-muted-foreground">{bloco.images.length} artes</span>
              <button type="button" className={tool} onClick={() => setPreview({ ...preview, [key]: !preview[key] })}>
                {preview[key] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}{preview[key] ? "Fechar prévia" : "Prévia"}
              </button>
              {(draft[key] || base[key]) && (
                <button type="button" className={tool} onClick={() => { saveDraft({ ...draft, [key]: {} }); setSelected(null); }}>
                  <RotateCcw className="h-4 w-4" />Ordem original
                </button>
              )}
            </div>
            {!podeDestacar && <p className="mt-2 text-sm text-muted-foreground">Neste bloco dá para mudar a ordem; destaque não se aplica a este formato.</p>}

            <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
              {bloco.images.map((img, i) => {
                const isSel = sel?.key === key && sel.i === i;
                return (
                  <li key={img.src} className="relative">
                    <button
                      type="button"
                      draggable
                      aria-pressed={isSel}
                      aria-label={`Posição ${i + 1}: ${img.alt}`}
                      onDragStart={(e) => { e.dataTransfer.setData("text/plain", img.src); setDragging({ key, i }); }}
                      onDragEnd={() => setDragging(null)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => { e.preventDefault(); if (dragging?.key === key) reorder(dragging.i, i); setDragging(null); }}
                      onClick={() => {
                        if (!sel || sel.key !== key) setSelected({ key, i });
                        else if (sel.i === i) setSelected(null);
                        else reorder(sel.i, i);
                      }}
                      className={`relative block aspect-[4/5] w-full cursor-grab overflow-hidden rounded-lg border-2 bg-card ${isSel ? "border-primary ring-2 ring-primary" : img.destaque ? "border-primary/70" : "border-transparent"} ${dragging?.key === key && dragging.i === i ? "opacity-40" : ""}`}
                    >
                      <img src={img.src} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
                      <span className="absolute left-1.5 top-1.5 rounded-full bg-background/90 px-2 py-0.5 text-xs font-bold tabular-nums">{i + 1}</span>
                    </button>
                    {podeDestacar && (
                      <button
                        type="button"
                        aria-pressed={!!img.destaque}
                        aria-label={img.destaque ? "Tirar destaque" : "Destacar"}
                        title={img.destaque ? "Tirar destaque" : "Destacar"}
                        onClick={() => setBloco(key, srcs, img.destaque ? destaques.filter((s) => s !== img.src) : [...destaques, img.src])}
                        className={`absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full ${img.destaque ? "bg-primary text-primary-foreground" : "bg-background/90 text-foreground hover:text-primary"}`}
                      >
                        <Star className={`h-4 w-4 ${img.destaque ? "fill-current" : ""}`} />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>

            {preview[key] && (
              <div className="mt-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Prévia</p>
                <ProjectMosaic block={bloco} />
              </div>
            )}
          </section>
        );
      })}

      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-background/95 p-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2">
          {sel && selBloco && (<>
            <button type="button" className={tool} disabled={sel.i === 0} onClick={() => moverSel(0)}><ChevronsLeft className="h-4 w-4" />Primeira</button>
            <button type="button" className={tool} disabled={sel.i === 0} onClick={() => moverSel(sel.i - 1)} aria-label="Uma posição antes"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" className={tool} disabled={sel.i === selBloco.images.length - 1} onClick={() => moverSel(sel.i + 1)} aria-label="Uma posição depois"><ArrowRight className="h-4 w-4" /></button>
          </>)}
          <input type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="Token do GitHub" aria-label="Token do GitHub" autoComplete="off" className="w-44 min-w-0 rounded-full border border-border bg-card px-4 py-2 text-sm" />
          <Button className="rounded-full font-bold" disabled={!changed || !token.trim() || busy} onClick={send}>Publicar</Button>
          <button type="button" className={tool} disabled={!changed} onClick={() => { saveDraft({}); setSelected(null); }}>Desfazer tudo</button>
          <p className="w-full text-sm text-muted-foreground" role="status">{status || (changed ? "Mudanças salvas neste navegador, ainda não publicadas." : "Nenhuma mudança.")}</p>
        </div>
      </div>
    </main>
  );
}
