import { cn } from "@/lib/utils";

type BlobsProps = {
  className?: string;
  tone?: "beige" | "dark";
};

// Formas orgânicas de fundo (blobs), elemento gráfico recorrente da marca.
// Renderizado atrás do conteúdo de cada seção, com baixa opacidade e blur.
export default function Blobs({ className, tone = "beige" }: BlobsProps) {
  const primary = tone === "dark" ? "bg-brand-terracotta/20" : "bg-brand-terracotta/25";
  const secondary = tone === "dark" ? "bg-brand-beige/10" : "bg-brand-dark/10";

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div
        className={cn(
          "absolute -left-24 -top-24 h-72 w-72 rounded-blob blur-3xl animate-blobMove sm:h-96 sm:w-96",
          primary
        )}
      />
      <div
        className={cn(
          "absolute -right-20 top-1/3 h-64 w-64 rounded-blob blur-3xl animate-blobMove sm:h-80 sm:w-80",
          secondary
        )}
        style={{ animationDelay: "-6s" }}
      />
      <div
        className={cn(
          "absolute bottom-0 left-1/4 h-56 w-56 rounded-blob blur-3xl animate-blobMove sm:h-72 sm:w-72",
          primary
        )}
        style={{ animationDelay: "-11s" }}
      />
    </div>
  );
}
