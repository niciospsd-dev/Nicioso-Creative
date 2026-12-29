import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import { Footer, Navbar, WeightText } from "@/components/portfolio";
import { ProjectMosaic } from "@/components/project-mosaic";
import { ThumbnailLightbox } from "@/components/thumbnail-lightbox";
import { findProject, nextProject, type ProjectImage } from "@/lib/projects";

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

/** Artes de abertura: até 3 peças do próprio projeto (formatos de feed). Em leque: três peças sobrepostas que se abrem ao passar o mouse. */
function TopoArtes({ imagens, capa }: { imagens: ProjectImage[]; capa: ProjectImage }) {
  const [a, b, c] = imagens;
  // Sem três peças em formato de feed: mostra a capa do projeto, inclinada como uma carta.
  if (!a || !b || !c) {
    return (
      <div className="relative mx-auto w-[80%] max-w-sm">
        <img src={capa.src} alt={capa.alt} width={capa.w} height={capa.h} className="aspect-square w-full rotate-3 object-cover shadow-[0_24px_50px_-16px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out hover:rotate-0" />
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
    const formatoFeed = (i: ProjectImage) => i.w / i.h >= 0.7 && i.w / i.h <= 1.01;
    // as artes marcadas como destaque no editor vão primeiro para o leque
    const out: ProjectImage[] = all.filter((i) => i.destaque && formatoFeed(i)).slice(0, 3);
    for (const b of project.blocks ?? []) {
      if (out.length === 3) break;
      if (b.layout === "tiles") continue;
      const im = b.images.find((i) => formatoFeed(i) && !out.includes(i));
      if (im) out.push(im);
      if (out.length === 3) break;
    }
    for (const im of all) if (out.length < 3 && !out.includes(im) && im.w / im.h <= 1.01) out.push(im);
    return out;
  }, [project, all]);
  const current: ProjectImage | undefined = open === null ? undefined : all[open];
  const facts = [
    { label: "Cliente", value: project.client !== project.title ? project.client : undefined },
    { label: "Ano", value: project.year },
    { label: "Categoria", value: project.category },
    { label: "Função", value: project.role !== project.category ? project.role : undefined },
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
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
            <div className="min-w-0">
              <h1 className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text={project.title} heavy /></h1>
              <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
                {(project.paragraphs ?? [project.summary]).map((p) => <p key={p}><T text={p} /></p>)}
              </div>
              {facts.length > 0 && (
                <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                  {facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary"><T text={f.label} /></dt>
                      <dd className="mt-1 font-display text-base font-bold"><T text={f.value} /></dd>
                    </div>
                  ))}
                </dl>
              )}
              {project.more && (
                <Link to={project.more.to} className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline">
                  <T text={project.more.label} /><ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="relative">
              <TopoArtes imagens={destaques} capa={{ src: project.cover, alt: project.coverAlt, w: 900, h: 900 }} />
              {project.award && <SeloPremio texto={t(project.award)} className="absolute -bottom-4 left-0 z-20 sm:-left-6" />}
            </div>
          </div>



          {secoes.length > 1 && (
            <nav aria-label={t("Partes do projeto")} className="mt-14 flex flex-wrap items-center gap-2">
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
                <ProjectMosaic block={block} eager={bi === 0} onOpen={(k) => setOpen(offset + k)} ampliar={t("Ampliar")} />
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
