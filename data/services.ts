import { Megaphone, Code2, Bot, Camera, Palette, type LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

// Os 5 pilares de serviço da NOVAWEB, renderizados em Services.tsx via ServiceCard.
export const services: Service[] = [
  {
    title: "Marketing Digital",
    description:
      "Estratégias de tráfego, redes sociais e performance para colocar sua marca na frente do público certo.",
    icon: Megaphone,
  },
  {
    title: "Desenvolvimento Web",
    description:
      "Sites e sistemas rápidos, modernos e pensados para converter visitantes em clientes.",
    icon: Code2,
  },
  {
    title: "Automações Inteligentes",
    description:
      "Fluxos e integrações que eliminam tarefas repetitivas e aceleram o crescimento do seu negócio.",
    icon: Bot,
  },
  {
    title: "Produção de Conteúdo",
    description:
      "Fotos, vídeos e artes que comunicam a essência da sua marca com qualidade profissional.",
    icon: Camera,
  },
  {
    title: "Branding e Identidade Visual",
    description:
      "Construção de marcas fortes, coerentes e memoráveis, do conceito à aplicação.",
    icon: Palette,
  },
];
