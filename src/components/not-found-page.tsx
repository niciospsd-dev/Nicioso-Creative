import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Footer, Navbar, Titulo, WHATSAPP_URL } from "@/components/portfolio";
import { T, useLanguage } from "@/components/language-provider";

/** Faixa de obra: o mesmo verde da faixa do topo do site, atravessada na diagonal. */
function FitaObra({ rotacao, reverso = false, escura = false }: { rotacao: number; reverso?: boolean; escura?: boolean }) {
  const { t } = useLanguage();
  const itens = Array.from({ length: 14 }, () => [t("Área em obras"), "404"]).flat();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-[-10%] top-1/2" style={{ transform: `translateY(-50%) rotate(${rotacao}deg)` }}>
      <div className={`overflow-hidden border-y py-3 ${escura ? "border-primary/40 bg-background" : "border-border bg-primary"}`}>
        <div className="marquee-track flex w-max whitespace-nowrap" style={{ animationDuration: "60s", animationDirection: reverso ? "reverse" : "normal" }}>
          {[0, 1].map((copia) => (
            <div key={copia} className="flex shrink-0 items-center gap-6 pr-6">
              {itens.map((item, i) => (
                <span key={i} className={`flex items-center gap-6 text-sm font-bold uppercase tracking-wider ${escura ? "text-primary" : "text-primary-foreground"}`}>
                  {item}
                  <span className={escura ? "text-primary/50" : "text-primary-foreground/60"}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Página 404 do site: "área em obras", com saídas para as partes que estão de pé. */
export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar logoHref="/" />
      <main>
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-32 sm:px-6 sm:pt-40">
          <p className="font-display text-[5.5rem] font-extrabold leading-[0.8] text-primary [font-stretch:75%] sm:text-[8rem]" aria-hidden>404</p>
          <Titulo as="h1" forte={t("Área em")} destaque={t("obras.")} className="mt-6 font-display text-5xl font-black tracking-tight sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            <T text="Essa página não existe ou mudou de endereço. O resto do site está de pé:" />
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/thumbnails" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0">
              <T text="Ver thumbnails" /><ArrowUpRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link to="/projetos" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-bold transition-colors hover:border-primary hover:text-primary">
              <T text="Projetos" />
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-bold transition-colors hover:border-primary hover:text-primary">
              <MessageCircle aria-hidden className="h-4 w-4" /><T text="Mande um salve!" />
            </a>
            <Link to="/" className="px-2 py-3 text-sm font-bold text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
              <T text="Voltar ao início" />
            </Link>
          </div>
        </section>
        {/* duas faixas de obra cruzadas */}
        <div className="relative h-52 overflow-hidden sm:h-64">
          <FitaObra rotacao={-4} escura reverso />
          <FitaObra rotacao={3} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
