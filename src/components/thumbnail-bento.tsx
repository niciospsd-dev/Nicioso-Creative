import type { ReactNode } from "react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { ThumbnailLightbox } from "@/components/thumbnail-lightbox";
import type { ThumbnailProject } from "@/lib/thumbnail-projects";

/* Destaque grande + grade: a primeira thumb ocupa 2×2, as demais ficam ao lado,
   e o contador fecha a grade com o convite para a página completa. */
export function ThumbnailBento({ projects, sobreDestaque, rodape }: { projects: ThumbnailProject[]; sobreDestaque?: ReactNode; rodape?: ReactNode }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState<ThumbnailProject | null>(null);
  const items = projects.filter((p) => p.imageUrl).slice(0, 4).map((p) => ({ ...p, imageUrl: (p.homeImageUrl ?? p.imageUrl)! }));
  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 print:grid-cols-3">
        {items.map((p, i) => (
          <li key={p.name} className={`${i === 0 ? "relative sm:col-span-2 lg:col-span-3 print:col-span-3" : i === 3 ? "sm:col-span-2 lg:col-span-1 print:col-span-1" : ""}`}>
            <button
              type="button"
              onClick={() => setOpen(p)}
              aria-label={`${t("Ampliar thumbnail de")} ${p.name}`}
              className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card text-left transition-colors duration-500 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <img
                src={p.imageUrl}
                alt={`Thumbnail — ${p.name}`}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className="aspect-video h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pb-3 pt-10">
                <span>
                  <span className="block text-[11px] font-medium uppercase tracking-wide text-white/70">{String(i + 1).padStart(2, "0")} · Thumbnail</span>
                  <span className={`block font-display font-bold text-white ${i === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>{p.name}</span>
                </span>
                <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </span>
            </button>
            {i === 0 && sobreDestaque}
          </li>
        ))}
      </ul>
      <div className={`mt-8 flex flex-col gap-8 print:hidden sm:flex-row sm:items-end ${rodape ? "sm:justify-between" : "items-center sm:justify-end"}`}>
        {rodape}
        <Button asChild size="lg" className="rounded-full px-7 py-6 text-base font-bold">
          <Link to="/thumbnails"><T text="Ver todas as thumbnails" /><ArrowUpRight /></Link>
        </Button>
      </div>
      <ThumbnailLightbox project={open} onClose={() => setOpen(null)} />
    </>
  );
}
