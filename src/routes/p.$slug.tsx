import { Fragment, useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, Download, Instagram, Lock, Mail, MessageCircle, Trophy } from "lucide-react";
import logoAsset from "@/assets/nicioso-logo.png.asset.json";
import { Asterisk } from "@/components/asterisk";
import { WeightText } from "@/components/portfolio";
import {
  abrirComSenha,
  brl,
  CASES,
  CITACAO,
  CONTATO,
  ETAPAS,
  expirou,
  OBJETIVO,
  paragrafos,
  PLANOS_PADRAO,
  SLUG_VALIDO,
  SOBRE,
  teclas,
  trechos,
  VANTAGENS,
  type ArquivoProposta,
  type DadosProposta,
  type Plano,
} from "@/lib/propostas";

/*
 * Proposta comercial em link não listado. Nenhum link do site aponta para cá, e os dados vêm de
 * /p-dados/<slug>.json (gerado de /propostas). O .htaccess serve /_shell.html nestes endereços.
 * Visual: a identidade do site (fundo escuro, verde, Bricolage + Instrument Serif).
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

const RETRATO = "/media/nicioso-retrato.webp";

function PropostaPage() {
  const arquivo = Route.useLoaderData();
  const [dados, setDados] = useState<DadosProposta | null>(arquivo.protegida ? null : arquivo.dados ?? null);
  const vencida = !!arquivo.expirada || expirou(arquivo.validade);

  if (vencida || (!arquivo.protegida && !dados)) return <Tela><Expirada /></Tela>;
  if (!dados) return arquivo.protegida && arquivo.cifra ? <Tela><Senha slug={arquivo.slug} cifra={arquivo.cifra} onAbrir={setDados} /></Tela> : <Tela><Expirada /></Tela>;
  return <Proposta dados={dados} />;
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

function Secao({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`pp-secao border-t border-border ${className}`}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">{children}</div>
    </section>
  );
}

/** Título de seção no padrão do site: peso que reage ao cursor + itálico serifado em verde. */
function Titulo({ antes, destaque, depois, className = "" }: { antes: string; destaque?: string; depois?: string; className?: string }) {
  return (
    <h2 className={`font-display text-4xl leading-[1.02] tracking-tight sm:text-6xl ${className}`}>
      <WeightText text={antes} />
      {destaque && <> <em className="text-primary">{destaque}</em></>}
      {depois && <> <WeightText text={depois} /></>}
    </h2>
  );
}

/** Nome do cliente em teclas redondas de máquina de escrever, nas cores do site. */
function Teclas({ texto, className = "" }: { texto: string; className?: string }) {
  const letras = teclas(texto);
  return (
    <div role="img" aria-label={letras.join("")} className={`pp-teclas flex flex-wrap ${className}`} style={{ "--n": Math.min(letras.length, 10) } as CSSProperties}>
      {letras.map((c, i) => <span key={i} aria-hidden className="pp-tecla">{c}</span>)}
    </div>
  );
}

function BotoesContato({ invertido = false }: { invertido?: boolean }) {
  const cheio = invertido ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90" : "bg-primary text-primary-foreground hover:bg-primary/90";
  const vazado = invertido ? "border-primary-foreground/40 hover:border-primary-foreground" : "border-border hover:border-primary hover:text-primary";
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition-colors ${cheio}`}>
        <MessageCircle className="h-5 w-5" aria-hidden />Chamar no WhatsApp
      </a>
      <a href={`mailto:${CONTATO.email}`} className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 font-bold transition-colors ${vazado}`}>
        <Mail className="h-5 w-5" aria-hidden />{CONTATO.email}
      </a>
    </div>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return <img src={logoAsset.url} alt="nicioso." className={className} />;
}

/** Tela simples (senha / expirada). */
function Tela({ children }: { children: ReactNode }) {
  return (
    <main className="grain flex min-h-screen items-center justify-center bg-background px-4 py-16 text-foreground">
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-primary/[0.06]"><Asterisk className="h-full w-full" /></span>
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card/60 p-8 text-center sm:p-12">{children}</div>
    </main>
  );
}

