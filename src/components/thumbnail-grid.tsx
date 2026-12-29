import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { ProjectMosaic } from "@/components/project-mosaic";
import { ThumbnailLightbox } from "@/components/thumbnail-lightbox";
import { T, useLanguage } from "@/components/language-provider";
import { behanceFor, GALLERY_CREATORS, interleavedThumbs, THUMBNAILS_BY_CREATOR } from "@/lib/thumbnail-gallery";

const PAGE = 12;
const ALL = "__all__";

/** Galeria da página /thumbnails: filtro por criador, 12 por vez e ampliação navegável. */
const validCreator = (c?: string) => (c && (GALLERY_CREATORS as readonly string[]).includes(c) ? c : ALL);

export function ThumbnailGrid({ initialCreator }: { initialCreator?: string | undefined }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [filter, setFilter] = useState(() => validCreator(initialCreator));
  const [visible, setVisible] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const thumbs = useMemo(() => (filter === ALL ? interleavedThumbs() : THUMBNAILS_BY_CREATOR[filter] ?? []), [filter]);
  const current = open === null ? null : thumbs[open];
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;
  const choose = (value: string) => {
    setFilter(value); setVisible(PAGE); setOpen(null);
    // Mantém o filtro no endereço, para o link poder ser compartilhado.
    void navigate({ to: "/thumbnails", search: value === ALL ? {} : { criador: value }, replace: true, resetScroll: false });
  };
  // Chegando por um link com ?criador=, aplica o filtro e desce até a galeria.
  useEffect(() => {
    const c = validCreator(initialCreator);
    setFilter(c); setVisible(PAGE); setOpen(null);
    if (c === ALL) return;
    const id = window.setTimeout(() => document.getElementById("galeria")?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    return () => window.clearTimeout(id);
  }, [initialCreator]);

  return (
    <>
      <div role="group" aria-label={t("Filtrar por criador")} className="mb-8 flex flex-wrap gap-2">
        <button type="button" aria-pressed={filter === ALL} onClick={() => choose(ALL)} className={chip(filter === ALL)}>
          <T text="Todas" /> <span className="ml-1 opacity-70 tabular-nums">{interleavedThumbs().length}</span>
        </button>
        {GALLERY_CREATORS.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => choose(c)} className={chip(filter === c)}>
            {c} <span className="ml-1 opacity-70 tabular-nums">{THUMBNAILS_BY_CREATOR[c]?.length}</span>
          </button>
        ))}
      </div>
      {/* "Todas": grade original, com legenda. Filtro de um criador: mosaico colado, sem corte, igual ao das páginas de projeto; a cada 7, uma em destaque. */}
      {filter === ALL ? (
        <ul className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {thumbs.slice(0, visible).map((p, i) => (
            <li key={p.id}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`${t("Ampliar thumbnail de")} ${p.creator}`} className="group block w-full cursor-zoom-in text-left outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                <div className="relative aspect-video overflow-hidden bg-card">
                  <img src={p.imageUrl} alt={`Thumbnail — ${p.creator}`} loading={i < 3 ? "eager" : "lazy"} decoding="async" width={1280} height={720} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                  {p.test && <span className="absolute right-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground ring-1 ring-border"><T text="Teste · não foi ao ar" /></span>}
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-background/85 px-4 py-3 font-display text-lg font-bold transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none">{p.creator}</span>
                </div>
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} · {p.creator}{p.test && <> · <T text="Teste" /></>}
                </p>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ProjectMosaic
          block={{ layout: "feed", images: thumbs.slice(0, visible).map((p, i) => ({ src: p.imageUrl, w: 1280, h: 720, alt: `Thumbnail — ${p.creator}`, ...(i % 7 === 0 ? { destaque: true } : {}) })) }}
          eagerAte={3}
          alternar
          onOpen={setOpen}
          ampliar={t("Ampliar")}
          sobre={(i) => {
            const p = thumbs[i];
            if (!p) return null;
            return (
              <>
                {p.test && <span className="absolute right-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground ring-1 ring-border"><T text="Teste · não foi ao ar" /></span>}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-background/85 px-4 py-3 text-left font-display text-lg font-bold transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none">{p.creator}</span>
              </>
            );
          }}
        />
      )}
      {visible < thumbs.length && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className="group relative inline-flex items-center gap-5 overflow-hidden rounded-full border border-primary/50 py-3 pl-4 pr-7 font-bold text-foreground transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
            <span aria-hidden className="relative block h-9 w-[5.5rem]">
              {thumbs.slice(visible, visible + 3).map((p, k) => (
                <img
                  key={p.id}
                  src={p.imageUrl}
                  alt=""
                  loading="lazy"
                  className="more-stack absolute left-0 top-0 h-9 w-16 rounded-md object-cover shadow-lg shadow-black/40 ring-1 ring-black/20"
                  style={{ "--i": k, zIndex: 3 - k } as import("react").CSSProperties}
                />
              ))}
            </span>
            <span className="relative flex items-baseline gap-2 transition-colors duration-300 group-hover:text-primary-foreground">
              <T text="Ver mais" />
              <span className="text-sm font-medium opacity-70 tabular-nums">+{thumbs.length - visible}</span>
            </span>
            <ChevronDown aria-hidden className="relative h-5 w-5 text-primary transition-[transform,color] duration-300 group-hover:translate-y-0.5 group-hover:text-primary-foreground group-hover:animate-bounce motion-reduce:group-hover:animate-none" />
          </button>
        </div>
      )}
      <ThumbnailLightbox
        project={current ? { name: current.creator, imageUrl: current.imageUrl, behanceUrl: behanceFor(current.creator) } : null}
        position={open === null ? undefined : `${open + 1} / ${thumbs.length}${current?.test ? ` · ${t("Teste · não foi ao ar")}` : ""}`}
        onClose={() => setOpen(null)}
        onPrev={thumbs.length > 1 ? () => setOpen((o) => (o === null ? o : (o - 1 + thumbs.length) % thumbs.length)) : undefined}
        onNext={thumbs.length > 1 ? () => setOpen((o) => (o === null ? o : (o + 1) % thumbs.length)) : undefined}
      />
    </>
  );
}
