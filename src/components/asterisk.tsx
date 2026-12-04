/** Asterisco de 5 braços vetorizado a partir da referência do dono (braços a cada 72°). */
export function Asterisk({ className, style }: { className?: string; style?: import("react").CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden fill="currentColor">
      <path d="M35.24 2.22 L64.76 2.22 L64.76 29.69 L90.88 21.2 L100.0 49.27 L73.87 57.76 L90.02 79.98 L66.15 97.33 L50.0 75.1 L33.85 97.33 L9.98 79.98 L26.13 57.76 L0.0 49.27 L9.12 21.2 L35.24 29.69 Z" />
    </svg>
  );
}
