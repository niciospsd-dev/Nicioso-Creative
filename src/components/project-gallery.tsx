import { T } from "@/components/language-provider";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AutoCarousel } from "@/components/auto-carousel";

export type ProjectPreview = {
  name: string;
  imageUrl?: string;
  behanceUrl?: string;
};

type GalleryProps = {
  projects: ProjectPreview[];
  category: string;
  /** When given, the image opens on-site (e.g. a lightbox) instead of linking out. */
  onOpen?: (index: number) => void;
};

/** Continuous, draggable carousel of project cards. */
export function ProjectGallery({ projects, category, onOpen }: GalleryProps) {
  return (
    <AutoCarousel label={`Projetos de ${category}`} items={projects} render={(project, index) => (
      <ProjectCard project={project} index={index} category={category} onOpen={onOpen} />
    )} />
  );
}

/** Static grid of the same project cards, for sections that should hold still. */
export function ProjectGrid({ projects, category, onOpen }: GalleryProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={`${project.name}-${index}`} className="min-w-0">
          <ProjectCard project={project} index={index} category={category} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, index, category, onOpen }: { project: ProjectPreview; index: number; category: string; onOpen?: ((index: number) => void) | undefined }) {
  return (
    <article className="group min-w-0">
      {onOpen && project.imageUrl ? (
        <button type="button" onClick={() => onOpen(index)} aria-label={`Ampliar ${project.name}`} className="block w-full cursor-zoom-in text-left">
          <ProjectImage project={project} index={index} />
        </button>
      ) : project.behanceUrl ? (
        <a href={project.behanceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${project.name} no Behance`}>
          <ProjectImage project={project} index={index} />
        </a>
      ) : <ProjectImage project={project} index={index} />}
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase text-muted-foreground">{category}</p>
          <h3 className="mt-1 font-display text-2xl font-bold"><T text={project.name} /></h3>
        </div>
        {project.behanceUrl ? (
          <Button asChild variant="ghost" size="icon">
            <a href={project.behanceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${project.name} no Behance`} title="Abrir no Behance"><ArrowUpRight /></a>
          </Button>
        ) : (
          <Button variant="ghost" size="icon" disabled aria-label="Behance em breve" title="Behance em breve"><ArrowUpRight /></Button>
        )}
      </div>
    </article>
  );
}

function ProjectImage({ project, index }: { project: ProjectPreview; index: number }) {
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-border bg-card transition-colors duration-500 group-hover:border-primary/60">
      {project.imageUrl ? (
        <img src={project.imageUrl} alt={project.name} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <>
          <span className="absolute left-5 top-4 text-xs font-medium text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
          <ImageIcon className="h-12 w-12 text-muted-foreground/40" strokeWidth={1} aria-hidden />
          <span className="absolute bottom-4 right-5 text-xs uppercase text-muted-foreground"><T text="Em breve" /></span>
        </>
      )}
    </div>
  );
}
