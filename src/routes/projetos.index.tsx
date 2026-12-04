import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import { Footer, Navbar, WeightText } from "@/components/portfolio";
import { ProjectCardGrid } from "@/components/project-cards";
import { PROJECT_CATEGORIES, projects } from "@/lib/projects";

export const Route = createFileRoute("/projetos/")({
  head: () => ({ meta: [
    { title: "Projetos | Nicioso" },
    { name: "description", content: "Projetos de Nicioso: thumbnails, direção de arte, logos e social media esportivo." },
    { property: "og:title", content: "Projetos — Nicioso" },
    { property: "og:type", content: "website" },
  ] }),
  component: ProjectsPage,
});

const ALL = "__all__";

function ProjectsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>(ALL);
  const list = filter === ALL ? projects : projects.filter((p) => p.category === filter);
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /><T text="Portfólio" /></Link>
        <header className="mt-10 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary"><T text="Projetos" /></p>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text="Todos os projetos" /></h1>
        </header>
        <div role="group" aria-label={t("Filtrar por categoria")} className="mb-10 mt-10 flex flex-wrap gap-2">
          <button type="button" aria-pressed={filter === ALL} onClick={() => setFilter(ALL)} className={chip(filter === ALL)}><T text="Todos" /></button>
          {PROJECT_CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={chip(filter === c)}><T text={c} /></button>
          ))}
        </div>
        <ProjectCardGrid projects={list} />
      </main>
      <Footer />
    </div>
  );
}
