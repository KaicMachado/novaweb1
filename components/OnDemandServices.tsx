import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import OnDemandServiceCard from "@/components/OnDemandServiceCard";
import { onDemandServices, captacaoPackage } from "@/data/onDemandServices";
import { siteConfig } from "@/data/siteConfig";

// Seção "Serviços sob demanda": peças avulsas e o pacote de captação, sem contrato mensal.
export default function OnDemandServices() {
  return (
    <section id="servicos-avulsos" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold uppercase text-brand-dark sm:text-5xl">
            {siteConfig.onDemand.heading}
          </h2>
          <p className="mt-4 font-body text-lg text-brand-dark/70">
            {siteConfig.onDemand.supportingText}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2">
            {onDemandServices.map((service, index) => (
              <Reveal key={service.name} delay={index * 0.08} className="h-full">
                <OnDemandServiceCard service={service} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.24} className="h-full">
            <PackageCard pkg={captacaoPackage} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
