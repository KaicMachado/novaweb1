export type ServiceVariant = {
  label: string;
  price: string;
};

export type OnDemandService = {
  name: string;
  price?: string;
  priceNote?: string;
  variants?: ServiceVariant[];
};

// Serviços avulsos (sem contrato mensal), exibidos em OnDemandServices.tsx.
export const onDemandServices: OnDemandService[] = [
  {
    name: "Reel (filmagem + edição)",
    variants: [
      { label: "Simples", price: "R$ 80" },
      { label: "Elaborado", price: "R$ 150" },
    ],
  },
  {
    name: "Post (arte profissional)",
    variants: [
      { label: "Estático", price: "R$ 50" },
      { label: "Carrossel até 5 páginas", price: "R$ 130" },
    ],
  },
  {
    name: "5 stories personalizados",
    price: "R$ 100",
  },
  {
    name: "Criação de sites",
    price: "R$ 550",
    priceNote: "a partir de",
  },
];

// Pacote de captação avulso, exibido em destaque na mesma seção via PackageCard.
export const captacaoPackage = {
  name: "Pacote de Captação",
  price: "R$ 1.000",
  priceNote: "a partir de",
  features: [
    "Até 8h de captação",
    "Fotos profissionais",
    "Vídeos em alta qualidade",
    "Reel editado",
    "Banco de imagens",
  ],
};
