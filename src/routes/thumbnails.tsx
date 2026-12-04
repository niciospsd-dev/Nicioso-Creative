import { T, useLanguage } from "@/components/language-provider";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Footer, HandmadeBadge, Navbar } from "@/components/portfolio";
import { ThumbnailGrid } from "@/components/thumbnail-grid";
import { publishedThumbs } from "@/lib/thumbnail-gallery";
import { ThumbnailPlans } from "@/components/thumbnail-plans";
import { FeaturedVideo, FeedPreview, ViewsHighlight } from "@/components/thumbnail-sections";
import { Stat, statsLabel } from "@/components/views-counter";
import { compactLikes, compactViews, THUMBNAIL_STATS } from "@/lib/thumbnail-stats";

export const Route = createFileRoute("/thumbnails")({
  // ?criador=Jovirone abre a galeria já filtrada (links dos rostos em "Quem confia").
  validateSearch: (search: Record<string, unknown>): { criador?: string } =>
    typeof search["criador"] === "string" && search["criador"] ? { criador: search["criador"] } : {},
  head: () => ({ meta: [
    { title: "Thumbnails | Nicioso" },
    { name: "description", content: "Thumbnails com personalidade para streamers e criadores que levam seu conteúdo a sério." },
    { property: "og:title", content: "Thumbnails — Nicioso" },
    { property: "og:description", content: "O vídeo ainda nem começou. A primeira impressão, sim." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ThumbnailsPage,
});

function ThumbnailsPage() {
  const { t, language } = useLanguage();
  const { criador } = Route.useSearch();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="pt-28">
        <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /><T text="Portfólio" /></Link>
        <header className="reveal reveal-in mt-10 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Thumbnails</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {language === "en" ? <>The video hasn't even started. <em className="text-primary">The first impression has.</em></> : <>O vídeo ainda nem começou. <em className="text-primary">A primeira impressão, sim.</em></>}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"><T text="Thumbnails com personalidade para streamers e criadores que levam seu conteúdo a sério." /></p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex flex-wrap items-end gap-x-10 gap-y-4" role="img" aria-label={statsLabel(t, language)}>
              <Stat value={compactViews(THUMBNAIL_STATS.views, language)} label="Visualizações" size="text-5xl sm:text-6xl" />
              <Stat value={compactLikes(THUMBNAIL_STATS.likes)} label="Curtidas" size="text-5xl sm:text-6xl" />
              <Stat value={String(THUMBNAIL_STATS.videos)} label="Vídeos" size="text-5xl sm:text-6xl" />
            </div>
            <HandmadeBadge />
          </div>
        </header>
        <section id="galeria" aria-label="Galeria" className="mt-14 scroll-mt-24">
          <ThumbnailGrid initialCreator={criador} />
        </section>
        </div>
        <FeedPreview pool={publishedThumbs().map((t) => ({ name: t.creator, imageUrl: t.imageUrl }))} />
        <FeaturedVideo />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <ViewsHighlight />
        </div>
        <ThumbnailPlans />
      </main>
      <Footer />
    </div>
  );
}
