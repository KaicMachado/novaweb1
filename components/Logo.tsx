import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  light?: boolean; // mantido por compatibilidade; o mark tem cores fixas de marca
};

// Logo NOVAWEB: "N" estilizado como um gráfico ascendente de nós conectados,
// nas cores da marca — laranja (#FCA902) e azul (#0192FD).
export default function Logo({ className }: LogoProps) {
  const orange = "#FCA902";
  const blue = "#0192FD";

  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("h-8 w-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NOVAWEB"
    >
      {/* traços: "V" laranja (perna esquerda + base) */}
      <path
        d="M26 72 L38 41 L67 72"
        stroke={orange}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* diagonal azul (cruzamento do N) */}
      <path
        d="M37 29 L68 57"
        stroke={blue}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      {/* perna direita laranja */}
      <path
        d="M78 29 L68 57"
        stroke={orange}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      {/* nós */}
      <circle cx="37" cy="29" r="8.5" fill={blue} />
      <circle cx="68" cy="57" r="8.5" fill={blue} />
      <circle cx="78" cy="29" r="8.5" fill={orange} />
      <circle cx="26" cy="72" r="8.5" fill={orange} />
      <circle cx="67" cy="72" r="8.5" fill={orange} />
    </svg>
  );
}
