import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import { Footer, Navbar, WeightText } from "@/components/portfolio";
import { ThumbnailLightbox } from "@/components/thumbnail-lightbox";
import { findProject, nextProject, type ProjectBlock, type ProjectImage } from "@/lib/projects";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.title} · Nicioso` : "Projeto não encontrado · Nicioso";
    return { meta: [
      { title },
      { name: "description", content: p?.summary ?? "Projeto de Nicioso." },
      { property: "og:title", content: title },
      { property: "og:description", content: p?.summary ?? "Projeto de Nicioso." },
      { property: "og:type", content: "article" },
      ...(p ? [] : [{ name: "robots", content: "noindex" }]),
    ] };
  },
  notFoundComponent: () => (
    <main className="min-h-screen bg-background px-4 pt-32 text-center text-foreground">
      <h1 className="font-display text-3xl font-bold"><T text="Projeto não encontrado" /></h1>
      <Link to="/projetos" className="mt-6 inline-block text-primary underline"><T text="Ver todos os projetos" /></Link>
    </main>
  ),
  component: ProjectPage,
});

/** Mosaico em linhas: cada linha soma 100% da largura e todas as peças da linha ficam com a
    mesma altura (largura proporcional ao formato). Nada é cortado e não sobra fundo.
    Linhas com menos peças deixam as artes maiores. */
const PADRAO: Record<ProjectBlock["layout"], { celular: number[]; tela: number[] }> = {
  full: { celular: [1], tela: [1] },
  grid2: { celular: [1], tela: [2] },
  grid3: { celular: [2], tela: [3] },
  grid4: { celular: [2], tela: [4] },
  feed: { celular: [2, 1, 2, 2], tela: [3, 4, 2, 4, 3] },
  tiles: { celular: [3], tela: [3] },
};

function larguras(formatos: number[], padrao: number[]): number[] {
  const out: number[] = [];
  let i = 0, linha = 0;
  const linhas: number[][] = [];
  while (i < formatos.length) {
    let n = padrao[linha % padrao.length] ?? 1;
    const resto = formatos.length - i;
    if (resto - n === 1 && n > 1) n = resto <= 4 ? resto : n - 1; // evita uma peça sozinha no fim
    if (resto < n) n = resto;
    linhas.push(Array.from({ length: n }, (_, k) => i + k));
    i += n; linha++;
  }
  // a última linha sozinha com 1 peça vai para a anterior (quando o padrão é de várias por linha)
  if (linhas.length > 1 && linhas.at(-1)!.length === 1 && Math.max(...padrao) > 1) {
    const ultima = linhas.pop()!; linhas.at(-1)!.push(...ultima);
  }
  for (const l of linhas) {
    const soma = l.reduce((t, k) => t + (formatos[k] ?? 1), 0);
    for (const k of l) out[k] = Math.floor(((formatos[k] ?? 1) / soma) * 100000) / 1000;
  }
  return out;
}


/** Selo giratório do prêmio (mesmo conceito do selo do site da Luisa Rany), em verde. */
function SeloPremio({ texto, className = "" }: { texto: string; className?: string }) {
  const anel = `${texto.replace(/:\s*/, " · ").toUpperCase()} · `;
  return (
    <div role="img" aria-label={texto} title={texto} className={`group/selo grid aspect-square w-28 -rotate-6 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] ring-4 ring-background transition-transform duration-500 hover:scale-110 sm:w-36 ${className}`}>
      <svg viewBox="0 0 200 200" aria-hidden className="col-start-1 row-start-1 h-full w-full animate-[selo-giro_30s_linear_infinite] motion-reduce:animate-none">
        <defs><path id="selo-circulo" d="M100 100 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0" /></defs>
        <text className="fill-current font-display text-[12.5px] font-extrabold tracking-[0.06em]">
          <textPath href="#selo-circulo" textLength="476" lengthAdjust="spacing">{anel}</textPath>
        </text>
      </svg>
      <Trophy aria-hidden className="col-start-1 row-start-1 h-9 w-9 transition-transform duration-700 group-hover/selo:rotate-[20deg] group-hover/selo:scale-125 sm:h-11 sm:w-11" />
    </div>
  );
}

/** Artes de abertura: até 3 peças do próprio projeto (formatos de feed). Variantes em teste: leque, colagem, faixa. */
function TopoArtes({ imagens, variante }: { imagens: ProjectImage[]; variante: string }) {
  const [a, b, c] = imagens;
  if (!a) return null;
  if (variante === "b") {
    return (
      <div className="grid grid-cols-[1.25fr_1fr]">
        <img src={a.src} alt={a.alt} width={a.w} height={a.h} className="row-span-2 h-full w-full object-cover" />
        {b && <img src={b.src} alt={b.alt} width={b.w} height={b.h} className="aspect-[4/5] h-full w-full object-cover" />}
        {c && <img src={c.src} alt={c.alt} width={c.w} height={c.h} className="aspect-[4/5] h-full w-full object-cover" />}
      </div>
    );
  }
  // leque: três peças sobrepostas, que se abrem ao passar o mouse
  const pecas = [b, a, c].filter(Boolean) as ProjectImage[];
  const pos = pecas.length === 3
    ? ["left-0 top-[10%] -rotate-[9deg] group-hover/leque:-translate-x-3 group-hover/leque:-rotate-[13deg]", "left-[21%] top-0 z-10 group-hover/leque:-translate-y-2", "right-0 top-[10%] rotate-[9deg] group-hover/leque:translate-x-3 group-hover/leque:rotate-[13deg]"]
    : ["left-[21%] top-0"];
  return (
    <div className="group/leque relative mx-auto aspect-[10/9] w-[86%] max-w-md sm:w-full lg:max-w-none">
      {pecas.map((im, i) => (
        <img key={im.src} src={im.src} alt={im.alt} width={im.w} height={im.h} className={`absolute aspect-[4/5] w-[58%] object-cover shadow-[0_24px_50px_-16px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out ${pos[i]}`} />
      ))}
    </div>
  );
}

function ProjectPage() {
  const { t } = useLanguage();
  const { project } = Route.useLoaderData();
  const next = nextProject(project.slug);
  const all = useMemo(() => (project.blocks ?? []).flatMap((b) => b.images), [project]);
  const [open, setOpen] = useState<number | null>(null);
  const destaques = useMemo(() => {
    const out: ProjectImage[] = [];
    for (const b of project.blocks ?? []) {
      if (b.layout === "tiles") continue;
      const im = b.images.find((i) => i.w / i.h >= 0.7 && i.w / i.h <= 1.01);
      if (im) out.push(im);
      if (out.length === 3) break;
    }
    for (const im of all) if (out.length < 3 && !out.includes(im) && im.w / im.h <= 1.01) out.push(im);
    return out;
  }, [project, all]);
  const [variante, setVariante] = useState("a");
  useEffect(() => setVariante(new URLSearchParams(location.search).get("topo") ?? "a"), []);
  const current: ProjectImage | undefined = open === null ? undefined : all[open];
  const facts = [
    { label: "Cliente", value: project.client },
    { label: "Ano", value: project.year },
    { label: "Categoria", value: project.category },
    { label: "Função", value: project.role },
    { label: "Peças", value: all.length > 1 ? String(all.length) : undefined },
  ].filter((f): f is { label: string; value: string } => !!f.value);
  // Atalhos: os blocos que têm título viram links para a própria seção.
  const secoes = (project.blocks ?? []).flatMap((b, i) => (b.caption && b.layout === "feed" ? [{ id: `parte-${i + 1}`, caption: b.caption }] : []));

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
        <Link to="/projetos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /><T text="Projetos" /></Link>

        {/* Topo: título e texto à esquerda, capa do projeto à direita; abaixo, faixa de informações e atalhos. */}
        <header className="mt-10">
          <div className={`grid items-center gap-12 lg:gap-16 ${variante === "c" ? "lg:grid-cols-[minmax(0,1fr)_auto]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]"}`}>
            <div className="min-w-0">
              <h1 className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text={project.title} heavy /></h1>
              <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
                {(project.paragraphs ?? [project.summary]).map((p) => <p key={p}><T text={p} /></p>)}
              </div>
              {project.more && (
                <Link to={project.more.to} className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline">
                  <T text={project.more.label} /><ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </div>
            {variante !== "c" && (
              <div className="relative">
                <TopoArtes imagens={destaques} variante={variante} />
                {project.award && <SeloPremio texto={t(project.award)} className={`absolute z-20 ${variante === "b" ? "-bottom-6 -left-2 sm:-bottom-8 sm:-left-8" : "-bottom-4 left-0 sm:-left-6"}`} />}
              </div>
            )}
            {variante === "c" && project.award && <SeloPremio texto={t(project.award)} className="justify-self-start lg:justify-self-end" />}
          </div>
          {variante === "c" && destaques.length > 0 && (
            <div className="relative left-1/2 mt-12 w-screen -translate-x-1/2 overflow-hidden" aria-hidden>
              <div className="flex w-max animate-[marquee_60s_linear_infinite] motion-reduce:animate-none">
                {[...all.filter((i) => i.w / i.h <= 1.01).slice(0, 12), ...all.filter((i) => i.w / i.h <= 1.01).slice(0, 12)].map((im, i) => (
                  <img key={i} src={im.src} alt="" width={im.w} height={im.h} loading="lazy" className="h-56 w-auto sm:h-72" />
                ))}
              </div>
            </div>
          )}

          {facts.length > 0 && (
            <dl className="mt-14 grid grid-cols-2 bg-primary px-5 text-primary-foreground sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] sm:px-0">
              {facts.map((f) => (
                <div key={f.label} className="border-primary-foreground/20 py-5 pr-4 sm:border-l sm:px-6 sm:first:border-l-0">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/65"><T text={f.label} /></dt>
                  <dd className="mt-1.5 font-display text-lg font-bold leading-snug"><T text={f.value} /></dd>
                </div>
              ))}
            </dl>
          )}


          {secoes.length > 1 && (
            <nav aria-label={t("Partes do projeto")} className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm text-muted-foreground"><T text="Neste projeto:" /></span>
              {secoes.map((sec) => (
                <a key={sec.id} href={`#${sec.id}`} className="rounded-full border border-border px-3 py-1.5 text-sm font-bold transition-colors hover:border-primary hover:text-primary">
                  <T text={sec.caption} />
                </a>
              ))}
            </nav>
          )}
        </header>

        {project.testimonial && (
          <figure className="mt-12 grid items-center gap-8 rounded-2xl border border-primary/40 bg-primary/[0.07] p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
            <figcaption>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary"><T text="Feedback do cliente" /></p>
              <p className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl"><T text="O que a cliente disse ao ver o projeto" /></p>
            </figcaption>
            <img
              src={project.testimonial.image}
              alt={project.testimonial.alt}
              width={project.testimonial.w}
              height={project.testimonial.h}
              loading="lazy"
              decoding="async"
              className="w-full max-w-sm justify-self-center shadow-2xl shadow-black/40 md:max-w-none md:rotate-1"
            />
          </figure>
        )}

        <div className="mt-12">
          {(project.blocks ?? []).map((block, bi) => {
            const offset = (project.blocks ?? []).slice(0, bi).reduce((n, b) => n + b.images.length, 0);
            return (
              <figure key={bi} id={`parte-${bi + 1}`} className={`scroll-mt-24 ${block.layout === "feed" ? "pt-10 first:pt-0" : block.caption ? "pb-6" : ""}`}>
                {block.layout === "feed" && block.caption && (
                  <h2 className="mb-5 font-display text-2xl font-bold sm:text-3xl"><T text={block.caption} /> <span className="text-base font-medium text-muted-foreground">{block.images.length}</span></h2>
                )}
                {block.layout === "tiles" ? (
                  <ul className="grid grid-cols-3">
                    {block.images.map((img, k) => (
                      <li key={img.src} className="min-w-0">
                        <button type="button" onClick={() => setOpen(offset + k)} aria-label={`${t("Ampliar")}: ${img.alt}`} className="group block aspect-square w-full cursor-zoom-in overflow-hidden bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary">
                          <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading={bi === 0 ? "eager" : "lazy"} decoding="async" className="h-full w-full object-contain p-[18%] transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (() => {
                  const formatos = block.images.map((img) => img.w / img.h);
                  const cel = larguras(formatos, PADRAO[block.layout].celular);
                  const tela = larguras(formatos, PADRAO[block.layout].tela);
                  return (
                    <ul className="flex flex-wrap">
                      {block.images.map((img, k) => (
                        <li key={img.src} className="w-[var(--wc)] min-w-0 sm:w-[var(--wt)]" style={{ "--wc": `${cel[k]}%`, "--wt": `${tela[k]}%` } as CSSProperties}>
                          <button
                            type="button"
                            onClick={() => setOpen(offset + k)}
                            aria-label={`${t("Ampliar")}: ${img.alt}`}
                            className="group block w-full cursor-zoom-in overflow-hidden bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              width={img.w}
                              height={img.h}
                              loading={bi === 0 ? "eager" : "lazy"}
                              decoding="async"
                              className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  );
                })()}
                {block.caption && block.layout !== "feed" && <figcaption className="mt-3 text-sm text-muted-foreground"><T text={block.caption} /></figcaption>}
              </figure>
            );
          })}
        </div>

        {next && (
          <Link to="/projetos/$slug" params={{ slug: next.slug }} className="group mt-20 flex items-center justify-between gap-6 border-t border-border pt-10">
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground"><T text="Próximo projeto" /></span>
              <span className="mt-2 block font-display text-3xl font-bold transition-colors group-hover:text-primary sm:text-5xl"><T text={next.title} /></span>
            </span>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        )}
      </main>
      <ThumbnailLightbox
        project={current ? { name: current.alt, imageUrl: current.src } : null}
        position={open === null ? undefined : `${open + 1} / ${all.length}`}
        onClose={() => setOpen(null)}
        onPrev={all.length > 1 ? () => setOpen((o) => (o === null ? o : (o - 1 + all.length) % all.length)) : undefined}
        onNext={all.length > 1 ? () => setOpen((o) => (o === null ? o : (o + 1) % all.length)) : undefined}
      />
      <Footer />
    </div>
  );
}
