import { ArrowUpRight, Check } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import { WeightText, WHATSAPP_URL } from "@/components/portfolio";
import { THUMBNAIL_PLANS } from "@/lib/thumbnail-plans";

/** Fechamento da página: três planos diretos, cada um abrindo o WhatsApp com a mensagem do plano. */
export function ThumbnailPlans() {
  const { t } = useLanguage();
  return (
    <section className="border-t border-border" aria-labelledby="planos-title">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary"><T text="Planos" /></p>
        <h2 id="planos-title" className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text="Escolha sua thumb" /></h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground"><T text="Do vídeo único à parceria mensal. Orçamentos sem compromisso pelo WhatsApp." /></p>
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {THUMBNAIL_PLANS.map((plan) => {
            const featured = !!plan.highlight;
            return (
              <li
                key={plan.id}
                className={`group relative flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${featured ? "border-primary bg-primary/10 shadow-[0_0_60px_-20px] shadow-primary/50" : "border-border bg-card/60 hover:border-primary/60"}`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground"><T text={plan.highlight} /></span>
                )}
                <h3 className="font-display text-3xl font-bold"><T text={plan.name} /></h3>
                <p className="mt-2 text-muted-foreground"><T text={plan.description} /></p>
                <p className="mt-6 font-display text-4xl font-extrabold tracking-tight">{plan.price ?? t("Sob consulta")}</p>
                {plan.priceNote && <p className="mt-1 text-sm text-muted-foreground"><T text={plan.priceNote} /></p>}
                <ul className="mt-6 space-y-3 border-t border-border pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><T text={f} /></li>
                  ))}
                </ul>
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(t(plan.whatsappMessage))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition-colors ${featured ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border hover:border-primary hover:bg-primary hover:text-primary-foreground"}`}
                >
                  <T text="Pedir orçamento" /><ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
