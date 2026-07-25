import Reveal from "@/components/Reveal";
import Blobs from "@/components/Blobs";
import { siteConfig } from "@/data/siteConfig";

// Seção "Nosso objetivo": posicionamento da marca em fundo escuro de destaque.
export default function About() {
  return (
    <section id="objetivo" className="relative overflow-hidden bg-brand-surfaceAlt px-6 py-24 sm:py-32">
      <Blobs tone="dark" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="font-body text-xs font-semibold uppercase tracking-widest2 text-brand-orange">
            {siteConfig.about.heading}
          </p>

          <div className="mt-6 flex flex-col gap-6">
            {siteConfig.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "font-display text-2xl font-semibold leading-snug text-brand-text sm:text-3xl"
                    : "font-body text-base leading-relaxed text-brand-text/75 sm:text-lg"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
