import Reveal from "@/components/Reveal";
import CaseCard from "@/components/CaseCard";
import { cases } from "@/data/cases";
import { siteConfig } from "@/data/siteConfig";

// Seção "Parceiros": grade de cases em destaque.
export default function Portfolio() {
  return (
    <section id="parceiros" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold uppercase text-brand-text sm:text-5xl">
            {siteConfig.portfolio.heading}
          </h2>
          <p className="mt-4 font-body text-lg text-brand-text/70">
            {siteConfig.portfolio.supportingText}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08}>
              <CaseCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