function Expirada() {
  return (
    <>
      <Logo className="mx-auto h-7 w-auto" />
      <h1 className="mt-8 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Esta proposta <em className="serif-accent text-primary">expirou</em></h1>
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
      <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Proposta <em className="serif-accent text-primary">protegida</em></h1>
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

function Proposta({ dados }: { dados: DadosProposta }) {
  useEffect(() => {
    // Nome sugerido ao salvar o PDF.
    document.title = `Proposta Comercial - ${dados.nomeCliente} - Nicioso`;
  }, [dados.nomeCliente]);
  const planos = dados.planos?.length ? dados.planos : PLANOS_PADRAO;

  return (
    <div className="pp min-h-screen bg-background text-foreground">
      <header className="pp-topo absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Logo className="h-6 w-auto" />
          <button type="button" onClick={() => window.print()} className="pp-noprint inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-muted-foreground transition-colors hover:border-primary hover:text-primary">
            <Download className="h-4 w-4" aria-hidden />Baixar PDF
          </button>
        </div>
      </header>
      <main>
        <Capa dados={dados} />
        <SobreMim />
        <PorQue dados={dados} />
        <Etapas />
        <Cases />
        <Planos planos={planos} />
        <Obrigado />
      </main>
    </div>
  );
}

function Capa({ dados }: { dados: DadosProposta }) {
  return (
    <section className="pp-secao pp-capa grain relative overflow-hidden">
      <span aria-hidden className="pp-noprint pointer-events-none absolute -right-28 top-24 h-[26rem] w-[26rem] text-primary/[0.06] floater-spin"><Asterisk className="h-full w-full" /></span>
      <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-4 pb-0 pt-28 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:pt-32 print:grid-cols-[1.25fr_1fr] print:pt-20">
        <div className="pb-12 lg:pb-24 print:pb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Proposta comercial para</p>
          <Teclas texto={dados.nomeCliente} className="mt-5" />
          <h1 className="mt-8 font-display text-5xl leading-[0.98] tracking-tight sm:text-7xl">
            <WeightText text="Seu próximo projeto" /> <em className="text-primary">começa aqui.</em>
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#sobre" className="pp-noprint group inline-flex items-center gap-3 rounded-full bg-primary py-2 pl-2 pr-6 font-bold text-primary-foreground transition-colors hover:bg-primary/90">
              {dados.fotoCliente
                ? <img src={dados.fotoCliente} alt="" className="h-11 w-11 rounded-full object-cover ring-2 ring-primary-foreground/30" />
                : <span className="h-11 w-11" aria-hidden />}
              Ver proposta
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
            <p className="text-sm text-muted-foreground">por Vinicios “<em className="serif-accent text-foreground">Nicioso</em>”</p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md self-end lg:max-w-none print:max-w-none">
          <img src={RETRATO} alt="Vinicios “Nicioso”" className="pp-retrato relative z-10 w-full" />
        </div>
      </div>
    </section>
  );
}

function SobreMim() {
  return (
    <Secao id="sobre">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20 print:grid-cols-[1fr_1.15fr] print:gap-16">
        <Titulo antes="Olá! Eu sou" destaque="Vinicios." />
        <div className="max-w-xl">
          <p className="text-lg leading-relaxed text-muted-foreground"><Rico md={SOBRE.intro} /></p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            <Trophy aria-hidden className="h-3.5 w-3.5 shrink-0" />{SOBRE.premiacao.titulo}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{SOBRE.premiacao.texto}</p>
        </div>
      </div>

      <div className="mt-14 grid gap-12 border-t border-border pt-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20 print:mt-8 print:grid-cols-[1.2fr_1fr] print:gap-16 print:pt-6">
        <div>
          <h3 className="mb-6 font-display text-2xl font-bold">Experiência</h3>
          <ol>
            {SOBRE.experiencia.map((e) => (
              <li key={e.empresa} className="relative border-l border-primary/30 pb-7 pl-7 last:pb-0">
                <span className="absolute -left-1 top-1 h-2 w-2 rounded-full bg-primary" aria-hidden />
                <p className="text-sm text-primary">{e.periodo[0]} – {e.periodo[1]}</p>
                <h4 className="mt-1.5 font-display text-xl font-bold">{e.empresa}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{e.cargo}<span className="mt-0.5 block">{e.local}</span></p>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-10">
          <div>
            <h3 className="mb-4 font-display text-2xl font-bold">Educação</h3>
            {SOBRE.educacao.map((e) => (
              <div key={e.titulo}>
                <p className="text-sm text-primary">{e.periodo}</p>
                <p className="mt-1 font-display text-xl font-bold">{e.titulo}</p>
                <p className="text-sm text-muted-foreground">{e.detalhe}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="mb-4 font-display text-2xl font-bold">Idiomas</h3>
            <ul className="space-y-1">
              {SOBRE.idiomas.map((i) => <li key={i.lingua}>{i.lingua} <em className="serif-accent text-lg text-primary">{i.nivel}</em></li>)}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-display text-2xl font-bold">Softwares</h3>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3 print:grid-cols-6">
              {SOBRE.softwares.map((s) => (
                <li key={s.nome} className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-card/50 px-2 py-3 text-center">
                  <span className="font-display text-xl font-extrabold text-primary">{s.sigla}</span>
                  <span className="text-[11px] text-muted-foreground">{s.nome}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-display text-2xl font-bold">Interesses</h3>
            <ul className="flex flex-wrap gap-2">
              {SOBRE.interesses.map((i) => <li key={i} className="rounded-full border border-border px-3.5 py-1.5 text-sm">{i}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </Secao>
  );
}

function PorQue({ dados }: { dados: DadosProposta }) {
  return (
    <Secao>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 print:grid-cols-[1.1fr_1fr] print:gap-12">
        <div>
          <Titulo antes={`${dados.apelido}, por que essa proposta`} destaque="é para você?" />
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            {paragrafos(dados.texto).map((p, i) => <p key={i}><Rico md={p} /></p>)}
          </div>
        </div>
        <div className="relative self-start overflow-hidden rounded-2xl border border-border bg-card/60 p-7 sm:p-9">
          <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 text-primary/[0.07]"><Asterisk className="h-full w-full" /></span>
          <h3 className="relative font-display text-3xl font-extrabold leading-tight tracking-tight">Vantagens de <em className="serif-accent text-primary">trabalhar comigo</em></h3>
          <ul className="relative mt-6 space-y-3.5">
            {VANTAGENS.map((v) => (
              <li key={v} className="flex gap-3 leading-snug"><Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{v}</li>
            ))}
          </ul>
          <blockquote className="relative mt-8 border-t border-border pt-6">
            <p className="font-display text-xl font-bold leading-snug">“<Rico md={CITACAO.texto} />”</p>
            <footer className="mt-3 text-sm text-muted-foreground">— {CITACAO.autora}</footer>
          </blockquote>
        </div>
      </div>
    </Secao>
  );
}

function Etapas() {
  return (
    <Secao>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20 print:grid-cols-[1fr_1.15fr] print:gap-16">
        <Titulo antes="Qual o objetivo e como podemos" destaque="alcançá-lo?" />
        <p className="max-w-xl self-end text-lg leading-relaxed text-muted-foreground"><Rico md={OBJETIVO} /></p>
      </div>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:mt-8 print:grid-cols-3">
        {ETAPAS.map((e, i) => (
          <li key={e.titulo} className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <span aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 text-primary/[0.07] transition-transform duration-700 group-hover:rotate-45 motion-reduce:transition-none"><Asterisk className="h-full w-full" /></span>
            <span className="serif-accent text-4xl leading-none text-primary">{String(i + 1).padStart(2, "0")}.</span>
            <h3 className="mt-3 font-display text-xl font-bold">{e.titulo}</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {e.itens.map((it) => <li key={it} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />{it}</li>)}
            </ul>
          </li>
        ))}
        <li className="relative flex items-end overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground">
          <p className="font-display text-2xl font-extrabold leading-tight tracking-tight">
            Se eu não for além, não vou ser melhor <em className="serif-accent">do que sou hoje.</em>
          </p>
        </li>
      </ol>
    </Secao>
  );
}

function Cases() {
  return (
    <Secao>
      <Titulo antes="Cases" destaque="selecionados" />
      <div className="mt-12 space-y-16">
        {CASES.map((c) => (
          <div key={c.titulo} className="pp-case">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl font-bold">{c.titulo}</h3>
              <p className="text-sm text-muted-foreground"><Rico md={c.legenda} /></p>
            </div>
            <ul className={`grid grid-cols-2 gap-3 ${c.imagens.length >= 6 ? "lg:grid-cols-3 print:grid-cols-3" : "lg:grid-cols-4 print:grid-cols-4"}`}>
              {c.imagens.map((src, i) => (
                <li key={src} className={c.imagens.length < 6 && i === 0 ? "col-span-2 row-span-2" : ""}>
                  <img src={src} alt={`Thumbnail ${i + 1} — ${c.titulo}`} loading="lazy" width={1280} height={720} className="aspect-video h-full w-full rounded-lg object-cover" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Secao>
  );
}

function Planos({ planos }: { planos: Plano[] }) {
  const destaque = planos.length === 3 ? 1 : -1;
  return (
    <Secao>
      <Titulo antes="Escolha seu" destaque="plano" />
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">Planos mensais. Pagamento por PIX, boleto ou transferência.</p>
      <ul className={`mt-14 grid gap-5 ${planos.length >= 3 ? "lg:grid-cols-3 print:grid-cols-3" : planos.length === 2 ? "md:grid-cols-2" : ""}`}>
        {planos.map((p, i) => {
          const forte = i === destaque;
          return (
            <li key={p.nome} className={`relative flex flex-col rounded-2xl border p-7 ${forte ? "border-primary bg-primary/10 shadow-[0_0_60px_-20px] shadow-primary/50" : "border-border bg-card/60"}`}>
              {p.icone && <img src={p.icone} alt="" className="mb-4 h-14 w-auto self-start" />}
              <h3 className="font-display text-3xl font-bold tracking-tight">Plano <em className="serif-accent text-primary">{p.nome}</em></h3>
              <p className="mt-6 font-display text-5xl font-extrabold tracking-tight">{brl(p.preco)}</p>
              {!!p.descontoAVista && <p className="mt-2 text-sm text-muted-foreground">À vista com {brl(p.descontoAVista)} de desconto</p>}
              <div className="mt-6 flex-1 border-t border-border pt-6">
                {p.inclui && <p className="mb-4 text-sm font-bold text-primary">{p.inclui}</p>}
                <ul className="space-y-3">
                  {p.itens.map((it) => <li key={it} className="flex gap-3 text-sm leading-snug"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{it}</li>)}
                </ul>
              </div>
              <a
                href={`${CONTATO.whatsapp}?text=${encodeURIComponent(`Olá, Nicioso! Quero fechar o plano ${p.nome}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`pp-noprint mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition-colors ${forte ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border hover:border-primary hover:bg-primary hover:text-primary-foreground"}`}
              >
                Quero este plano<ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </li>
          );
        })}
      </ul>
    </Secao>
  );
}

function Obrigado() {
  return (
    <section className="pp-secao grain relative overflow-hidden bg-primary text-primary-foreground">
      <span aria-hidden className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 text-primary-foreground/[0.08]"><Asterisk className="h-full w-full" /></span>
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="font-display text-6xl leading-none tracking-tight sm:text-8xl"><WeightText text="Obrigado!" heavy /></h2>
        <p className="mt-6 max-w-xl text-lg font-medium">Ficou alguma dúvida ou quer ajustar algo na proposta? É só me chamar.</p>
        <div className="mt-10"><BotoesContato invertido /></div>
        <p className="mt-6 text-sm font-medium opacity-80">{CONTATO.whatsappTexto} · {CONTATO.email}</p>
      </div>
    </section>
  );
}
