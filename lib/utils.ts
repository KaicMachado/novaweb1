import { siteConfig } from "@/data/siteConfig";

type ClassValue = string | number | null | undefined | false;

// Combina classes condicionalmente, ignorando valores falsy.
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

// Monta um link de WhatsApp com mensagem customizada (ex: interesse em um pacote específico).
export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.social.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
