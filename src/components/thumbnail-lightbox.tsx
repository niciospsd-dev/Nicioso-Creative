import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { T, useLanguage } from "@/components/language-provider";

export type LightboxItem = { name: string; imageUrl?: string | undefined; behanceUrl?: string | undefined };

/** Shows one thumbnail large, on-site; Behance stays available as a secondary link.
    With onPrev/onNext it also browses the list (buttons and arrow keys). */
export function ThumbnailLightbox({ project, onClose, onPrev, onNext, position }: {
  project: LightboxItem | null;
  onClose: () => void;
  onPrev?: (() => void) | undefined;
  onNext?: (() => void) | undefined;
  position?: string | undefined;
}) {
  const { t } = useLanguage();
  const navButton = "absolute top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-5xl border-border bg-background p-3 sm:p-4"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" && onPrev) { e.preventDefault(); onPrev(); }
          if (e.key === "ArrowRight" && onNext) { e.preventDefault(); onNext(); }
        }}
      >
        {project && (<>
          <DialogTitle className="sr-only">{project.name}</DialogTitle>
          <div className="relative">
            <img key={project.imageUrl} src={project.imageUrl} alt={`Thumbnail — ${project.name}`} className="aspect-video w-full object-contain" />
            {onPrev && <button type="button" onClick={onPrev} aria-label={t("Thumb anterior")} className={`${navButton} left-2`}><ChevronLeft className="h-5 w-5" /></button>}
            {onNext && <button type="button" onClick={onNext} aria-label={t("Próxima thumb")} className={`${navButton} right-2`}><ChevronRight className="h-5 w-5" /></button>}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 pt-2">
            <p className="font-display text-xl font-bold">{project.name}{position && <span className="ml-3 text-sm font-normal text-muted-foreground tabular-nums">{position}</span>}</p>
            {project.behanceUrl && <a href={project.behanceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-primary hover:underline"><T text="Ver no Behance" /><ArrowUpRight className="h-4 w-4" /></a>}
          </div>
        </>)}
      </DialogContent>
    </Dialog>
  );
}
