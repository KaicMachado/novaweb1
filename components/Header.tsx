"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { siteConfig } from "@/data/siteConfig";

// Cabeçalho fixo: logo, navegação por âncoras e CTA de WhatsApp.
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-brand-bg/90 shadow-sm shadow-black/40 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#topo" className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-lg font-bold tracking-wide text-brand-text">
            {siteConfig.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-sm font-medium tracking-wide text-brand-text/80 transition-colors hover:text-brand-orange"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={siteConfig.social.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-brand-orange px-5 py-2.5 font-body text-sm font-medium text-brand-bg transition-transform hover:scale-105 md:inline-block"
        >
          Vamos conversar
        </a>

        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          className="text-brand-text md:hidden"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-brand-surface/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 pb-6 pt-2">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-body text-base font-medium text-brand-text/80"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={siteConfig.social.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-brand-orange px-5 py-3 text-center font-body text-sm font-medium text-brand-bg"
              >
                Vamos conversar
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
