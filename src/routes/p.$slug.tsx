import { Fragment, useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ChevronRight, Download, Instagram, Lock, Mail, MessageCircle } from "lucide-react";
import logoAsset from "@/assets/nicioso-logo.png.asset.json";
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
  head: () => ({
    meta: [{ title: "Proposta Comercial | Nicioso" }, { name: "robots", content: "noindex, nofollow" }],
    links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap" }],
  }),
  component: PropostaPage,
});

const LOGO = logoAsset.url;

function PropostaPage() {
  const arquivo = Route.useLoaderData();
  const [dados, setDados] = useState<DadosProposta | null>(arquivo.protegida ? null : arquivo.dados ?? null);
  const vencida = !!arquivo.expirada || expirou(arquivo.validade);

  if (vencida || (!arquivo.protegida && !dados)) return <Tela><Expirada /></Tela>;
  if (!dados) return arquivo.protegida && arquivo.cifra ? <Tela><Senha slug={arquivo.slug} cifra={arquivo.cifra} onAbrir={setDados} /></Tela> : <Tela><Expirada /></Tela>;
  return <Proposta dados={dados} />;
}

/* ----------------------------------------------------------------- peças comuns */

function Rico({ md }: { md: string }) {
  return (
    <>
      {trechos(md).map((t, i) =>
        t.italico ? <em key={i} className="pp-serif">{t.texto}</em> : t.negrito ? <strong key={i} className="font-bold">{t.texto}</strong> : <Fragment key={i}>{t.texto}</Fragment>,
      )}
    </>
  );
}

function Logo({ className = "", escuro = true }: { className?: string; escuro?: boolean }) {
  return <img src={LOGO} alt="nicioso." className={`${escuro ? "pp-logo-preto" : ""} ${className}`} />;
}

function Cabecalho({ rotulo, claro = false }: { rotulo: ReactNode; claro?: boolean }) {
  return (
    <header className={`pp-cabecalho relative z-10 grid grid-cols-[1fr_auto_1fr] items-center gap-3 ${claro ? "text-[var(--pp-mint)]" : "text-[var(--pp-ink)]"}`}>
      <p className="pp-t-xs font-bold tracking-tight">{rotulo}</p>
      <Logo className="pp-logo-cab" escuro={!claro} />
      <p className="pp-t-xs hidden justify-self-end font-bold tracking-tight sm:block">
        Vinicios “<span className="pp-serif">Nicioso</span>”
      </p>
    </header>
  );
}

function Lamina({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`pp-slide @container/slide ${className}`}>
      {children}
    </section>
  );
}

