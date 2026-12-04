import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import type { Project } from "@/lib/projects";

/** Capa quadrada em P&B que ganha cor no hover (em telas de toque, já aparece colorida). */
/** Capa quadrada em P&B; no hover ganha cor, escurece e revela título e ano/categoria.
    Em telas de toque (sem hover), a capa já aparece colorida e com o título visível. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage();
  const meta = project.year ?? t(project.category);
  const body = (
    <div className={`project-cover relative aspect-square overflow-hidden rounded-xl border border-border bg-card ${project.inProduction ? "" : "transition-colors duration-500 group-hover:border-primary/60"}`}>
      <img
        src={project.cover}
        alt=""
        loading={index < 6 ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full ${project.inProduction ? "object-contain p-[24%] opacity-40" : "object-cover"}`}
      />
      <div className="project-info pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-black/80 via-black/45 to-black/70 p-5 sm:p-6">
        <div>
          <p className="font-display text-xl font-bold leading-tight text-white sm:text-3xl"><T text={project.title} /></p>
          <p className="mt-2 text-xs font-bold text-white/80 sm:text-sm">{meta}</p>
        </div>
        {!project.inProduction && (
          <span aria-hidden className="flex h-9 w-9 items-center justify-center self-end rounded-full bg-primary text-primary-foreground"><ArrowUpRight className="h-4 w-4" /></span>
        )}
      </div>
      {project.inProduction && (
        <span className="project-soon absolute inset-x-0 bottom-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:text-[11px]"><T text="Em produção" /></span>
      )}
    </div>
  );
  // Telas de toque: sem hover, o nome fica discreto abaixo da capa.
  const caption = (
    <p className="project-caption mt-2.5 text-sm font-bold leading-snug">
      <T text={project.title} />
      <span className="block text-xs font-medium text-muted-foreground">{meta}</span>
    </p>
  );
  const label = `${t(project.title)} · ${meta}`;
  const cls = "group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
  if (project.inProduction) return <div className="group" role="img" aria-label={`${label} · ${t("Em produção")}`}>{body}{caption}</div>;
  if (project.href) return <Link to={project.href} aria-label={label} className={cls}>{body}{caption}</Link>;
  return <Link to="/projetos/$slug" params={{ slug: project.slug }} aria-label={label} className={cls}>{body}{caption}</Link>;
}

export function ProjectCardGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
      {projects.map((p, i) => (
        <li key={p.slug} className="min-w-0"><ProjectCard project={p} index={i} /></li>
      ))}
    </ul>
  );
}
