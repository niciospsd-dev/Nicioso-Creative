import { Fragment, useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Clock, Play, Sparkles, Check, Compass, Instagram, Layers, Lock, Mail, MessageCircle, Palette, PenTool, TrendingUp } from "lucide-react";
import logoAsset from "@/assets/nicioso-logo.png.asset.json";
import { Asterisk } from "@/components/asterisk";
import { FixedLanguage } from "@/components/language-provider";
import { AboutSection, Footer, Hero, HeroFloaters, Navbar, StatsMarquee, useRevealOnScroll, WeightText } from "@/components/portfolio";
import { ThumbnailLightbox } from "@/components/thumbnail-lightbox";
import { Stat } from "@/components/views-counter";
import { publishedThumbs } from "@/lib/thumbnail-gallery";
import { compactLikes, compactViews, THUMBNAIL_STATS } from "@/lib/thumbnail-stats";
import { PlanCards, PlanTerms, SingleThumbOffer } from "@/components/thumbnail-plans";
import { Button } from "@/components/ui/button";
import { THUMBNAIL_PLANS, type ThumbnailPlan } from "@/lib/thumbnail-plans";
import {
  abrirComSenha,
  brl,
  CASES_PADRAO,
  CITACAO,
  CONTATO,
  ETAPAS,
  expirou,
  OBJETIVO,
  paragrafos,
  SLUG_VALIDO,
  thumbUrl,
  trechos,
  VANTAGENS,
  type ArquivoProposta,
  type Case,
  type DadosProposta,
  type Plano,
} from "@/lib/propostas";

/*
 * Proposta comercial em link não listado. Nenhum link do site aponta para cá, e os dados vêm de
 * /p-dados/<slug>.json (gerado de /propostas). O .htaccess serve /_shell.html nestes endereços.
 * Visual: as mesmas peças do site (menu, topo, faixa, trajetória, thumbs, planos e rodapé), só com
 * o conteúdo da proposta. Sempre em português.
 */
