import { cn } from "@/lib/utils";
import type { OnDemandService } from "@/data/onDemandServices";

type OnDemandServiceCardProps = {
  service: OnDemandService;
};

// Card de serviço avulso (sem contrato mensal), usado em loop dentro de OnDemandServices.tsx.
export default function OnDemandServiceCard({ service }: OnDemandServiceCardProps) {
  return (
    <div className="flex h-full flex-col gap-3 rounded-3xl border border-brand-dark/10 bg-brand-cream/80 p-6">
      <h3 className="font-display text-lg font-semibold text-brand-dark">
        {service.name}
      </h3>

      {service.variants ? (
        <div className="flex flex-col gap-2">
          {service.variants.map((variant, index) => (
            <div
              key={variant.label}
              className={cn(
                "flex items-center justify-between gap-4 pt-2",
                index > 0 && "border-t border-brand-dark/10"
              )}
            >
              <span className="font-body text-sm text-brand-dark/70">
                {variant.label}
              </span>
              <span className="font-body text-base font-semibold text-brand-dark">
                {variant.price}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap items-baseline gap-1.5">
          {service.priceNote && (
            <span className="font-body text-xs text-brand-dark/50">
              {service.priceNote}
            </span>
          )}
          <span className="font-display text-2xl font-bold text-brand-dark">
            {service.price}
          </span>
        </div>
      )}
    </div>
  );
}
