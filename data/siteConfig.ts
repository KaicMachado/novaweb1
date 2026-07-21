// Configuração central da marca: nome, contatos e textos-chave.
// Editar aqui reflete em todo o site sem tocar em componentes.

const whatsappNumber = "5527997845060"; // (27) 99784-5060, formato internacional p/ wa.me
const whatsappDefaultMessage =
  "Olá! Vim pelo site e gostaria de saber mais sobre os serviços da NOVAWEB.";

export const siteConfig = {
  name: "NOVAWEB",
  fullName: "NOVAWEB | Digital Services",
  slogan: "Marketing, Tecnologia e Crescimento.",
  tagline: "Transformando ideias em resultados digitais.",

  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Pacotes", href: "#pacotes" },
    { label: "Sobre", href: "#objetivo" },
    { label: "Diferenciais", href: "#por-que-nos" },
    { label: "Parceiros", href: "#parceiros" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    eyebrow: "Digital Services",
    headline: "Marketing, Tecnologia e Crescimento.",
    tagline: "Transformando ideias em resultados digitais.",
    ctaLabel: "Vamos conversar",
  },

  services: {
    heading: "O que fazemos?",
    supportingText:
      "Tudo o que sua empresa precisa para crescer no ambiente digital, em um só lugar.",
  },

  packages: {
    heading: "Pacotes de Gestão",
    supportingText:
      "Planos mensais de gestão de redes sociais, para acompanhar seu negócio com constância e estratégia.",
  },

  onDemand: {
    heading: "Serviços sob demanda",
    supportingText:
      "Precisa de algo pontual? Peças avulsas e captação profissional, sem contrato mensal.",
  },

  about: {
    heading: "Nosso objetivo",
    paragraphs: [
      "Mais do que gerenciar redes sociais ou desenvolver soluções digitais, nosso objetivo é ajudar sua empresa a crescer.",
      "Trabalhamos para que sua marca seja vista, reconhecida e lembrada pelo público certo, utilizando estratégias de marketing, tecnologia e inovação para transformar presença digital em resultados reais.",
    ],
  },

  whyUs: {
    heading: "Por que escolher a NOVAWEB?",
    highlight: "Não acreditamos em clientes. Acreditamos em parcerias.",
    points: [
      "Acompanhamos cada projeto de perto, entendendo a realidade do seu negócio, seus objetivos e desafios.",
      "Mais do que entregar serviços, buscamos construir soluções que gerem crescimento, fortalecendo sua marca e contribuindo para resultados reais.",
    ],
    closing: "O seu sucesso também é o nosso.",
  },

  portfolio: {
    heading: "Parceiros",
    supportingText: "Empresas que confiam em nosso trabalho.",
  },

  cta: {
    heading: "Vamos crescer juntos?",
    ctaLabel: "Falar no WhatsApp",
  },

  social: {
    instagram: {
      handle: "@novaweb.01",
      url: "https://instagram.com/novaweb.01",
    },
    whatsapp: {
      display: "(27) 99784-5060",
      number: whatsappNumber,
      defaultMessage: whatsappDefaultMessage,
      url: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappDefaultMessage)}`,
    },
  },
};

export type SiteConfig = typeof siteConfig;
