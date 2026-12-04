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
      { title: "Nicioso — Design Gráfico & Direção de Arte" },
      {
        name: "description",
        content:
          "Portfólio de Vinicios “Nicioso”: logo design, branding, social media e thumbnails para esportes e eSports. Seu próximo projeto começa aqui.",
      },
      { property: "og:title", content: "Nicioso — Design Gráfico & Direção de Arte" },
      {
        property: "og:description",
        content:
          "Logo design, branding, social media e thumbnails para esportes e eSports. Seu próximo projeto começa aqui.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
