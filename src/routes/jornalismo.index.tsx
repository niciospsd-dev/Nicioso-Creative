import { T, useLanguage } from "@/components/language-provider";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Newspaper } from "lucide-react";

import { Footer, Navbar } from "@/components/portfolio";
import { NoticiosoTitle } from "@/components/noticioso-title";
import { Button } from "@/components/ui/button";
import { articles } from "@/lib/articles";
import { ARTICLES_EN } from "@/lib/articles-en";

export const Route = createFileRoute("/jornalismo/")({
  head: () => ({
    meta: [
      { title: "N.ot.icioso — Jornalismo de Nicioso" },
      { name: "description", content: "Reportagens e textos jornalísticos de Vinicios “Nicioso”, jornalista formado pela UnB." },
      { property: "og:title", content: "N.ot.icioso — Jornalismo de Nicioso" },
      { property: "og:description", content: "Reportagens e textos jornalísticos de Vinicios “Nicioso”." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: JournalismPage,
});

function JournalismPage() {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Navbar />
      <main className="pb-20 pt-16">
        <section className="noticioso-intro grain relative overflow-hidden border-b border-border px-4 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center py-16 text-center sm:py-20 lg:py-24">
            <p className="noticioso-enter mb-6 flex items-center gap-3 text-xs font-bold uppercase text-primary">
              <span className="h-px w-8 bg-primary/50" aria-hidden="true" /> <T text="Jornalismo por Vinicios" /> <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
            </p>
            <div className="noticioso-enter noticioso-enter-title w-full">
        <NoticiosoTitle />
            </div>
            <p className="noticioso-enter noticioso-enter-copy mt-6 font-serif text-3xl italic sm:text-4xl"> <T text="Antes da imagem," /> <span className="text-primary"><T text="o texto." /></span>
            </p>
        <p className="noticioso-enter noticioso-enter-copy mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"> <T text="Reportagens e textos que escrevi como jornalista." /> </p>
            <Button asChild variant="ghost" className="noticioso-enter noticioso-enter-copy mt-8 gap-3 text-muted-foreground hover:bg-primary/10 hover:text-primary">
              <a href="#reportagens"><T text="Ler reportagens" /><ArrowDown className="noticioso-scroll-arrow h-4 w-4" /></a>
            </Button>
          </div>
        </section>
        <section id="reportagens" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-10 sm:px-6 sm:pt-14">
        {articles.length === 0 ? (
          <div className="mt-14 flex flex-col items-center rounded-lg border border-dashed border-border bg-card/40 px-6 py-16 text-center">
            <Newspaper className="h-10 w-10 text-primary/60" strokeWidth={1.25} />
            <p className="mt-4 font-display text-2xl font-bold"><T text="Textos em breve" /></p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground"><T text="As reportagens serão publicadas aqui em breve." /></p>
          </div>
        ) : (
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link to="/jornalismo/$slug" params={{ slug: a.slug }} className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary">
                  <div className="aspect-video overflow-hidden"><img src={a.coverUrl} alt={(language === "en" && ARTICLES_EN[a.slug]?.coverAlt) || a.coverAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary"><T text={a.tag} /></span>
                    <h2 className="font-display text-2xl font-black leading-tight transition-colors group-hover:text-primary"><T text={a.title} /></h2>
                    <p className="text-sm text-muted-foreground"><T text={a.summary} /></p>
                    <p className="mt-auto flex items-center justify-between pt-3 text-xs text-muted-foreground">
                      <span>{a.readTime} · {new Date(a.date + "T12:00:00").toLocaleDateString(language === "pt" ? "pt-BR" : "en-US")}</span>
                      <ArrowUpRight className="h-4 w-4 text-primary" />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
