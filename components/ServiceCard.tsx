import type { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
};

// Card individual de serviço, usado em loop dentro de Services.tsx.
// Hover em CSS puro (não recebe funções via client boundary do framer-motion).
export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div className="group relative flex flex-col gap-4 rounded-3xl border border-brand-dark/10 bg-brand-cream/80 p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-dark/10">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-terracotta/20 text-brand-dark transition-colors group-hover:bg-brand-terracotta group-hover:text-brand-beige">
        <Icon className="h-7 w-7" strokeWidth={1.75} />
      </div>

      <h3 className="font-display text-xl font-bold text-brand-dark">
        {service.title}
      </h3>

      <p className="font-body text-sm leading-relaxed text-brand-dark/70">
        {service.description}
      </p>
    </div>
  );
}
