import { T } from "@/components/language-provider";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Image } from "lucide-react";
import { Footer, Navbar } from "@/components/portfolio";
import { findLogoProject } from "@/lib/logo-projects";

export const Route = createFileRoute("/logos/$slug")({
  loader: ({ params }) => {
    const project = findLogoProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const title = project ? `${project.name} — Logo Design | Nicioso` : "Projeto indisponível — Nicioso";
    const description = project?.summary ?? "Projeto de identidade visual de Nicioso. Imagens e história em breve.";
    return { meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
      ...(!project || !project.summary ? [{ name: "robots", content: "noindex" }] : []),
      ...(project?.imageUrl?.startsWith("https://") ? [{ property: "og:image", content: project.imageUrl }, { name: "twitter:image", content: project.imageUrl }] : []),
    ] };
  },
  notFoundComponent: () => <main className="min-h-screen px-4 pt-32 text-center"><h1 className="font-display text-3xl font-bold"><T text="Projeto não encontrado" /></h1><Link to="/" hash="trabalhos" className="mt-6 inline-block text-primary underline"><T text="Voltar aos trabalhos" /></Link></main>,
  component: LogoProjectPage,
});

function LogoProjectPage() {
  const { project } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <Link to="/" hash="trabalhos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" />Logo Design</Link>
        <p className="mt-10 text-xs font-bold uppercase text-primary"><T text="Identidade visual" /></p>
        <h1 className="mt-3 font-display text-4xl font-black sm:text-6xl"><T text={project.name} /></h1>
        <div className="mt-8 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-lg border border-border bg-card">
          {project.imageUrl ? <img src={project.imageUrl} alt={project.name} className="h-full w-full object-contain p-6" /> : <Image aria-hidden className="h-16 w-16 text-muted-foreground/40" strokeWidth={1} />}
        </div>
        <div className="mt-10 max-w-2xl"><h2 className="font-display text-3xl font-bold"><T text="A história" /> <em><T text="da marca" /></em></h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground"><T text={project.summary ?? "Imagens e história deste projeto em breve."} /></p></div>
      </main>
      <Footer />
    </div>
  );
}