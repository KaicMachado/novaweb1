import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import { packages } from "@/data/packages";
import { siteConfig } from "@/data/siteConfig";

// Seção "Pacotes de Gestão": os 3 planos mensais de gestão de redes sociais.
export default function Packages() {
  return (
    <section id="pacotes" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold uppercase text-brand-text sm:text-5xl">
            {siteConfig.packages.heading}
          </h2>
          <p className="mt-4 font-body text-lg text-brand-text/70">
            {siteConfig.packages.supportingText}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.name} delay={index * 0.08} className="h-full">
              <PackageCard pkg={pkg} showPrice={false} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
