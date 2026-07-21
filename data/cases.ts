export type Case = {
  name: string;
  category: string;
  // Breve descrição do trabalho entregue pela NOVAWEB nesse case.
  description: string;
  // Link do site/projeto no ar, para o visitante conferir o resultado. Nulo se não houver link público.
  url: string | null;
  // Caminho para logo/print real do case. Nulo até os materiais serem enviados
  // pelo cliente — CaseCard.tsx renderiza um placeholder nesse caso.
  image: string | null;
};

// Parceiros/cases exibidos em Portfolio.tsx via CaseCard.
// Substituir "image" pelo print real assim que for enviado (ver README).
export const cases: Case[] = [
  {
    name: "VM Transporte e Logística",
    category: "Transporte e Logística",
    description:
      "Landing page institucional desenvolvida para fortalecer a presença digital da marca e converter mais visitantes em contatos qualificados.",
    url: "https://vmtransporteelogistica.com.br/",
    image: "/cases/vm-transporte-e-logistica.png",
  },
  {
    name: "Maitriz Log",
    category: "Logística e Armazenagem",
    description:
      "Site institucional criado para apresentar a estrutura e os serviços logísticos da empresa, comunicando solidez e capacidade operacional a clientes de grande porte.",
    url: "https://maitrizlog.com.br/",
    image: "/cases/maitriz-log.png",
  },
  {
    name: "CAD Manager",
    category: "SaaS e Dashboards",
    description:
      "Sistema de gestão para cadistas odontológicos, com dashboard financeiro, controle de trabalhos e clientes em uma interface clara e objetiva.",
    url: "https://www.cadmanager.com.br/home",
    image: "/cases/cad-manager.png",
  },
  {
    name: "Garagem do Torresmo",
    category: "Delivery e Food Service",
    description:
      "Cardápio digital desenvolvido para facilitar os pedidos dos clientes e agilizar o atendimento no delivery e no salão.",
    url: "https://garagem-do-torresmo.ola.click/products",
    image: "/cases/garagem-do-torresmo.png",
  },
  {
    name: "Kaic Dental CAD",
    category: "CAD Design Odontológico",
    description:
      "Gestão completa do Instagram profissional: criação de posts, stories e estratégias para melhorar a captação de clientes.",
    url: "https://www.instagram.com/kaicdentalcad/",
    image: "/cases/kaicdentalcad.png",
  },
];
