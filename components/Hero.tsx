"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Blobs from "@/components/Blobs";
import InstagramIcon from "@/components/InstagramIcon";
import { siteConfig } from "@/data/siteConfig";

// Seção de abertura: headline, slogan, tagline em itálico e CTAs principais.
export default function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <Blobs />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start px-6 py-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 font-body text-xs font-semibold uppercase tracking-widest2 text-brand-terracotta"
        >
          {siteConfig.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl font-display text-5xl font-bold uppercase leading-[1.05] text-brand-dark sm:text-6xl md:text-7xl"
        >
          {siteConfig.hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-xl font-body text-lg italic text-brand-dark/70 sm:text-xl"
        >
          {siteConfig.hero.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={siteConfig.social.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-dark px-7 py-3.5 font-body text-sm font-medium text-brand-beige transition-transform hover:scale-105"
          >
            {siteConfig.hero.ctaLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href={siteConfig.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-brand-dark/30 px-7 py-3.5 font-body text-sm font-medium text-brand-dark transition-colors hover:border-brand-dark hover:bg-brand-dark/5"
          >
            <InstagramIcon />
            {siteConfig.social.instagram.handle}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
