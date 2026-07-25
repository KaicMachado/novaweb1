import { MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import InstagramIcon from "@/components/InstagramIcon";
import { siteConfig } from "@/data/siteConfig";

// Rodapé: logo, contatos, redes sociais e copyright.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-bg px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 border-t border-brand-border pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-lg font-bold text-brand-text">
            {siteConfig.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={siteConfig.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-body text-sm text-brand-text/70 transition-colors hover:text-brand-orange"
          >
            <InstagramIcon />
            {siteConfig.social.instagram.handle}
          </a>
          <a
            href={siteConfig.social.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-body text-sm text-brand-text/70 transition-colors hover:text-brand-orange"
          >
            <MessageCircle className="h-4 w-4" />
            {siteConfig.social.whatsapp.display}
          </a>
        </div>

        <p className="font-body text-xs text-brand-text/50">
          © {year} {siteConfig.fullName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
