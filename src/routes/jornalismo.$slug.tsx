import { T, useLanguage } from "@/components/language-provider";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Footer, Navbar } from "@/components/portfolio";
import { findArticle } from "@/lib/articles";
import { ARTICLES_EN } from "@/lib/articles-en";

export const Route = createFileRoute("/jornalismo/$slug")({
  loader: ({ params }) => {
    const article = findArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    const title = a ? `${a.title} — Nicioso` : "Texto não encontrado — Nicioso";
    return {
      meta: [
        { title },
        { name: "description", content: a?.summary ?? "Texto jornalístico de Nicioso." },
        { property: "og:title", content: title },
        { property: "og:description", content: a?.summary ?? "Texto jornalístico de Nicioso." },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(a ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background px-4 pt-32 text-center text-foreground">
      <p className="font-display text-3xl font-bold"><T text="Texto não encontrado" /></p>
      <Link to="/jornalismo" className="mt-6 inline-block text-primary underline"><T text="Ver todos os textos" /></Link>
    </div>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { language } = useLanguage();
  const { article } = Route.useLoaderData();
  const en = language === "en" ? ARTICLES_EN[article.slug] : undefined;
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
        <Link to="/jornalismo" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> N.<em>ot</em>.icioso
        </Link>
        <header className="mt-8 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary"><T text={article.tag} /></span>
          <h1 className="font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl"><T text={article.title} /></h1>
          <p className="text-lg leading-snug text-muted-foreground sm:text-xl"><T text={article.summary} /></p>
          <p className="border-t border-border pt-4 text-sm text-muted-foreground"> <T text="Por" /> <strong className="text-foreground">{article.author}</strong> · {article.readTime} ·{" "}
            {new Date(article.date + "T12:00:00").toLocaleDateString(language === "pt" ? "pt-BR" : "en-US")}
            {article.outlet ? ` · ${article.outlet}` : ""}
            {en && <> · <a href="#traducao" className="text-primary hover:underline">Automatic translation*</a></>}
          </p>
        </header>
        <figure className="art-fig mb-11 mt-9">
          <img src={article.coverUrl} alt={en?.coverAlt ?? article.coverAlt} />
          {(en?.coverCaption ?? article.coverCaption) && <figcaption>{en?.coverCaption ?? article.coverCaption}</figcaption>}
        </figure>
        {en ? (
          <p id="traducao" className="mb-10 scroll-mt-28 border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">*</strong> This text was automatically translated from the original Portuguese. Quotes and expressions may lose part of their original meaning in translation. To read the original, switch the site to <strong className="text-foreground">PT</strong>.
          </p>
        ) : (
          language === "en" && <p className="mb-8 border-l-2 border-primary pl-4 text-sm text-muted-foreground">Original reporting below is in Portuguese.</p>
        )}
        <div key={en ? "en" : "pt"} lang={en ? "en" : "pt-BR"} className="art-body" dangerouslySetInnerHTML={{ __html: en?.bodyHtml ?? article.bodyHtml }} />
      </main>
      <Footer />
    </div>
  );
}
