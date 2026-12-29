import { createFileRoute } from "@tanstack/react-router";

import {
  AboutSection,
  ClientsSection,
  ContactSection,
  Footer,
  Hero,
  ProjectsSection,
  Navbar,
  StatsMarquee,
  ThumbnailsSection,
  useRevealOnScroll,
} from "@/components/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nicioso · Designer Gráfico e Jornalista" },
      {
        name: "description",
        content:
          "Portfólio de Vinicios “Nicioso”: logo design, branding, social media e thumbnails para esportes e eSports. Seu próximo projeto começa aqui.",
      },
      { property: "og:title", content: "Nicioso · Designer Gráfico e Jornalista" },
      {
        property: "og:description",
        content:
          "Logo design, branding, social media e thumbnails para esportes e eSports. Seu próximo projeto começa aqui.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      // Imagem de compartilhamento (WhatsApp, LinkedIn, Instagram...): o topo da home, 1200×630.
      { property: "og:image", content: "https://nicioso.com/og/nicioso.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Nicioso · Design que conta histórias" },
      { name: "twitter:image", content: "https://nicioso.com/og/nicioso.jpg" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  useRevealOnScroll();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Navbar />
      <main>
        <Hero />
        <StatsMarquee />
        <ThumbnailsSection />
        <ProjectsSection />
        <ClientsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
