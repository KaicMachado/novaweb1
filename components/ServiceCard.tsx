import type { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
};

// Card individual de serviço, usado em loop dentro de Services.tsx.
// Hover em CSS puro (não recebe funções via client boundary do framer-motion).
export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div className="group relative flex flex-col gap-4 rounded-3xl border border-brand-border bg-brand-surface p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-brand-blue/40 hover:shadow-xl hover:shadow-black/40">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-brand-bg">
        <Icon className="h-7 w-7" strokeWidth={1.75} />
      </div>

      <h3 className="font-display text-xl font-bold text-brand-text">
        {service.title}
      </h3>

      <p className="font-body text-sm leading-relaxed text-brand-text/70">
        {service.description}
      </p>
    </div>
  );
}