export const Route = createFileRoute("/p/$slug")({
  ssr: false,
  loader: async ({ params }) => {
    if (!SLUG_VALIDO.test(params.slug)) throw notFound();
    const res = await fetch(`/p-dados/${params.slug}.json`, { cache: "no-cache" });
    if (!res.ok || !(res.headers.get("content-type") ?? "").includes("json")) throw notFound();
    const arquivo = (await res.json()) as ArquivoProposta;
    if (arquivo.slug !== params.slug) throw notFound();
    return arquivo;
  },
  head: () => ({ meta: [{ title: "Proposta Comercial | Nicioso" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: PropostaPage,
});

function PropostaPage() {
  const arquivo = Route.useLoaderData();
  const [dados, setDados] = useState<DadosProposta | null>(arquivo.protegida ? null : arquivo.dados ?? null);
  const vencida = !!arquivo.expirada || expirou(arquivo.validade);

  if (vencida || (!arquivo.protegida && !dados)) return <Tela><Expirada /></Tela>;
  if (!dados) return arquivo.protegida && arquivo.cifra ? <Tela><Senha slug={arquivo.slug} cifra={arquivo.cifra} onAbrir={setDados} /></Tela> : <Tela><Expirada /></Tela>;
  return <FixedLanguage language="pt"><Proposta dados={dados} validade={arquivo.validade} /></FixedLanguage>;
}

/* ----------------------------------------------------------------- peças comuns */

/** Texto com **negrito** e *itálico* (o itálico usa a serifada do site, em verde). */
function Rico({ md }: { md: string }) {
  return (
    <>
      {trechos(md).map((t, i) =>
        t.italico ? <em key={i} className="serif-accent text-primary">{t.texto}</em> : t.negrito ? <strong key={i} className="font-bold text-foreground">{t.texto}</strong> : <Fragment key={i}>{t.texto}</Fragment>,
      )}
    </>
  );
}





function Logo({ className = "" }: { className?: string }) {
  return <img src={logoAsset.url} alt="nicioso." className={className} />;
}

/** Tela simples (senha / expirada). */
function Tela({ children }: { children: ReactNode }) {
  return (
    <main className="grain relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-16 text-foreground">
      <HeroFloaters layer="back" />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card/80 p-8 text-center backdrop-blur-md sm:p-12">{children}</div>
    </main>
  );
}

function Expirada() {
  return (
    <>
      <Logo className="mx-auto h-7 w-auto" />
      <Titulo as="h1" className="mt-8 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl" forte="Esta proposta" destaque="expirou" />
      <p className="mt-4 text-lg text-muted-foreground">Fale comigo para uma nova.</p>
      <div className="mt-8 flex flex-col gap-3">
        <a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground transition-colors hover:bg-primary/90"><MessageCircle className="h-5 w-5" aria-hidden />WhatsApp</a>
        <a href={`mailto:${CONTATO.email}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 font-bold transition-colors hover:border-primary hover:text-primary"><Mail className="h-5 w-5" aria-hidden />{CONTATO.email}</a>
        <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 font-bold transition-colors hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" aria-hidden />Instagram</a>
      </div>
    </>
  );
}

const lembrar = {
  ler: (slug: string) => { try { return sessionStorage.getItem(`proposta:${slug}`) ?? ""; } catch { return ""; } },
  gravar: (slug: string, senha: string) => { try { sessionStorage.setItem(`proposta:${slug}`, senha); } catch { /* sem armazenamento */ } },
};

function Senha({ slug, cifra, onAbrir }: { slug: string; cifra: NonNullable<Extract<ArquivoProposta, { protegida: true }>["cifra"]>; onAbrir: (d: DadosProposta) => void }) {
  const [senha, setSenha] = useState("");
  const [estado, setEstado] = useState<"livre" | "abrindo" | "erro">("livre");

  // Mesma aba: não pede a senha de novo ao recarregar.
  useEffect(() => {
    const salva = lembrar.ler(slug);
    if (salva) abrirComSenha(cifra, salva).then(onAbrir).catch(() => undefined);
  }, [slug, cifra, onAbrir]);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    setEstado("abrindo");
    try {
      const dados = await abrirComSenha(cifra, senha.trim());
      lembrar.gravar(slug, senha.trim());
      onAbrir(dados);
    } catch {
      setEstado("erro");
    }
  };

  return (
    <>
      <Logo className="mx-auto h-7 w-auto" />
      <span className="mx-auto mt-8 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Lock className="h-6 w-6" aria-hidden /></span>
      <Titulo as="h1" className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl" forte="Proposta" destaque="protegida" />
      <p className="mt-3 text-muted-foreground">Digite a senha que você recebeu junto com o link.</p>
      <form onSubmit={enviar} className="mt-8 flex flex-col gap-3 text-left">
        <label htmlFor="senha" className="text-sm font-bold">Senha</label>
        <input
          id="senha"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={senha}
          onChange={(e) => { setSenha(e.target.value); setEstado("livre"); }}
          aria-invalid={estado === "erro"}
          aria-describedby={estado === "erro" ? "senha-erro" : undefined}
          className="w-full rounded-lg border border-input bg-card px-4 py-3 text-lg text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
        />
        {estado === "erro" && <p id="senha-erro" role="alert" className="text-sm font-bold text-destructive">Senha incorreta. Confira e tente de novo.</p>}
        <button type="submit" disabled={!senha.trim() || estado === "abrindo"} className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60">
          {estado === "abrindo" ? "Abrindo…" : "Abrir proposta"}
        </button>
      </form>
    </>
  );
}

/* ----------------------------------------------------------------- a proposta */

/** Título da aba: o nome do cliente; quando a pessoa troca de aba, alterna duas mensagens chamando de volta. */
function useAbaDaProposta(apelido: string) {
  useEffect(() => {
    const normal = `Proposta para ${apelido} · Nicioso`;
    const fora = [`👀 ${apelido}, volta aqui!`, "Sua proposta está esperando ✱"];
    let timer = 0;
    let i = 0;
    document.title = normal;
    const trocar = () => {
      window.clearInterval(timer);
      if (document.hidden) {
        i = 0;
        document.title = fora[0]!;
        timer = window.setInterval(() => { i = (i + 1) % fora.length; document.title = fora[i]!; }, 2000);
      } else {
        document.title = normal;
      }
    };
    document.addEventListener("visibilitychange", trocar);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", trocar);
    };
  }, [apelido]);
}

/** Título no padrão do site: parte forte com o peso que reage ao cursor + destaque em serifada itálica verde. */
function Titulo({ forte, destaque, className = "font-display text-4xl font-black tracking-tight sm:text-5xl", corDestaque = "text-primary", as: Tag = "h2" }: { forte: string; destaque?: string; className?: string; corDestaque?: string; as?: "h1" | "h2" | "h3" }) {
  return (
    <Tag className={className}>
      <WeightText text={forte} heavy />
      {destaque && <> <em className={`serif-accent ${corDestaque}`}>{destaque}</em></>}
    </Tag>
  );
}

/** "R$ 190" (sem centavos quando o valor é redondo), como na página de thumbs. */
const reais = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: Number.isInteger(v) ? 0 : 2 });

const dataBR = (iso: string) => iso.split("-").reverse().join("/");

/** Converte os planos da proposta para o formato dos cards da página de thumbs. */
function paraCards(planos: Plano[]): ThumbnailPlan[] {
  const algumDestaque = planos.some((p) => p.destaque);
  return planos.map((p, i) => {
    const destaque = algumDestaque ? !!p.destaque : planos.length === 3 && i === 1;
    return {
      id: p.nome.toLowerCase(),
      name: p.nome,
      tagline: p.tagline ?? (destaque ? "Mais popular" : ""),
      price: reais(p.preco),
      priceNote: p.nota ?? (p.descontoAVista ? `À vista com ${brl(p.descontoAVista)} de desconto` : ""),
      ...(p.inclui ? { includes: p.inclui } : {}),
      features: p.itens,
      highlight: destaque,
      whatsappMessage: `Olá, Nicioso! Quero fechar o plano ${p.nome} da proposta.`,
    };
  });
}

const INDICADO = "Indicado para você";

/** Marca o plano indicado para o cliente (borda verde e etiqueta); sem indicação, fica o destaque padrão. */
function indicar(planos: ThumbnailPlan[], id: string | undefined): ThumbnailPlan[] {
  if (!id) return planos;
  const alvo = id.toLowerCase();
  if (!planos.some((p) => p.id === alvo || p.name.toLowerCase() === alvo)) return planos;
  return planos.map((p) => {
    const sim = p.id === alvo || p.name.toLowerCase() === alvo;
    return { ...p, highlight: sim, ...(sim ? { tagline: INDICADO } : {}) };
  });
}

/** A thumb feita de teste para o cliente, logo depois do topo. Com a original, vira antes e depois. */
function ThumbTeste({ dados }: { dados: DadosProposta }) {
  if (!dados.thumbTeste) return null;
  const depois = (
    <img
      src={thumbUrl(dados.thumbTeste)}
      alt={`Thumbnail feita para ${dados.nomeCliente}`}
      width={1280}
      height={720}
      className="aspect-video w-full rounded-2xl border border-primary/60 object-cover shadow-[0_0_80px_-24px] shadow-primary/60"
    />
  );
  return (
    <section id="sua-thumb" className="pp-secao scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <Titulo forte="Fiz uma thumb" destaque="para você" />
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Feita para o canal <strong className="font-semibold text-foreground">{dados.nomeCliente}</strong>, para você ver na prática como ele pode ficar.
          </p>
        </div>
        {dados.thumbTesteAntes ? (
          <div className="grid items-end gap-6 md:grid-cols-[1fr_1.6fr] print:grid-cols-[1fr_1.6fr]">
            <figure>
              <figcaption className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Antes</figcaption>
              <img src={thumbUrl(dados.thumbTesteAntes)} alt={`Thumbnail original de ${dados.nomeCliente}`} width={1280} height={720} className="aspect-video w-full rounded-2xl border border-border object-cover" />
            </figure>
            <figure>
              <figcaption className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Depois</figcaption>
              {depois}
            </figure>
          </div>
        ) : (
          <div className="max-w-4xl">{depois}</div>
        )}
      </div>
    </section>
  );
}

const LINKS = [
  { key: "proposta", href: "#proposta", label: "Proposta" },
  { key: "cases", href: "#cases", label: "Cases" },
  { key: "planos", href: "#planos", label: "Planos" },
  { key: "sobre", href: "#sobre", label: "Sobre mim" },
];

const FAIXA = ["Thumbnails", "Identidade visual", "Taxa de cliques", "Games & eSports"];

const ICONES_ETAPAS = [Compass, Palette, PenTool, Layers, TrendingUp];

function Proposta({ dados, validade }: { dados: DadosProposta; validade?: string | undefined }) {
  useRevealOnScroll();
  useAbaDaProposta(dados.apelido);
  // Os mesmos planos da página de thumbs; `planos` no arquivo da proposta substitui só para aquele cliente.
  // Plano sob medida: fica ao lado dos dois maiores planos do site.
  const base = dados.planos?.length ? paraCards(dados.planos) : THUMBNAIL_PLANS;
  const lista = dados.planoSobMedida ? [...base.slice(-2).map((p) => ({ ...p, highlight: false })), ...paraCards([dados.planoSobMedida])] : base;
  const planos = indicar(lista, dados.planoIndicado);

  return (
    <div className="pp min-h-screen bg-background font-sans text-foreground">
      <Navbar
        links={dados.thumbTeste ? [{ key: "thumb", href: "#sua-thumb", label: "Sua thumb" }, ...LINKS] : LINKS}
        logoHref="#topo"
        showLanguage={false}
      />
      <main>
        <div className="pp-secao">
          <Hero
            title={["Uma proposta", "feita para", `${dados.apelido}.`]}
            intro={<>Thumbnails para o canal <strong className="font-semibold text-foreground">{dados.nomeCliente}</strong>: o que eu proponho, como vamos trabalhar e quanto custa.</>}
            actions={
              <>
                <Button asChild className="h-auto rounded-full px-6 py-3 font-bold">
                  <a href="#planos">Ver planos<ArrowDown className="h-4 w-4" /></a>
                </Button>
                <a href="#cases" className="pp-noprint group inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-bold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                  Ver thumbs<ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
              </>
            }
            figure={<CanalMockup dados={dados} />}
            mobileFloaters={false}
            footnote={
              <>
              <div className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-4" role="img" aria-label={`${compactViews(THUMBNAIL_STATS.views, "pt")} de visualizações e ${compactLikes(THUMBNAIL_STATS.likes)} curtidas em ${THUMBNAIL_STATS.videos} vídeos com minhas thumbnails`}>
                <Stat value={compactViews(THUMBNAIL_STATS.views, "pt")} label="Visualizações" size="text-4xl sm:text-5xl" />
                <Stat value={compactLikes(THUMBNAIL_STATS.likes)} label="Curtidas" size="text-4xl sm:text-5xl" />
                <Stat value={String(THUMBNAIL_STATS.videos)} label="Vídeos" size="text-4xl sm:text-5xl" />
              </div>
              <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <span>Proposta para <strong className="font-semibold text-foreground">{dados.nomeCliente}</strong></span>
                {validade && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    <Clock aria-hidden className="h-3.5 w-3.5" />Válida até {dataBR(validade)}
                  </span>
                )}
              </p>
              </>
            }
          />
        </div>
        <div className="pp-noprint"><StatsMarquee items={FAIXA} /></div>
        {/* Ordem: o cliente primeiro (diagnóstico e plano), depois a prova (thumbs), o preço e só então quem sou eu. */}
        <ThumbTeste dados={dados} />
        <PorQue dados={dados} />
        <Etapas />
        <Cases cases={dados.cases?.length ? dados.cases : CASES_PADRAO} />
        <Planos planos={planos} motivo={dados.motivoPlano} />
        <div className="pp-secao pp-compacto border-t border-border"><AboutSection compact portrait animatedTitle /></div>
        <Contato dados={dados} planos={planos} validade={validade} />
      </main>
      <Footer />
    </div>
  );
}

/** Texto do cliente: **negrito** e *itálico* com a mesma contenção dos textos do site. */
function Corpo({ md }: { md: string }) {
  return (
    <>
      {trechos(md).map((t, i) =>
        t.negrito ? <strong key={i} className={`font-semibold text-foreground ${t.italico ? "italic" : ""}`}>{t.texto}</strong>
          : t.italico ? <em key={i} className="text-foreground">{t.texto}</em>
          : <Fragment key={i}>{t.texto}</Fragment>,
      )}
    </>
  );
}

/** Mesmo arranjo de "Minha trajetória": título à esquerda, texto à direita e, abaixo, os detalhes. */
function PorQue({ dados }: { dados: DadosProposta }) {
  const [primeiro, ...resto] = paragrafos(dados.texto);
  return (
    <section id="proposta" className="pp-secao scroll-mt-20 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-20 print:grid-cols-[1fr_1.15fr]">
          <Titulo className="font-display text-4xl font-black leading-tight sm:text-5xl" forte={`${dados.apelido}, por que essa proposta`} destaque="é para você?" />
          <div className="max-w-xl">
            {primeiro && <p className="text-lg leading-relaxed"><Corpo md={primeiro} /></p>}
            {resto.map((p, i) => <p key={i} className="mt-5 leading-relaxed text-muted-foreground"><Corpo md={p} /></p>)}
          </div>
        </div>
        {dados.thumbsAtuais?.length ? (
          <div className="mb-12 border-t border-border pt-10">
            <Titulo as="h3" className="mb-6 font-display text-2xl font-bold" forte="Como o canal" destaque="está hoje" />
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4 print:grid-cols-3">
              {dados.thumbsAtuais.slice(0, 3).map((t) => (
                <li key={t}><img src={thumbUrl(t)} alt={`Thumbnail atual — ${dados.nomeCliente}`} loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-xl border border-border object-cover" /></li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="grid gap-12 border-t border-border pt-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20 print:grid-cols-[1.2fr_1fr]">
          <div>
            <Titulo as="h3" className="mb-6 font-display text-2xl font-bold" forte="Vantagens de" destaque="trabalhar comigo" />
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 print:grid-cols-2">
              {VANTAGENS.map((v) => (
                <li key={v} className="flex gap-3 text-sm leading-snug"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{v}</li>
              ))}
            </ul>
          </div>
          <figure className="relative">
            <span aria-hidden className="pointer-events-none absolute -right-2 -top-4 h-12 w-12 text-primary"><Asterisk className="h-full w-full" /></span>
            <blockquote>
              <p className="font-display pr-14 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
                {trechos(CITACAO.texto).map((t, i) => (t.italico ? <em key={i} className="text-primary">{t.texto}</em> : <Fragment key={i}>{t.texto}</Fragment>))}.
              </p>
            </blockquote>
            <figcaption className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{CITACAO.autora}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Etapas no formato dos cards de "Como funciona" da página de thumbs. */
function Etapas() {
  return (
    <section className="pp-secao">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <Titulo forte="Qual o objetivo e" destaque="como podemos alcançá-lo?" />
          <p className="mt-4 leading-relaxed text-muted-foreground"><Corpo md={OBJETIVO} /></p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 print:grid-cols-5">
          {ETAPAS.map((e, i) => {
            const Icone = ICONES_ETAPAS[i % ICONES_ETAPAS.length] ?? Compass;
            return (
              <li key={e.titulo} className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 text-primary/[0.07] transition-transform duration-700 group-hover:rotate-45 motion-reduce:transition-none">
                  <Asterisk className="h-full w-full" />
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none">
                  <Icone className="h-6 w-6" strokeWidth={2.2} aria-hidden />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted-foreground">Etapa {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{e.titulo}</h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-snug text-muted-foreground">
                  {e.itens.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Thumbs escolhidas para o cliente, por canal: a primeira em destaque e as outras ao lado, como o bento da home. */
function Cases({ cases }: { cases: Case[] }) {
  const todas = cases.flatMap((c) => c.thumbs.map((t) => ({ name: c.titulo, imageUrl: thumbUrl(t) })));
  const [aberta, setAberta] = useState<number | null>(null);
  const atual = aberta === null ? null : todas[aberta] ?? null;
  let n = 0;
  return (
    <section id="cases" className="pp-secao pp-compacto scroll-mt-20 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <Titulo forte="Histórias" destaque="à primeira vista" />
          <p className="mt-4 leading-relaxed text-muted-foreground">Uma seleção de thumbs feitas para canais de games, começando pelos de League of Legends.</p>
        </div>
        <div className="space-y-12">
          {cases.map((c) => (
            <div key={c.titulo} className="pp-case">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-2xl font-bold text-primary">{c.titulo}</h3>
                {c.legenda && <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{c.legenda}</p>}
              </div>
              {c.antes?.length ? (
                <>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Antes</p>
                  <ul className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4 print:grid-cols-4">
                    {c.antes.map((a) => (
                      <li key={a}><img src={thumbUrl(a)} alt={`Thumbnail antiga — ${c.titulo}`} loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-xl border border-border object-cover" /></li>
                    ))}
                  </ul>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Depois</p>
                </>
              ) : null}
              <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4 print:grid-cols-4">
                {c.thumbs.map((t, i) => {
                  const indice = n++;
                  const grande = i === 0 && c.thumbs.length >= 5;
                  return (
                    <li key={t} className={grande ? "col-span-2 lg:row-span-2 print:row-span-2" : ""}>
                      <button
                        type="button"
                        onClick={() => setAberta(indice)}
                        aria-label={`Ampliar thumbnail de ${c.titulo}`}
                        className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card transition-colors duration-500 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <img
                          src={thumbUrl(t)}
                          alt={`Thumbnail — ${c.titulo}`}
                          loading={indice < 5 ? "eager" : "lazy"}
                          decoding="async"
                          width={1280}
                          height={720}
                          className="aspect-video h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <VerMaisThumbs mostradas={todas.map((t) => t.imageUrl)} />
      </div>
      <ThumbnailLightbox
        project={atual}
        position={aberta === null ? undefined : `${aberta + 1} / ${todas.length}`}
        onClose={() => setAberta(null)}
        onPrev={() => setAberta((o) => (o === null ? o : (o - 1 + todas.length) % todas.length))}
        onNext={() => setAberta((o) => (o === null ? o : (o + 1) % todas.length))}
      />
    </section>
  );
}

/** Mesmo botão de "Ver mais projetos" da home: as capas abrem em leque e o botão leva à página de thumbs. */
function VerMaisThumbs({ mostradas }: { mostradas: string[] }) {
  const resto = publishedThumbs().filter((t) => !mostradas.includes(t.imageUrl));
  return (
    <div className="pp-noprint mt-14 flex justify-center">
      <a
        href="/thumbnails"
        target="_blank"
        rel="noopener"
        className="group relative inline-flex items-center gap-5 overflow-hidden rounded-full border border-primary/50 py-3 pl-4 pr-7 font-bold text-foreground transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
        <span aria-hidden className="relative block h-9 w-[5.5rem]">
          {resto.slice(0, 3).map((t, k) => (
            <img
              key={t.id}
              src={t.imageUrl}
              alt=""
              loading="lazy"
              className="more-stack absolute left-0 top-0 h-9 w-16 rounded-md object-cover shadow-lg shadow-black/40 ring-1 ring-black/20"
              style={{ "--i": k, zIndex: 3 - k } as CSSProperties}
            />
          ))}
        </span>
        <span className="relative flex items-baseline gap-2 transition-colors duration-300 group-hover:text-primary-foreground">
          Ver mais thumbs
          {resto.length > 0 && <span className="text-sm font-medium opacity-70 tabular-nums">+{resto.length}</span>}
        </span>
        <ArrowUpRight aria-hidden className="relative h-5 w-5 text-primary transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground motion-reduce:transition-none" />
      </a>
    </div>
  );
}

/** Prévia ilustrativa do canal do cliente no topo: banner, foto, nome e a grade de vídeos.
    Com `thumbsAtuais` mostra as thumbs reais do canal; sem elas, espaços para as próximas thumbs. */
function CanalMockup({ dados }: { dados: DadosProposta }) {
  // A thumb de teste abre a grade (é o vídeo "novo"); depois vêm as thumbs atuais do canal.
  const fontes = [...(dados.thumbTeste ? [dados.thumbTeste] : []), ...(dados.thumbsAtuais ?? [])];
  // Com thumb de teste: ela abre a grade em destaque (largura toda) e as atuais ficam em linha embaixo.
  const destaque = !!dados.thumbTeste;
  const videos = Array.from({ length: 4 }, (_, i) => fontes[i]);
  const barra = "block h-2 rounded-full bg-foreground/10";
  return (
    <figure className="relative mx-auto w-full max-w-md md:max-w-none">
      <div aria-hidden className="absolute left-1/2 top-1/3 h-2/3 w-2/3 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-black/60 transition-transform duration-500 md:rotate-[1.5deg] md:hover:rotate-0 motion-reduce:transition-none print:rotate-0">
        <div aria-hidden className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="ml-3 h-6 flex-1 rounded-full bg-card" />
        </div>
        <div className="relative h-24 overflow-hidden bg-gradient-to-br from-primary/45 via-primary/10 to-card sm:h-28">
          {dados.bannerCliente
            ? <img src={dados.bannerCliente} alt="" className="h-full w-full object-cover" />
            : <span aria-hidden className="absolute -right-6 -top-10 h-40 w-40 text-primary/30"><Asterisk className="h-full w-full" /></span>}
        </div>
        <div className="flex items-end gap-4 px-5">
          {dados.fotoCliente
            ? <img src={dados.fotoCliente} alt={dados.nomeCliente} className="relative z-10 -mt-8 h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-background sm:h-20 sm:w-20" />
            : <span aria-hidden className="relative z-10 -mt-8 h-16 w-16 shrink-0 rounded-full bg-card ring-4 ring-background sm:h-20 sm:w-20" />}
          <div className="min-w-0 flex-1 pb-1">
            <p className="truncate font-display text-xl font-bold">{dados.nomeCliente}</p>
            <span aria-hidden className={`${barra} mt-2 w-28`} />
          </div>
          <span aria-hidden className="mb-1 shrink-0 rounded-full bg-foreground px-4 py-1.5 text-xs font-bold text-background">Inscrever-se</span>
        </div>
        <div aria-hidden className="mt-5 flex gap-6 border-b border-border px-5 text-xs font-bold text-muted-foreground">
          <span className="pb-2">Início</span>
          <span className="border-b-2 border-foreground pb-2 text-foreground">Vídeos</span>
          <span className="pb-2">Ao vivo</span>
        </div>
        <ul aria-hidden className={`grid gap-x-3 gap-y-4 p-5 ${destaque ? "grid-cols-3" : "grid-cols-2"}`}>
          {videos.map((src, i) => {
            const nova = destaque && i === 0;
            return (
              <li key={i} className={nova ? "col-span-3" : undefined}>
                {src ? (
                  <div className={`relative overflow-hidden rounded-lg ${nova ? "ring-2 ring-primary shadow-lg shadow-primary/30" : ""}`}>
                    <img src={thumbUrl(src)} alt="" className="aspect-video w-full object-cover" />
                    {nova && (
                      <>
                        <span className="pp-brilho pointer-events-none absolute inset-0" />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-primary-foreground">Nova</span>
                      </>
                    )}
                  </div>
                ) : (
                  <div className={`relative flex aspect-video items-center justify-center overflow-hidden rounded-lg ${i === 0 ? "border border-primary bg-primary/10" : "bg-card"}`}>
                    {i === 0 ? (
                      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-primary"><Play className="h-3.5 w-3.5 fill-current" />Sua próxima thumb</span>
                    ) : (
                      <span className="h-8 w-8 text-foreground/10"><Asterisk className="h-full w-full" /></span>
                    )}
                  </div>
                )}
                <span className={`${barra} mt-2.5 w-full`} />
                {nova ? <span className={`${barra} mt-1.5 w-1/3`} /> : <span className={`${barra} mt-1.5 w-2/3`} />}
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-4 text-center text-xs text-muted-foreground">Prévia ilustrativa do canal {dados.nomeCliente}</figcaption>
    </figure>
  );
}

function Planos({ planos, motivo }: { planos: ThumbnailPlan[]; motivo?: string | undefined }) {
  return (
    <section id="planos" className="pp-secao scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Titulo className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl" forte="Escolha seu" destaque="plano" />
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">Planos mensais para canais que publicam com frequência. Sem fidelidade.</p>
        {motivo && (
          <p className="mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-primary/40 bg-primary/10 px-5 py-4 leading-relaxed">
            <Sparkles aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" />
            <span><strong className="font-bold text-primary">Minha indicação:</strong> {motivo}</span>
          </p>
        )}
        <PlanCards plans={planos} />
        <SingleThumbOffer />
        <div className="pp-secao"><PlanTerms /></div>
      </div>
    </section>
  );
}

/** Fechamento no formato da área de contato do site: o card do formulário vira o resumo da proposta. */
function Contato({ dados, planos, validade }: { dados: DadosProposta; planos: ThumbnailPlan[]; validade?: string | undefined }) {
  return (
    <section id="contato" className="pp-secao grain relative scroll-mt-20 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 print:grid-cols-2">
        <div>
          <Titulo forte="Seu próximo projeto" destaque="começa aqui!" corDestaque="" />
          <p className="mt-4 max-w-md leading-relaxed opacity-90">Ficou alguma dúvida ou quer ajustar algo na proposta? É só me chamar.</p>
          <div className="mt-8 space-y-3">
            <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-background px-6 py-3 font-bold text-foreground transition-transform hover:scale-105">
              <MessageCircle className="h-5 w-5 text-primary" />Chamar no WhatsApp<ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="flex flex-col gap-2 pt-2 text-sm font-medium">
              <a href={`mailto:${CONTATO.email}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline"><Mail className="h-4 w-4" /> {CONTATO.email}</a>
              <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" /> {CONTATO.whatsappTexto}</span>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-background p-6 text-foreground shadow-2xl sm:p-8">
          <Titulo as="h3" className="font-display text-2xl font-black" forte="Resumo da" destaque="proposta" />
          <p className="mt-1 text-sm text-muted-foreground">
            Para {dados.nomeCliente}{validade ? ` · válida até ${dataBR(validade)}` : ""}
          </p>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {planos.map((p) => (
              <li key={p.id} className="flex items-baseline justify-between gap-4 py-4">
                <span>
                  <span className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide">
                    {p.name}
                    {p.highlight && p.tagline === INDICADO && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] tracking-wide text-primary-foreground">Indicado</span>}
                  </span>
                  <span className="text-xs text-muted-foreground">{p.features[0]}</span>
                </span>
                <span className="whitespace-nowrap font-display text-2xl font-extrabold">{p.price}<span className="text-sm font-normal text-muted-foreground">/mês</span></span>
              </li>
            ))}
          </ul>
          <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-[1.02]">
            <MessageCircle className="h-4 w-4" /> Quero começar
          </a>
        </div>
      </div>
    </section>
  );
}
