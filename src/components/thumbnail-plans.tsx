import { ArrowUpRight, Check, Clock, FlaskConical, HeartHandshake, PencilRuler } from "lucide-react";
import { Asterisk } from "@/components/asterisk";
import { T, useLanguage } from "@/components/language-provider";
import { WeightText, WHATSAPP_URL } from "@/components/portfolio";
import { PLAN_TERMS, SINGLE_THUMBNAIL, THUMBNAIL_PLANS, type ThumbnailPlan } from "@/lib/thumbnail-plans";

const TERM_ICONS = { ajuste: PencilRuler, prazo: Clock, fidelidade: HeartHandshake, ab: FlaskConical } as const;

const whatsapp = (message: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

/** Fechamento da página: três planos mensais em colunas, a avulsa em faixa menor e o "Como funciona". */
export function ThumbnailPlans() {
  const { t } = useLanguage();
  return (
    <section className="border-t border-border" aria-labelledby="planos-title">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <h2 id="planos-title" className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl"><WeightText text="Escolha sua thumb" /></h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground"><T text="Planos mensais para canais que publicam com frequência. Sem fidelidade." /></p>

        <PlanCards plans={THUMBNAIL_PLANS} />

        <SingleThumbOffer />

        <PlanTerms />
      </div>
    </section>
  );
}

/** Os três cards de plano (usados também na proposta comercial, com os planos de cada cliente). */
export function PlanCards({ plans }: { plans: ThumbnailPlan[] }) {
  const { t } = useLanguage();
  return (
    <ul className="mt-14 grid gap-5 lg:grid-cols-3 print:grid-cols-3">
      {plans.map((plan) => {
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
            {plan.fullPrice && <p className={`text-sm text-muted-foreground ${featured ? "mt-7" : "mt-6"}`}>Valor cheio <s>{plan.fullPrice}</s></p>}
            <p className={`flex items-baseline gap-1.5 ${plan.fullPrice ? "mt-1" : featured ? "mt-7" : "mt-6"}`}>
              <span className="font-display text-5xl font-extrabold tracking-tight">{plan.price}</span>
              {(plan.unit ?? "/mês") && <span className="text-muted-foreground"><T text={plan.unit ?? "/mês"} /></span>}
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
              <T text={plan.cta ?? "Quero este plano"} /><ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** "Como funciona": combinados que valem para todos os planos. */
export function PlanTerms() {
  return (
    <div className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-4xl leading-none tracking-tight sm:text-5xl"><WeightText text="Como funciona" /></h3>
        <p className="max-w-sm text-sm text-muted-foreground"><T text="Combinados simples, para a gente focar no que importa: a sua thumb." /></p>
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4">
        {PLAN_TERMS.map((term) => {
          const Icon = TERM_ICONS[term.icon];
          return (
            <li key={term.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <span aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 text-primary/[0.07] transition-transform duration-700 group-hover:rotate-45 motion-reduce:transition-none">
                <Asterisk className="h-full w-full" />
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none">
                <Icon className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <p className="mt-5 font-display text-xl font-bold"><T text={term.title} /></p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground"><T text={term.text} /></p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Faixa da thumbnail avulsa, abaixo dos planos. */
export function SingleThumbOffer() {
  const { t } = useLanguage();
  return (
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
  );
}
