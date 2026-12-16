export type Material = {
  slug: string;
  name: string;
  fullName: string;
  summary: string;
  applications: string[];
};

export const materials: Material[] = [
  {
    slug: "pp",
    name: "PP",
    fullName: "Polipropileno",
    summary: "Polímero versátil utilizado em peças moldadas, embalagens e diferentes componentes industriais.",
    applications: ["Peças técnicas", "Embalagens", "Produtos moldados"],
  },
  {
    slug: "pead",
    name: "PEAD",
    fullName: "Polietileno de Alta Densidade",
    summary: "Material aplicado em produtos que demandam rigidez, resistência e durabilidade.",
    applications: ["Recipientes", "Tubos e perfis", "Peças industriais"],
  },
  {
    slug: "pebd",
    name: "PEBD",
    fullName: "Polietileno de Baixa Densidade",
    summary: "Polímero flexível empregado em filmes, embalagens e outras aplicações de transformação.",
    applications: ["Filmes", "Embalagens flexíveis", "Produtos extrudados"],
  },
  {
    slug: "abs",
    name: "ABS",
    fullName: "Acrilonitrila Butadieno Estireno",
    summary: "Material utilizado em componentes e peças técnicas que exigem resistência e bom acabamento.",
    applications: ["Componentes", "Peças técnicas", "Produtos moldados"],
  },
  {
    slug: "ps",
    name: "PS",
    fullName: "Poliestireno",
    summary: "Polímero empregado em aplicações de transformação, embalagens e produtos industriais.",
    applications: ["Embalagens", "Utilidades", "Peças moldadas"],
  },
  {
    slug: "pvc",
    name: "PVC",
    fullName: "Policloreto de Vinila",
    summary: "Material presente em diferentes aplicações industriais, perfis, tubos e produtos transformados.",
    applications: ["Tubos e conexões", "Perfis", "Produtos industriais"],
  },
  {
    slug: "pa",
    name: "PA",
    fullName: "Poliamida (Nylon)",
    summary: "Polímero técnico utilizado em aplicações que demandam propriedades mecânicas específicas.",
    applications: ["Engrenagens", "Componentes técnicos", "Peças de engenharia"],
  },
];

export function getMaterial(slug: string) {
  return materials.find((material) => material.slug === slug);
}
