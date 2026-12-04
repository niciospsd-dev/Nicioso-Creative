import { T } from "@/components/language-provider";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Image } from "lucide-react";
import { AutoCarousel } from "@/components/auto-carousel";
import { logoProjects } from "@/lib/logo-projects";

export function LogoCarousel() {
  return (
    <AutoCarousel label="Projetos de Logo Design" items={logoProjects} basis="basis-[85%] sm:basis-[48%] lg:basis-[38%]" render={(project) => (
      <Link to="/logos/$slug" params={{ slug: project.slug }} aria-label={`Ver ${project.name}`} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-primary">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-border bg-card transition-colors duration-500 group-hover:border-primary/60">
          {project.imageUrl ? <img src={project.imageUrl} alt={project.name} className="h-full w-full object-contain p-8" /> : <><Image aria-hidden className="h-12 w-12 text-muted-foreground/40" strokeWidth={1} /><span className="absolute bottom-4 right-5 text-xs uppercase text-muted-foreground"><T text="Em breve" /></span></>}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3"><h3 className="font-display text-2xl font-bold group-hover:text-primary"><T text={project.name} /></h3><ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-primary" /></div>
      </Link>
    )} />
  );
}
