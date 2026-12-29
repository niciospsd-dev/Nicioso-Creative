import { Image as ImageIcon } from "lucide-react";
import { marcaVia, type PortfolioClient } from "@/lib/clients";
import { GALLERY_CREATORS, previewThumbs } from "@/lib/thumbnail-gallery";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { T, useLanguage } from "@/components/language-provider";

/* Posições finais do leque, em px, para celular (m) e telas maiores (d).
   Valores fixos e tamanhos explícitos: funcionam igual em todos os navegadores (inclusive Safari). */
const FAN = [
  { m: [-44, -2], d: [-98, -5], rot: -13, delay: 0 },
  { m: [44, -9], d: [98, -20], rot: 11, delay: 60 },
  { m: [-11, -42], d: [-25, -93], rot: -4, delay: 120 },
];

/** Thumbs do criador que saem de trás do rosto no hover, abrindo em leque. */
function FanThumbs({ creator }: { creator: string }) {
  const thumbs = previewThumbs(creator);
  if (!thumbs.length) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-[42%] z-0 h-0 w-0">
      {thumbs.map((src, k) => {
        const f = FAN[k]!;
        const vars = {
          "--xm": `${f.m[0]}px`, "--ym": `${f.m[1]}px`,
          "--xd": `${f.d[0]}px`, "--yd": `${f.d[1]}px`,
          "--rot": `${f.rot}deg`, "--d": `${f.delay}ms`,
        } as import("react").CSSProperties;
        return (
          <span key={src} className="fan-thumb absolute left-0 top-0 block h-[47px] w-[84px] overflow-hidden rounded-md shadow-xl shadow-black/50 ring-1 ring-primary/40 sm:h-[84px] sm:w-[150px]" style={vars}>
            <img src={src} alt="" width={360} height={203} decoding="async" className="block h-full w-full max-w-none object-cover" />
          </span>
        );
      })}
    </span>
  );
}

/* Mesma área visual para todos os logos: largos ficam mais baixos, altos ficam mais estreitos
   (largura = s·√proporção, altura = s/√proporção). */
function logoBox(ratio = 1): import("react").CSSProperties {
  const k = Math.sqrt(ratio);
  return { width: `calc(var(--logo-s) * ${k.toFixed(3)})`, height: `calc(var(--logo-s) / ${k.toFixed(3)})` };
}

function ClientMark({ client, people = false, copia = false }: { client: PortfolioClient; people?: boolean; copia?: boolean }) {
  const { t } = useLanguage();
  const hasThumbs = people && (GALLERY_CREATORS as readonly string[]).includes(client.name);
  const content = (
    <>
      <div className={`flex w-full justify-center [--logo-s:46px] sm:[--logo-s:58px] ${people ? "h-32 items-end sm:h-40" : "h-20 items-center"}`}>
        {client.photoUrl ? (
          <span className="relative flex h-full items-end justify-center">
          {people && <FanThumbs creator={client.name} />}
          <img src={client.photoUrl} alt={`Foto de ${client.name}`} loading="lazy" decoding="async" className="face-tilt h-full w-auto max-w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none relative z-10" />
          </span>
        ) : client.logoUrl ? (
          <img src={client.logoUrl} alt={`Logo de ${client.name}`} style={logoBox(client.ratio)} className="max-w-full object-contain transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-110 group-hover:drop-shadow-[0_12px_18px_var(--color-primary)] motion-reduce:transition-none motion-reduce:group-hover:transform-none" />
        ) : (
          <ImageIcon aria-hidden className={`h-8 w-8 text-primary/60 ${people ? "mb-12 sm:mb-16" : ""}`} strokeWidth={1} />
        )}
      </div>
      <span className="transition-colors group-hover:text-primary text-center text-xs font-bold leading-snug text-foreground sm:text-sm">
        {client.name}
        {client.via && <span aria-hidden className="ml-0.5 text-primary">{marcaVia(client.via)}</span>}
        {client.via && <span className="sr-only"> (via {client.via})</span>}
      </span>
      {hasThumbs && (
        <span className="-mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors group-hover:text-primary sm:text-xs">
          <T text="Ver thumbs" /><ArrowUpRight aria-hidden className="h-3 w-3" />
        </span>
      )}
    </>
  );
  const box = "group flex flex-col items-center gap-3 px-3 py-5";
  return hasThumbs ? (
    <Link
      to="/thumbnails"
      search={{ criador: client.name }}
      aria-label={`${t("Ver thumbnails de")} ${client.name}`}
      // cópias da roleta: funcionam com o mouse, mas ficam fora do Tab (o leitor de tela já as ignora)
      tabIndex={copia ? -1 : undefined}
      className={`${box} rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
    >
      {content}
    </Link>
  ) : (
    <div className={box}>{content}</div>
  );
}

export default function ClientShowcase({ clients, label = "Clientes", people = false }: { clients: PortfolioClient[]; label?: string; people?: boolean }) {
  return (
    <ul aria-label={label} className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
      {clients.map((client) => (
        <li key={client.name}>
          <ClientMark client={client} people={people} />
        </li>
      ))}
    </ul>
  );
}

/* Logos em rotação: a faixa repete o grupo até passar da largura da tela e anda metade por ciclo,
   então o laço é contínuo. Para ao passar o mouse; com "reduzir movimento", vira uma grade parada. */
export function LogoMarquee({ clients, label, reverse = false, people = false }: { clients: PortfolioClient[]; label: string; reverse?: boolean; people?: boolean }) {
  const repeat = Math.max(2, Math.ceil(12 / clients.length));
  const set = Array.from({ length: repeat }, () => clients).flat();
  return (
    // Influenciadores: espaço extra em cima (compensado com margem negativa) para o leque de thumbs não ser cortado.
    <div className={`logo-marquee group/marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${people ? "-mt-28 pt-28 sm:-mt-32 sm:pt-32" : ""}`}>
      <div
        className="marquee-track flex w-max group-hover/marquee:[animation-play-state:paused] has-[:focus-visible]:[animation-play-state:paused]"
        style={{ animationDuration: `${set.length * (people ? 5.5 : 4.5)}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-label={copy === 0 ? label : undefined} aria-hidden={copy > 0 || undefined} data-copy={copy > 0 || undefined} className="flex shrink-0">
            {set.map((client, i) => {
              const extra = copy === 0 && i >= clients.length;
              return (
                <li key={i} aria-hidden={extra || undefined} data-copy={i >= clients.length || undefined} className={`relative shrink-0 hover:z-20 focus-within:z-20 ${people ? "w-44 sm:w-56" : "w-40 sm:w-48"}`}>
                  <ClientMark client={client} people={people} copia={copy > 0 || extra} />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
