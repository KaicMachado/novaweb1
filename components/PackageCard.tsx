import { Check } from "lucide-react";
import type { Package } from "@/data/packages";
import { cn, whatsappLink } from "@/lib/utils";

type PackageCardProps = {
  pkg: Package;
  // Oculta o valor no card (ex: pacotes mensais), mantendo só a chamada para o WhatsApp,
  // para despertar curiosidade e incentivar o contato direto.
  showPrice?: boolean;
};

// Card de pacote/plano, usado em loop dentro de Packages.tsx e também
// para o pacote de captação avulso em OnDemandServices.tsx.
export default function PackageCard({ pkg, showPrice = true }: PackageCardProps) {
  const priceLabel = `${pkg.priceNote ? `${pkg.priceNote} ` : ""}${pkg.price}${pkg.period ?? ""}`;
  const message = showPrice
    ? `Olá! Tenho interesse no ${pkg.name} (${priceLabel}) da NOVAWEB.`
    : `Olá! Tenho interesse no ${pkg.name} da NOVAWEB. Pode me passar mais informações?`;

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col gap-6 rounded-3xl border p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/40",
        pkg.highlight
          ? "border-brand-orange bg-brand-surfaceAlt shadow-brand-orange/10"
          : "border-brand-border bg-brand-surface"
      )}
    >
      {pkg.highlight && pkg.highlightLabel && (
        <span className="absolute -top-3 left-8 rounded-full bg-brand-orange px-4 py-1 font-body text-xs font-semibold uppercase tracking-widest2 text-brand-bg">
          {pkg.highlightLabel}
        </span>
      )}

      <div>
        <h3 className="font-display text-xl font-bold text-brand-text">
          {pkg.name}
        </h3>

        {showPrice && (
          <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
            {pkg.priceNote && (
              <span className="font-body text-xs text-brand-text/50">
                {pkg.priceNote}
              </span>
            )}
            <span className="font-display text-3xl font-bold text-brand-orange">
              {pkg.price}
            </span>
            {pkg.period && (
              <span className="font-body text-sm text-brand-text/50">
                {pkg.period}
              </span>
            )}
          </div>
        )}
      </div>

      <ul className="flex flex-1 flex-col gap-3">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" strokeWidth={2.5} />
            <span className="font-body text-sm leading-relaxed text-brand-text/80">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-sm font-medium transition-transform hover:scale-105",
          pkg.highlight
            ? "bg-brand-orange text-brand-bg"
            : "bg-brand-blue text-brand-bg"
        )}
      >
        Falar no WhatsApp
      </a>
    </div>
  );
}
