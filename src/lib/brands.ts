export type Brand = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  href: string;
  accent: string;
};

export const brands: Brand[] = [
  {
    slug: "solutions",
    name: "Berry Solutions",
    tagline: "BI, analytics e integração",
    description:
      "Business Intelligence, analytics e integração de sistemas para dar visibilidade e conectar os dados da sua operação.",
    logo: "/logos/berry-solutions-logo.png",
    href: "/berry-solutions",
    accent: "#f7931e",
  },
  {
    slug: "consult",
    name: "Berry Consult",
    tagline: "Consultoria financeira, gestão e qualidade",
    description:
      "Consultoria em finanças, gestão e qualidade para estruturar processos e apoiar decisões estratégicas.",
    logo: "/logos/berry-consult-logo.png",
    href: "/berry-consult",
    accent: "#e8412c",
  },
  {
    slug: "ia",
    name: "Berry.IA",
    tagline: "Inteligência que conecta e transforma",
    description:
      "Plataforma de inteligência artificial que centraliza os dados da sua empresa e os transforma em respostas e recomendações.",
    logo: "/logos/berry-ia-logo.png",
    href: "/berry-ia",
    accent: "#9a2bb0",
  },
];
