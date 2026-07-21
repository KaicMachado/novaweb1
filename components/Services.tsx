import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

// Seção "O que fazemos?": os 5 pilares de serviço em grade de cards.
export default function Services() {
  return (
    <section id="servicos" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold uppercase text-brand-dark sm:text-5xl">
            {siteConfig.services.heading}
          </h2>
          <p className="mt-4 font-body text-lg text-brand-dark/70">
            {siteConfig.services.supportingText}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
