import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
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

const GRID: Record<ProjectBlock["layout"], string> = {
  full: "grid-cols-1",
  grid2: "grid-cols-1 sm:grid-cols-2",
  grid3: "grid-cols-2 lg:grid-cols-3",
  grid4: "grid-cols-2 sm:grid-cols-4",
  feed: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  tiles: "grid-cols-3",
};

/** Mosaico do feed: quais peças ficam 2×2. Escolhe a quantidade que fecha as linhas
    em 2, 3 e 4 colunas (cada peça grande vale 4 células; prioridade: 4 colunas, depois celular) e espalha as grandes pelo bloco. */
function pecasGrandes(n: number): Set<number> {
  if (n < 5) return new Set();
  let melhor = 0, nota = -Infinity;
  for (let b = 0; b <= Math.floor(n / 3); b++) {
    const c = n + 3 * b;
    const pontos = (c % 4 === 0 ? 4 : 0) + (c % 2 === 0 ? 2 : 0) + (c % 3 === 0 ? 1.5 : 0) - Math.abs(b - n / 7) * 0.4 - (b === 0 && n >= 6 ? 2 : 0);
    if (pontos > nota) { nota = pontos; melhor = b; }
  }
  if (melhor === 0) return new Set();
  const passo = n / melhor;
  return new Set(Array.from({ length: melhor }, (_, i) => Math.min(n - 1, Math.round(i * passo))));
}

function ProjectPage() {
  const { t } = useLanguage();
  const { project } = Route.useLoaderData();
  const next = nextProject(project.slug);
  const all = useMemo(() => (project.blocks ?? []).flatMap((b) => b.images), [project]);
  const [open, setOpen] = useState<number | null>(null);
  const current: ProjectImage | undefined = open === null ? undefined : all[open];
  const facts = [
    { label: "Cliente", value: project.client },
    { label: "Ano", value: project.year },
    { label: "Categoria", value: project.category },
    { label: "Função", value: project.role },
    { label: "Prêmio", value: project.award },
  ].filter((f): f is { label: string; value: string } => !!f.value);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
        <Link to="/projetos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /><T text="Projetos" /></Link>

        <header className="mt-10 grid gap-10 border-b border-border pb-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">
            <h1 className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text={project.title} /></h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
              {(project.paragraphs ?? [project.summary]).map((p) => <p key={p}><T text={p} /></p>)}
            </div>
            {project.more && (
              <Link to={project.more.to} className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline">
                <T text={project.more.label} /><ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
          {facts.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start rounded-2xl border border-border bg-card/60 p-6 lg:grid-cols-1">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground"><T text={f.label} /></dt>
                  <dd className="mt-1 font-display text-lg font-bold"><T text={f.value} /></dd>
                </div>
              ))}
            </dl>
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

        <div className="mt-12 space-y-1 sm:space-y-1.5">
          {(project.blocks ?? []).map((block, bi) => {
            const offset = (project.blocks ?? []).slice(0, bi).reduce((n, b) => n + b.images.length, 0);
            return (
              <figure key={bi} className={block.layout === "feed" ? "pt-10 first:pt-0" : block.caption ? "pb-6" : ""}>
                {block.layout === "feed" && block.caption && (
                  <h2 className="mb-5 font-display text-2xl font-bold sm:text-3xl"><T text={block.caption} /> <span className="text-base font-medium text-muted-foreground">{block.images.length}</span></h2>
                )}
                {/* Mosaico: cantos retos e respiro mínimo. No feed, algumas peças ocupam 2×2 para variar a escala. */}
                <ul className={`grid gap-1 sm:gap-1.5 ${block.layout === "feed" ? "grid-flow-row-dense items-stretch" : "items-start"} ${GRID[block.layout]}`}>
                  {block.images.map((img, k) => {
                    const grande = block.layout === "feed" && pecasGrandes(block.images.length).has(k);
                    return (
                    <li key={img.src} className={`min-w-0 ${grande ? "col-span-2 row-span-2" : ""}`}>
                      <button
                        type="button"
                        onClick={() => setOpen(offset + k)}
                        aria-label={`${t("Ampliar")}: ${img.alt}`}
                        className={`group block w-full cursor-zoom-in overflow-hidden bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${block.layout === "tiles" ? "aspect-square" : block.layout === "feed" ? (grande ? "h-full" : "aspect-[4/5]") : block.aspect === "4/3" ? "aspect-[4/3]" : block.aspect === "1/1" ? "aspect-square" : ""}`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          width={img.w}
                          height={img.h}
                          loading={bi === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none ${block.layout === "tiles" ? "h-full object-contain p-[18%]" : block.layout === "feed" ? `h-full ${Math.abs(img.w / img.h - 0.8) < 0.03 ? "object-cover" : "object-contain"}` : block.aspect ? "h-full object-cover" : "h-auto"}`}
                        />
                      </button>
                    </li>
                    );
                  })}
                </ul>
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