function Teclas({ linhas, className = "" }: { linhas: string[]; className?: string }) {
  const n = Math.max(...linhas.map((l) => teclas(l).length), 1);
  let k = 0;
  return (
    <div className={`pp-teclas ${className}`} style={{ "--n": n } as CSSProperties} role="img" aria-label={linhas.join("")}>
      {linhas.map((l, r) => (
        <div key={r} className="pp-teclas-linha" style={{ "--r": r } as CSSProperties}>
          {teclas(l).map((c) => (
            <span key={k} className="pp-tecla" style={{ "--i": k++ } as CSSProperties} aria-hidden>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Quebra nomes longos em linhas de até 9 teclas. */
function linhasDoNome(nome: string) {
  const letras = teclas(nome);
  if (letras.length <= 10) return [letras.join("")];
  const por = Math.ceil(letras.length / Math.ceil(letras.length / 9));
  const out: string[] = [];
  for (let i = 0; i < letras.length; i += por) out.push(letras.slice(i, i + por).join(""));
  return out;
}

function Contatos({ claro = false }: { claro?: boolean }) {
  const cor = claro ? "text-[var(--pp-mint)]" : "text-[var(--pp-ink)]";
  return (
    <ul className={`pp-t-s space-y-2 ${cor}`}>
      <li>
        <a href={`mailto:${CONTATO.email}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline"><Mail className="h-[1.1em] w-[1.1em]" aria-hidden />{CONTATO.email}</a>
      </li>
      <li>
        <a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline"><MessageCircle className="h-[1.1em] w-[1.1em]" aria-hidden />{CONTATO.whatsappTexto}</a>
      </li>
    </ul>
  );
}

/** Tela simples (senha / expirada) no mesmo visual. */
function Tela({ children }: { children: ReactNode }) {
  return (
    <main className="pp flex min-h-screen items-center justify-center px-4 py-16">
      <div className="pp-painel relative w-full max-w-lg rounded-[2rem] p-8 text-center text-[var(--pp-mint)] sm:p-12">{children}</div>
    </main>
  );
}

function Expirada() {
  return (
    <>
      <Logo escuro={false} className="mx-auto h-8 w-auto" />
      <h1 className="pp-titulo mt-8 text-4xl sm:text-5xl">Esta proposta <em className="pp-serif">expirou</em></h1>
      <p className="mt-4 text-lg">Fale comigo para uma nova.</p>
      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
        <a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer" className="pp-botao"><MessageCircle className="h-5 w-5" aria-hidden />WhatsApp</a>
        <a href={`mailto:${CONTATO.email}`} className="pp-botao pp-botao-vazado"><Mail className="h-5 w-5" aria-hidden />E-mail</a>
        <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer" className="pp-botao pp-botao-vazado"><Instagram className="h-5 w-5" aria-hidden />Instagram</a>
      </div>
      <p className="mt-6 text-sm opacity-80">{CONTATO.email} · {CONTATO.whatsappTexto}</p>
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
      <Logo escuro={false} className="mx-auto h-8 w-auto" />
      <span className="mx-auto mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--pp-card)] text-white"><Lock className="h-6 w-6" aria-hidden /></span>
      <h1 className="pp-titulo mt-5 text-4xl sm:text-5xl">Proposta <em className="pp-serif">protegida</em></h1>
      <p className="mt-3">Digite a senha que você recebeu junto com o link.</p>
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
          className="rounded-xl border-2 border-[var(--pp-card)] bg-[var(--pp-deep)] px-4 py-3 text-lg text-white outline-none focus:border-[var(--pp-mint)]"
        />
        {estado === "erro" && <p id="senha-erro" role="alert" className="text-sm font-bold text-[#ffd0d0]">Senha incorreta. Confira e tente de novo.</p>}
        <button type="submit" disabled={!senha.trim() || estado === "abrindo"} className="pp-botao mt-2 disabled:opacity-60">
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
    <main className="pp">
      <Capa dados={dados} />
      <SobreMim />
      <PorQue dados={dados} />
      <Etapas />
      {CASES.map((c) => <Case key={c.titulo} {...c} />)}
      <Planos planos={planos} />
      <Obrigado />
      <button type="button" onClick={() => window.print()} className="pp-noprint pp-baixar">
        <Download className="h-4 w-4" aria-hidden />Baixar PDF
      </button>
    </main>
  );
}

function Capa({ dados }: { dados: DadosProposta }) {
  return (
    <Lamina className="pp-claro">
      <Cabecalho rotulo="Proposta Comercial" />
      <div className="pp-painel pp-capa-painel">
        <img src="/media/propostas/vinicios-capa.webp" alt="Vinicios “Nicioso”" className="pp-recorte pp-capa-foto" />
        <div className="pp-capa-titulo text-[var(--pp-mint)]">
          <h1 className="pp-capa-h1">
            <span className="pp-serif pp-capa-proposta">Proposta</span>
            <span className="pp-serif-reta pp-capa-comercial">Comercial</span>
          </h1>
          <Teclas linhas={linhasDoNome(dados.nomeCliente)} className="pp-teclas-capa" />
        </div>
      </div>
      <a href="#sobre" className="pp-capa-cta">
        {dados.fotoCliente && <img src={dados.fotoCliente} alt={dados.apelido} className="pp-capa-cliente" />}
        <span className="pp-t-m font-bold leading-tight tracking-tight text-[var(--pp-ink)]">
          Seu próximo<br />projeto <em className="pp-serif">começa aqui!</em>
        </span>
        <span className="pp-capa-seta" aria-hidden><ChevronRight className="h-[55%] w-[55%]" /></span>
      </a>
    </Lamina>
  );
}

function Titulo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`pp-titulo pp-t-xl ${className}`}>{children}</h2>;
}

function SobreMim() {
  return (
    <Lamina id="sobre" className="pp-claro pp-sobre">
      <div className="pp-painel pp-sobre-painel text-[var(--pp-mint)]">
        <div className="relative">
          <img src="/media/propostas/vinicios-sobre.webp" alt="Vinicios no campus da UnB" className="pp-recorte pp-sobre-foto" />
          <img src="/media/propostas/maquina.webp" alt="" className="pp-recorte pp-sobre-maquina" />
        </div>
        <p className="pp-titulo pp-t-l mt-[1.2em] flex flex-wrap items-end gap-x-3 leading-none">
          <em className="pp-serif pp-t-xl">Olá!</em>
          <span>Eu sou Vinicios<br /><span className="font-normal">e sou Designer Gráfico</span></span>
        </p>
        <p className="pp-t-s mt-4 leading-snug"><Rico md={SOBRE.intro} /></p>
      </div>
      <div className="pp-sobre-info text-[var(--pp-ink)]">
        <div className="space-y-[1.6em]">
          <div>
            <h3 className="pp-titulo pp-t-l">Educação</h3>
            {SOBRE.educacao.map((e) => (
              <div key={e.titulo} className="pp-t-s mt-2 grid grid-cols-[6.5em_1fr] gap-3">
                <span>{e.periodo}</span>
                <span><strong className="font-bold">{e.titulo}</strong><br />{e.detalhe}</span>
              </div>
            ))}
          </div>
          <div>
            <h3 className="pp-titulo pp-t-l">Experiência Profissional</h3>
            <ul className="mt-2 space-y-3">
              {SOBRE.experiencia.map((e) => (
                <li key={e.empresa} className="pp-t-s grid grid-cols-[6.5em_1fr] gap-3 leading-snug">
                  <span>{e.periodo[0]}<br />{e.periodo[1]}</span>
                  <span><strong className="font-bold">{e.empresa}</strong><br />{e.cargo}<br />{e.local}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="pp-titulo pp-t-l">Premiação</h3>
            <p className="pp-t-s mt-1 leading-snug"><strong className="font-bold">{SOBRE.premiacao.titulo}</strong><br />{SOBRE.premiacao.texto}</p>
          </div>
        </div>
        <div className="space-y-[1.6em]">
          <div>
            <h3 className="pp-titulo pp-t-l">Idiomas</h3>
            <ul className="pp-t-s mt-2">
              {SOBRE.idiomas.map((i) => <li key={i.lingua}>{i.lingua} <em className="pp-serif">{i.nivel}</em></li>)}
            </ul>
          </div>
          <div>
            <h3 className="pp-titulo pp-t-l">Softwares</h3>
            <ul className="mt-2 grid grid-cols-4 gap-x-2 gap-y-3">
              {SOBRE.softwares.map((s) => (
                <li key={s.nome} className="flex flex-col items-center gap-1 text-center">
                  <span className="pp-software">{s.sigla}</span>
                  <span className="pp-t-xxs">{s.nome}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="pp-titulo pp-t-l">Interesses</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {SOBRE.interesses.map((i) => <li key={i} className="pp-t-xs rounded-full border-2 border-[var(--pp-ink)] px-[0.9em] py-[0.15em]">{i}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </Lamina>
  );
}

function Slogan({ className = "" }: { className?: string }) {
  return (
    <p className={`pp-titulo leading-[0.95] ${className}`}>
      Se eu não <em className="pp-serif">for além,</em><br />
      <em className="pp-serif">não vou</em> ser melhor<br />
      do que <em className="pp-serif">sou hoje.</em>
    </p>
  );
}

function PorQue({ dados }: { dados: DadosProposta }) {
  return (
    <Lamina className="pp-claro">
      <Cabecalho rotulo="Proposta Comercial" />
      <div className="pp-dois">
        <div className="pp-coluna text-[var(--pp-ink)]">
          <Titulo>{dados.apelido}, por que essa proposta <em className="pp-serif">é para você?</em></Titulo>
          <div className="pp-t-s mt-[1.2em] space-y-[1em] leading-snug">
            {paragrafos(dados.texto).map((p, i) => <p key={i}><Rico md={p} /></p>)}
          </div>
        </div>
        <div className="pp-painel pp-painel-dir text-[var(--pp-mint)]">
          <Titulo>Vantagens de <em className="pp-serif">trabalhar comigo</em></Titulo>
          <ul className="mt-[1.4em] flex flex-col items-start gap-[0.6em]">
            {VANTAGENS.map((v) => <li key={v} className="pp-chip pp-t-m">{v}</li>)}
          </ul>
          <blockquote className="pp-citacao mt-[1.6em]">
            <p className="pp-titulo pp-t-m leading-tight"><span className="pp-aspas" aria-hidden>“</span><Rico md={CITACAO.texto} />”</p>
            <footer className="pp-t-xxs mt-2 text-right">{CITACAO.autora}</footer>
          </blockquote>
        </div>
      </div>
    </Lamina>
  );
}

function Etapas() {
  return (
    <Lamina className="pp-claro">
      <Cabecalho rotulo="Etapas do projeto" />
      <div className="pp-dois pp-dois-etapas">
        <div className="pp-coluna self-center text-[var(--pp-mint-claro)]">
          <Titulo>Qual o <em className="pp-serif">objetivo</em> e como podemos <em className="pp-serif">alcançá-lo?</em></Titulo>
          <p className="pp-t-s mt-[1.2em] leading-snug text-white"><Rico md={OBJETIVO} /></p>
        </div>
        <div className="pp-painel pp-painel-dir">
          <ol className="grid gap-[0.9em] @5xl/slide:grid-cols-2">
            {ETAPAS.map((e, i) => (
              <li key={e.titulo} className={`pp-card text-white ${i === ETAPAS.length - 1 ? "@5xl/slide:col-span-2" : ""}`}>
                <h3 className="pp-t-m font-bold tracking-tight"><em className="pp-serif mr-2">{String(i + 1).padStart(2, "0")}.</em>{e.titulo}</h3>
                <ul className="pp-t-s mt-1 space-y-0.5 pl-[1.6em]">
                  {e.itens.map((it) => <li key={it} className="pp-item">{it};</li>)}
                </ul>
                {i === ETAPAS.length - 1 && <Slogan className="pp-slogan-card pp-t-s hidden @5xl/slide:block" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Lamina>
  );
}

function Case({ titulo, legenda, imagens }: { titulo: string; legenda: string; imagens: string[] }) {
  const seis = imagens.length >= 6;
  return (
    <Lamina className="pp-claro pp-case">
      <p className="pp-t-s font-bold tracking-tight text-white">Cases <em className="pp-serif">Selecionados</em> - {titulo}</p>
      <div className={`pp-case-grade ${seis ? "pp-case-seis" : "pp-case-cinco"}`}>
        {imagens.map((src, i) => (
          <img key={src} src={src} alt={`Thumbnail ${i + 1} — ${titulo}`} loading="lazy" className="h-full w-full rounded-[0.6rem] object-cover" />
        ))}
      </div>
      <p className="pp-t-xxs mt-3 text-right text-white"><Rico md={legenda} /></p>
    </Lamina>
  );
}

function Planos({ planos }: { planos: Plano[] }) {
  const colunas = ["", "", "@3xl/slide:grid-cols-2", "@3xl/slide:grid-cols-3"][Math.min(planos.length, 3)];
  return (
    <Lamina className="pp-claro">
      <Cabecalho rotulo="Planos" />
      <div className="pp-painel pp-planos-painel">
        <ul className={`pp-planos grid gap-[1.4em] ${colunas}`}>
          {planos.map((p) => (
            <li key={p.nome} className="pp-plano text-[var(--pp-mint-claro)]">
              {p.icone && <img src={p.icone} alt="" className="pp-recorte pp-plano-icone" />}
              <h3 className="pp-titulo pp-t-l">Plano <em className="pp-serif">{p.nome}</em></h3>
              <div className="pp-t-s mt-[1em] flex-1 font-semibold leading-snug">
                {p.inclui && <p className="mb-[0.8em]">{p.inclui}</p>}
                <ul className="space-y-[0.2em]">
                  {p.itens.map((it) => <li key={it}>• {it}</li>)}
                </ul>
              </div>
              <p className="pp-preco mt-[1em]">{brl(p.preco)}</p>
              {!!p.descontoAVista && <p className="pp-t-s font-semibold leading-tight">à vista com {brl(p.descontoAVista)}<br />de desconto</p>}
            </li>
          ))}
        </ul>
        <p className="pp-chip pp-t-s mx-auto mt-[1.4em] w-fit">PIX, boleto ou transferência</p>
      </div>
    </Lamina>
  );
}

function Obrigado() {
  return (
    <Lamina className="pp-claro">
      <Cabecalho rotulo={<>Proposta <em className="pp-serif">Comercial</em></>} />
      <div className="pp-painel pp-obrigado-painel">
        <div className="pp-obrigado-esq">
          <Teclas linhas={["OBRI", "GADO"]} className="pp-teclas-obrigado" />
          <div className="pp-obrigado-rodape">
            <Logo escuro={false} className="pp-obrigado-logo" />
            <div className="pp-contato">
              <h2 className="pp-titulo pp-t-l text-[var(--pp-ink)]">Contato</h2>
              <div className="mt-2"><Contatos /></div>
            </div>
          </div>
        </div>
        <img src="/media/propostas/vinicios-obrigado.webp" alt="Vinicios de costas, com a camisa NICIOSO" className="pp-recorte pp-obrigado-foto" />
      </div>
    </Lamina>
  );
}
