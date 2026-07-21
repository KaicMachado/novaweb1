"use client";

import { motion } from "framer-motion";
import { Briefcase, ExternalLink } from "lucide-react";
import Image from "next/image";
import type { Case } from "@/data/cases";

type CaseCardProps = {
  item: Case;
};

// Card de case/parceiro, usado em loop dentro de Portfolio.tsx.
// Exibe um placeholder até que a imagem real do case seja fornecida, e um
// CTA para visitar o site quando o case tiver um link público.
export default function CaseCard({ item }: CaseCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-brand-dark/10 bg-brand-cream/80 shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand-dark/10"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center bg-brand-terracotta/15">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-contain p-3"
          />
        ) : (
          <Briefcase className="h-10 w-10 text-brand-dark/30" strokeWidth={1.5} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="font-body text-xs font-semibold uppercase tracking-widest2 text-brand-terracotta">
          {item.category}
        </span>
        <h3 className="font-display text-lg font-semibold text-brand-dark">
          {item.name}
        </h3>
        <p className="font-body text-sm leading-relaxed text-brand-dark/70">
          {item.description}
        </p>

        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 self-start font-body text-sm font-medium text-brand-dark transition-colors hover:text-brand-terracotta"
          >
            Visitar site
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
