export type Material = {
  slug: string;
  name: string;
  fullName: string;
  family: string;
  summary: string;
  applications: string[];
  formats: string[];
  recycled: boolean;
};

export const materials: Material[] = [
  {
    slug: "pead-natural",
    name: "PEAD Natural",
    fullName: "Polietileno de Alta Densidade — Natural",
    family: "Polietileno",
    summary:
      "Rigidez e resistência química para peças injetadas, tampas, bombonas e embalagens rígidas.",
    applications: ["Tampas e fechamentos", "Bombonas e tanques", "Peças injetadas", "Caixas"],
    formats: ["Natural", "Pigmentado sob pedido"],
    recycled: false,
  },
  {
    slug: "pead-reciclado",
    name: "PEAD Reciclado",
    fullName: "Polietileno de Alta Densidade Reciclado",
    family: "Reciclados",
    summary:
      "Granulado de pós-consumo com origem declarada, para peças que não exigem material virgem.",
    applications: ["Pallets", "Tubos", "Peças industriais", "Caixas de retorno"],
    formats: ["Pós-consumo", "Pós-industrial"],
    recycled: true,
  },
  {
    slug: "pebd",
    name: "PEBD",
    fullName: "Polietileno de Baixa Densidade",
    family: "Polietileno",
    summary:
      "Flexibilidade e soldagem fácil para filmes, sacarias e extrusão de tubos e mangueiras.",
    applications: ["Filmes industriais", "Sacarias", "Tubos e mangueiras", "Laminação"],
    formats: ["Natural", "Escorregadio"],
    recycled: false,
  },
  {
    slug: "pebd-reciclado",
    name: "PEBD Reciclado",
    fullName: "Polietileno de Baixa Densidade Reciclado",
    family: "Reciclados",
    summary:
      "Granulado reciclado para filmes e sacarias de menor exigência, com bom custo por quilo.",
    applications: ["Filmes", "Sacarias", "Sacos de lixo", "Laminação"],
    formats: ["Pós-consumo", "Pós-industrial"],
    recycled: true,
  },
  {
    slug: "pp-homopolimero",
    name: "PP Homopolímero",
    fullName: "Polipropileno Homopolímero",
    family: "Polipropileno",
    summary:
      "Boa rigidez e processamento rápido para injeção, sopro e embalagens rígidas.",
    applications: ["Embalagens rígidas", "Tampas", "Componentes domésticos", "Injeção técnica"],
    formats: ["Natural", "Pigmentado sob pedido"],
    recycled: false,
  },
  {
    slug: "pp-copolimero",
    name: "PP Copolímero",
    fullName: "Polipropileno Copolímero",
    family: "Polipropileno",
    summary:
      "Mais tenacidade e resistência ao impacto para autopeças e peças de uso severo.",
    applications: ["Autopeças", "Caixas e tambores", "Peças de uso severo", "Injeção técnica"],
    formats: ["Copolímero de impacto", "Pigmentado sob pedido"],
    recycled: false,
  },
  {
    slug: "pp-reciclado",
    name: "PP Reciclado",
    fullName: "Polipropileno Reciclado",
    family: "Reciclados",
    summary:
      "Granulado de pós-consumo com laudo, para peças técnicas que aceitam material reciclado.",
    applications: ["Pallets", "Caixas", "Peças automotivas", "Componentes industriais"],
    formats: ["Pós-consumo", "Pós-industrial"],
    recycled: true,
  },
  {
    slug: "mistura-pe-pp",
    name: "Mistura PE/PP",
    fullName: "Granulado Misto de Polietileno e Polipropileno",
    family: "Reciclados",
    summary:
      "Mistura equilibrada para peças de alta espessura e componentes que não exigem cor definida.",
    applications: ["Pallets", "Tubos", "Peças industriais", "Componentes de construção"],
    formats: ["Mistura PE/PP", "Sob especificação"],
    recycled: true,
  },
];

export function getMaterial(slug: string) {
  return materials.find((material) => material.slug === slug);
}
