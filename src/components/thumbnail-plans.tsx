import { ArrowUpRight, Check } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";
import { WeightText, WHATSAPP_URL } from "@/components/portfolio";
import { PLAN_TERMS, SINGLE_THUMBNAIL, THUMBNAIL_PLANS } from "@/lib/thumbnail-plans";

const whatsapp = (message: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

/** Fechamento da página: três planos mensais em colunas, a avulsa em faixa menor e o "Como funciona". */
export function ThumbnailPlans() {
  const { t } = useLanguage();
  return (
    <section className="border-t border-border" aria-labelledby="planos-title">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary"><T text="Planos" /></p>
        <h2 id="planos-title" className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text="Escolha sua thumb" /></h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground"><T text="Planos mensais para canais que publicam com frequência. Sem fidelidade." /></p>

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {THUMBNAIL_PLANS.map((plan) => {
            const featured = !!plan.highlight;
            return (
              <li
                key={plan.id}
                className={`group relative flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${featured ? "border-primary bg-primary/10 shadow-[0_0_60px_-20px] shadow-primary/50" : "border-border bg-card/60 hover:border-primary/60"}`}
              >
                {featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground"><T text={plan.tagline} /></span>
                )}
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide"><T text={plan.name} /></h3>
                {!featured && <p className="mt-1 text-sm font-medium text-muted-foreground"><T text={plan.tagline} /></p>}
                <p className={`flex items-baseline gap-1.5 ${featured ? "mt-7" : "mt-6"}`}>
                  <span className="font-display text-5xl font-extrabold tracking-tight">{plan.price}</span>
                  <span className="text-muted-foreground"><T text="/mês" /></span>
                </p>
                <p className="mt-2 min-h-[2.5rem] text-sm text-muted-foreground"><T text={plan.priceNote} /></p>
                <div className="mt-6 flex-1 border-t border-border pt-6">
                  {plan.includes && <p className="mb-4 text-sm font-bold text-primary"><T text={plan.includes} /></p>}
                  <ul className="space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm leading-snug"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><T text={f} /></li>
                    ))}
                  </ul>
                </div>
                <a
                  href={whatsapp(t(plan.whatsappMessage))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition-colors ${featured ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border hover:border-primary hover:bg-primary hover:text-primary-foreground"}`}
                >
                  <T text="Quero este plano" /><ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-border bg-card/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-lg font-bold"><T text="Thumbnail avulsa" /></span>
            <span className="font-display text-2xl font-extrabold">{SINGLE_THUMBNAIL.price}</span>
            <span className="text-sm text-muted-foreground"><T text="Para um vídeo específico, sem plano." /></span>
          </p>
          <a
            href={whatsapp(t(SINGLE_THUMBNAIL.whatsappMessage))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start whitespace-nowrap text-sm font-bold text-primary hover:underline sm:self-auto"
          >
            <T text="Pedir uma thumb" /><ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold sm:text-3xl"><T text="Como funciona" /></h3>
          <dl className="mt-6 grid gap-x-10 gap-y-6 border-t border-border pt-6 sm:grid-cols-2">
            {PLAN_TERMS.map((term) => (
              <div key={term.title}>
                <dt className="font-bold"><T text={term.title} /></dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground"><T text={term.text} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
