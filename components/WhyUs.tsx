import { Handshake, Target, TrendingUp } from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/data/siteConfig";

const icons = [Handshake, Target, TrendingUp];

// Seção "Por que escolher a NOVAWEB": diferenciais e proposta de parceria.
export default function WhyUs() {
  return (
    <section id="por-que-nos" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold uppercase text-brand-dark sm:text-5xl">
            {siteConfig.whyUs.heading}
          </h2>
          <p className="mt-4 font-body text-xl italic text-brand-terracotta">
            {siteConfig.whyUs.highlight}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.whyUs.points.map((point, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={point} delay={index * 0.1}>
                <div className="flex h-full flex-col gap-4 rounded-3xl border border-brand-dark/10 bg-brand-cream/60 p-8">
                  <Icon className="h-8 w-8 text-brand-terracotta" strokeWidth={1.75} />
                  <p className="font-body text-base leading-relaxed text-brand-dark/80">
                    {point}
                  </p>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={0.2} className="md:col-span-3">
            <div className="flex items-center justify-center rounded-3xl bg-brand-terracotta/15 px-8 py-10 text-center">
              <p className="font-display text-2xl font-bold text-brand-dark sm:text-3xl">
                {siteConfig.whyUs.closing}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
