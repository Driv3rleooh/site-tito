export const site = {
  name: "MT Polímeros",
  tagline: "Granulados plásticos",
  description:
    "Fornecedor de matéria-prima plástica granulada: polietileno, polipropileno e granulados reciclados.",
  email: "contato@mtpolimeros.com.br",
  phone: "+55 (11) 4000-0000",
  // Número de exemplo — troque pelo WhatsApp real da empresa.
  whatsappNumber: "5511900000000",
  whatsappMessage: "Olá! Gostaria de um orçamento de granulados plásticos.",
  address: "Rua das Indústrias, 1200 — Distrito Industrial",
  city: "São Paulo / SP",
  hours: "Segunda a sexta, das 8h às 18h",
  segment: "Comércio atacadista de resinas e elastômeros",
} as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { to: "/", label: "Início" },
  { to: "/produtos", label: "Produtos" },
  { to: "/empresa", label: "Empresa" },
  { to: "/contato", label: "Contato" },
] as const;
