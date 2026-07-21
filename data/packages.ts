export type Package = {
  name: string;
  price: string;
  period?: string;
  priceNote?: string;
  features: string[];
  highlight?: boolean;
  highlightLabel?: string;
};

// Pacotes mensais de gestão de redes sociais, exibidos em Packages.tsx via PackageCard.
export const packages: Package[] = [
  {
    name: "Básico",
    price: "R$ 600",
    period: "/mês",
    features: ["4 reels por mês", "6 posts"],
  },
  {
    name: "Intermediário",
    price: "R$ 1.200",
    period: "/mês",
    highlight: true,
    highlightLabel: "Mais popular",
    features: [
      "3 reels por semana",
      "4 posts",
      "Planejamento de conteúdo",
      "Criação de legendas",
      "Organização do calendário",
      "1 site",
    ],
  },
  {
    name: "Gestão Completa (Premium)",
    price: "R$ 2.800",
    period: "/mês",
    priceNote: "a partir de",
    features: [
      "Planejamento mensal",
      "Calendário editorial",
      "Reels, posts e stories",
      "Respostas básicas a comentários e mensagens",
      "Legendas e agendamentos",
      "Relatórios",
      "Reunião mensal",
    ],
  },
];
