import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Blobs from "@/components/Blobs";
import InstagramIcon from "@/components/InstagramIcon";
import { siteConfig } from "@/data/siteConfig";

// Seção de call-to-action final: "Vamos crescer juntos?"
export default function CTA() {
  return (
    <section id="contato" className="relative overflow-hidden bg-brand-dark px-6 py-24 sm:py-32">
      <Blobs tone="dark" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <Reveal>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight text-brand-beige sm:text-6xl">
            {siteConfig.cta.heading}
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={siteConfig.social.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-terracotta px-7 py-3.5 font-body text-sm font-medium text-brand-dark transition-transform hover:scale-105"
            >
              {siteConfig.cta.ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={siteConfig.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-beige/30 px-7 py-3.5 font-body text-sm font-medium text-brand-beige transition-colors hover:border-brand-beige hover:bg-brand-beige/10"
            >
              <InstagramIcon />
              {siteConfig.social.instagram.handle}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
