import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  light?: boolean; // true = traços claros (usar sobre fundo escuro)
};

// Logo NOVAWEB: "N" estilizado como seta ascendente, dentro de um laptop.
export default function Logo({ className, light = false }: LogoProps) {
  const stroke = light ? "#EDEAE4" : "#3D2620";
  const accent = "#C89B7B";

  return (
    <svg
      viewBox="0 0 48 40"
      className={cn("h-8 w-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* corpo do laptop */}
      <rect x="4" y="4" width="40" height="26" rx="3" stroke={stroke} strokeWidth="2.5" fill="none" />
      <path d="M1 34h46l-4 4H5l-4-4Z" fill={stroke} />
      {/* N estilizado formando seta ascendente */}
      <path
        d="M13 24V10l14 14V10"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M27 10h6v6"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
