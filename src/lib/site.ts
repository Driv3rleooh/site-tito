export const site = {
  name: "JCG Group Polímeros",
  tagline: "Tecnologia • Extrusão • Granulação",
  description:
    "Processamento, transformação e comercialização de materiais plásticos granulados para aplicações industriais.",
  // Preencha somente com dados confirmados pela empresa.
  whatsappNumber: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  hours: "",
  mapsUrl: "https://maps.app.goo.gl/sHWq2suJienxmfEn9",
} as const;

export function whatsappLink(message = "Olá! Gostaria de consultar a disponibilidade e solicitar um orçamento de materiais granulados.") {
  const number = site.whatsappNumber.replace(/\D/g, "");
  if (!number) return "/#contato";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function hasWhatsapp() {
  return site.whatsappNumber.replace(/\D/g, "").length >= 10;
}

export const navItems = [
  { to: "/", label: "Início" },
  { to: "/#empresa", label: "Empresa" },
  { to: "/#processo", label: "Processo" },
  { to: "/produtos", label: "Materiais" },
  { to: "/#aplicacoes", label: "Aplicações" },
  { to: "/contato", label: "Contato" },
] as const;
